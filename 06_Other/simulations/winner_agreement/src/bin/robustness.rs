//! Do the pilot's results survive other assumptions?
//!
//! Written separately from `main.rs`, with a different seed and its own counts, so
//! that agreement between the two is evidence. Every election is synthetic.
//! `robustness` prints the whole table, `robustness 17` only the rows with 17 voters
//! and `robustness sample` single elections for the recount in `robustness.py`.
use rand::{Rng, SeedableRng, seq::SliceRandom};
use rand_chacha::ChaCha12Rng;
use std::{
    cmp::Reverse,
    f64::consts::TAU,
    sync::atomic::{AtomicU64, Ordering},
};

const POOL: usize = 20;
const SHUFFLES: usize = 32;
const SEED: u64 = 20261223;
const MODELS: [&str; 4] = ["independent", "line", "groups", "overlap"];
/// Every whole number from 1 to 20 divides this, so split votes stay exact.
const WHOLE: u64 = 232_792_560;
type Row = [f64; POOL];
type Marks = [u32; POOL];
type Ranking = [u8; POOL];
/// Larger keys rank higher. The low five bits name the candidate.
type Keys = [u32; POOL];

// ---------------------------------------------------------------- preferences

fn draws(model: usize, voters: usize, family: u64, channel: u64) -> ChaCha12Rng {
    let mut rng = ChaCha12Rng::seed_from_u64(SEED);
    // The two group models share their draws. Only the voter spread differs.
    let code = model.min(2) as u64;
    rng.set_stream((((code << 20 | voters as u64) << 24) | family) << 4 | channel);
    rng
}

fn bell(rng: &mut ChaCha12Rng) -> [f64; 2] {
    let r = (-2.0 * (1.0 - rng.random::<f64>()).ln()).sqrt();
    let (sin, cos) = (TAU * rng.random::<f64>()).sin_cos();
    [r * cos, r * sin]
}

fn place(rng: &mut ChaCha12Rng, spread: f64) -> [f64; 2] {
    let center = match rng.random_range(0..10) {
        0..5 => [-0.55, -0.30],
        5..8 => [0.55, -0.30],
        _ => [0.0, 0.60],
    };
    let z = bell(rng);
    [center[0] + spread * z[0], center[1] + spread * z[1]]
}

fn preferences(model: usize, voters: usize, family: u64) -> Vec<Row> {
    let mut c = draws(model, voters, family, 0);
    let mut v = draws(model, voters, family, 1);
    match model {
        0 => (0..voters)
            .map(|_| std::array::from_fn(|_| v.random()))
            .collect(),
        1 => {
            let field: Row = std::array::from_fn(|_| c.random());
            (0..voters)
                .map(|_| {
                    let x: f64 = v.random();
                    field.map(|y| 1.0 - (x - y).abs())
                })
                .collect()
        }
        _ => {
            let field: [[f64; 2]; POOL] = std::array::from_fn(|_| place(&mut c, 0.18));
            let spread = if model == 2 { 0.18 } else { 0.42 };
            (0..voters)
                .map(|_| {
                    let p = place(&mut v, spread);
                    field.map(|q| 1.0 - (p[0] - q[0]).hypot(p[1] - q[1]) / 2.0)
                })
                .collect()
        }
    }
}

/// `max` is the top mark. A stretched ballot gives the voter's favorite in the
/// field the top mark and their least liked candidate zero.
fn marks(u: &Row, k: usize, max: u32, stretch: bool) -> Marks {
    let (mut low, mut high) = (0.0, 1.0);
    if stretch {
        low = u[..k].iter().copied().fold(f64::INFINITY, f64::min);
        high = u[..k].iter().copied().fold(f64::NEG_INFINITY, f64::max);
    }
    let mut out = [0; POOL];
    for (mark, x) in out[..k].iter_mut().zip(u) {
        *mark = (((x - low) / (high - low)).clamp(0.0, 1.0) * f64::from(max)).round() as u32;
    }
    out
}

fn ranking(u: &Row) -> Ranking {
    let mut order: Ranking = std::array::from_fn(|i| i as u8);
    order.sort_by(|&a, &b| u[b as usize].total_cmp(&u[a as usize]));
    order
}

/// A strict ranking as keys, so a count can find a ballot's top choice in one pass.
fn keys(order: &Ranking) -> Keys {
    let mut out = [0; POOL];
    for (place, &c) in order.iter().enumerate() {
        out[usize::from(c)] = ((POOL - place) << 5) as u32 | u32::from(c);
    }
    out
}

/// Rank by mark. The voter's own random order `ties` settles equal marks.
fn completed(s: &Marks, ties: &Keys) -> Keys {
    std::array::from_fn(|c| s[c] << 10 | ties[c])
}

fn random_order(rng: &mut ChaCha12Rng) -> Ranking {
    let mut order = std::array::from_fn(|i| i as u8);
    order.shuffle(rng);
    order
}

// --------------------------------------------------------------------- counts

fn beats(s: &[Marks], a: usize, b: usize) -> bool {
    let (mut x, mut y) = (0, 0);
    for row in s {
        x += u32::from(row[a] > row[b]);
        y += u32::from(row[b] > row[a]);
    }
    x > y
}

/// STAR with the Library's two tiebreak ladders. `lot[c]` is a place in the draw.
fn star(s: &[Marks], k: usize, max: u32, lot: &[usize; POOL]) -> usize {
    let total = |c: usize| s.iter().map(|r| u64::from(r[c])).sum::<u64>();
    let top = |c: usize| s.iter().filter(|r| r[c] == max).count() as u64;
    let last = |c: usize| (POOL - lot[c]) as u64;
    fn fill(
        tied: Vec<usize>,
        open: usize,
        step: usize,
        f: &dyn Fn(usize, &[usize], usize) -> u64,
    ) -> Vec<usize> {
        let mut keyed: Vec<_> = tied.iter().map(|&c| (f(step, &tied, c), c)).collect();
        keyed.sort_by(|a, b| b.cmp(a));
        let mut chosen = Vec::new();
        while chosen.len() < open {
            let best = keyed[0].0;
            let same: Vec<_> = keyed.iter().filter(|x| x.0 == best).map(|x| x.1).collect();
            keyed.retain(|x| x.0 != best);
            let left = open - chosen.len();
            if same.len() <= left {
                chosen.extend(same);
            } else {
                chosen.extend(fill(same, left, step + 1, f));
            }
        }
        chosen
    }
    let measure = |step: usize, tied: &[usize], c: usize| match step {
        0 => total(c),
        1 => tied.iter().filter(|&&d| d != c && beats(s, c, d)).count() as u64,
        2 => top(c),
        _ => last(c),
    };
    let pair = fill((0..k).collect(), 2, 0, &measure);
    let (a, b) = (pair[0], pair[1]);
    if beats(s, a, b) {
        a
    } else if beats(s, b, a) || (total(b), top(b), last(b)) > (total(a), top(a), last(a)) {
        b
    } else {
        a
    }
}

/// RCV-IRV on strict rankings. The flag reports a tie for last above zero.
/// Ballots sit in a pile for their current choice. Only the loser's pile moves.
fn irv(ballots: &[Keys], k: usize, lot: &[usize; POOL]) -> (usize, bool) {
    let mut live: Keys = std::array::from_fn(|c| if c < k { u32::MAX } else { 0 });
    let top = |ballot: u32, live: &Keys| {
        let keys = &ballots[ballot as usize];
        let best = (0..POOL).map(|c| keys[c] & live[c]).max().unwrap();
        (best & 31) as usize
    };
    let mut piles: [Vec<u32>; POOL] = std::array::from_fn(|_| Vec::new());
    for ballot in 0..ballots.len() as u32 {
        piles[top(ballot, &live)].push(ballot);
    }
    let mut tied = false;
    for _ in 1..k {
        let field = || (0..k).filter(|&c| live[c] > 0);
        if let Some(w) = field().find(|&c| 2 * piles[c].len() > ballots.len()) {
            return (w, tied);
        }
        let low = field().map(|c| piles[c].len()).min().unwrap();
        let last = field().filter(|&c| piles[c].len() == low);
        tied |= low > 0 && last.clone().count() > 1;
        let out = last.max_by_key(|&c| lot[c]).unwrap();
        live[out] = 0;
        for ballot in std::mem::take(&mut piles[out]) {
            piles[top(ballot, &live)].push(ballot);
        }
    }
    ((0..k).find(|&c| live[c] > 0).unwrap(), tied)
}

/// Instant runoff that accepts equal ranks. A ballot supports every remaining
/// candidate at its highest mark, with a full vote each (Approval-IRV) or an
/// equal share of one vote (Split-IRV). Delemazure and Peters define both.
fn equal_irv(s: &[Marks], k: usize, lot: &[usize; POOL], split: bool) -> usize {
    let mut live: Vec<usize> = (0..k).collect();
    while live.len() > 1 {
        let mut votes = [0u64; POOL];
        for row in s {
            let best = live.iter().map(|&c| row[c]).max().unwrap();
            let size = live.iter().filter(|&&c| row[c] == best).count() as u64;
            for &c in live.iter().filter(|&&c| row[c] == best) {
                votes[c] += if split { WHOLE / size } else { 1 };
            }
        }
        let low = live.iter().map(|&c| votes[c]).min().unwrap();
        let out = *live
            .iter()
            .filter(|&&c| votes[c] == low)
            .max_by_key(|&&c| lot[c])
            .unwrap();
        live.retain(|&c| c != out);
    }
    live[0]
}

fn ranked_beats(ballots: &[Keys], a: usize, b: usize) -> bool {
    2 * ballots.iter().filter(|r| r[a] > r[b]).count() > ballots.len()
}

// ----------------------------------------------------------------- experiment

const COLUMNS: [&str; 22] = [
    "elections",
    "star_vs_irv",
    "star_vs_shuffled",
    "star_vs_approval_irv",
    "star_vs_split_irv",
    "approval_irv_vs_irv",
    "split_irv_vs_irv",
    "irv_vs_shuffled",
    "shuffle_pairs_same",
    "best_guess_seen",
    "best_guess_held_out",
    "best_guess_is_irv",
    "star_vs_star05",
    "only_here",
    "only_05",
    "star_winner_preferred",
    "irv_tie",
    "condorcet",
    "condorcet_star",
    "condorcet_irv",
    "repeat_ballots",
    "both_ends_ballots",
];
type Tally = [u64; COLUMNS.len()];

struct Plan {
    voters: usize,
    elections: u64,
    fields: &'static [usize],
    /// Top mark and whether each voter stretches to the ends of the scale.
    scales: &'static [(u32, bool)],
}

struct Cell {
    model: usize,
    voters: usize,
    k: usize,
    scale: (u32, bool),
}

fn cells(plan: &Plan, model: usize) -> Vec<Cell> {
    let mut out = Vec::new();
    for &k in plan.fields {
        for &scale in plan.scales {
            out.push(Cell {
                model,
                voters: plan.voters,
                k,
                scale,
            });
        }
    }
    out
}

fn lottery(model: usize, voters: usize, family: u64) -> [usize; POOL] {
    let mut lot: [usize; POOL] = std::array::from_fn(|i| i);
    lot.shuffle(&mut draws(model, voters, family, 2));
    lot
}

fn election(plan: &Plan, model: usize, family: u64, sums: &mut [Tally]) {
    let u = preferences(model, plan.voters, family);
    let truth: Vec<_> = u.iter().map(|r| keys(&ranking(r))).collect();
    let lot = lottery(model, plan.voters, family);
    // One private order per voter and shuffle, reused for every field and scale.
    let mut noise = draws(model, plan.voters, family, 3);
    let private: Vec<Vec<Keys>> = (0..SHUFFLES)
        .map(|_| u.iter().map(|_| keys(&random_order(&mut noise))).collect())
        .collect();
    let mut at = 0;
    for &k in plan.fields {
        let (native, tie) = irv(&truth, k, &lot);
        let champion = (0..k).find(|&a| (0..k).all(|b| a == b || ranked_beats(&truth, a, b)));
        let mut base = None;
        for &(max, stretch) in plan.scales {
            let s: Vec<_> = u.iter().map(|r| marks(r, k, max, stretch)).collect();
            let winner = star(&s, k, max, &lot);
            // The first scale in every plan is the pilot's fixed 0 to 5 scale.
            let first = *base.get_or_insert(winner);
            let mut seen = [0u64; POOL];
            let mut held = [0u64; POOL];
            for (i, firsts) in private.iter().enumerate() {
                let ballots: Vec<_> = s.iter().zip(firsts).map(|(r, t)| completed(r, t)).collect();
                let w = irv(&ballots, k, &lot).0;
                if i < SHUFFLES / 2 {
                    seen[w] += 1
                } else {
                    held[w] += 1
                }
            }
            let all: [u64; POOL] = std::array::from_fn(|c| seen[c] + held[c]);
            let most = |x: &[u64; POOL]| (0..k).max_by_key(|&c| (x[c], lot[c])).unwrap();
            let approval = equal_irv(&s, k, &lot, false);
            let split = equal_irv(&s, k, &lot, true);
            let repeats = |r: &&Marks| (0..k).any(|a| (0..a).any(|b| r[a] == r[b]));
            let ends = |r: &&Marks| r[..k].contains(&0) && r[..k].contains(&max);
            let shuffled = SHUFFLES as u64;
            let row: Tally = [
                1,
                u64::from(winner != native),
                shuffled - all[winner],
                u64::from(winner != approval),
                u64::from(winner != split),
                u64::from(approval != native),
                u64::from(split != native),
                shuffled - all[native],
                all.iter().map(|&n| n * n.saturating_sub(1)).sum(),
                all[most(&all)],
                held[most(&seen)],
                u64::from(most(&all) == native),
                u64::from(winner != first),
                u64::from(winner != native && first == native),
                u64::from(winner == native && first != native),
                u64::from(winner != native && ranked_beats(&truth, winner, native)),
                u64::from(tie),
                u64::from(champion.is_some()),
                u64::from(champion == Some(winner)),
                u64::from(champion == Some(native)),
                s.iter().filter(repeats).count() as u64,
                s.iter().filter(ends).count() as u64,
            ];
            for (sum, x) in sums[at].iter_mut().zip(row) {
                *sum += x;
            }
            at += 1;
        }
    }
}

fn run(plan: &Plan, model: usize) -> Vec<(Cell, Tally)> {
    let labels = cells(plan, model);
    let next = AtomicU64::new(1);
    let threads = std::thread::available_parallelism().map_or(4, |n| n.get());
    let mut total = vec![[0; COLUMNS.len()]; labels.len()];
    std::thread::scope(|scope| {
        let workers: Vec<_> = (0..threads)
            .map(|_| {
                scope.spawn(|| {
                    let mut mine = vec![[0; COLUMNS.len()]; labels.len()];
                    loop {
                        let family = next.fetch_add(1, Ordering::Relaxed);
                        if family > plan.elections {
                            return mine;
                        }
                        election(plan, model, family, &mut mine);
                    }
                })
            })
            .collect();
        for worker in workers {
            for (sum, part) in total.iter_mut().zip(worker.join().unwrap()) {
                for (a, b) in sum.iter_mut().zip(part) {
                    *a += b;
                }
            }
        }
    });
    labels.into_iter().zip(total).collect()
}

const FIELDS: &[usize] = &[2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20];
const TWO: &[(u32, bool)] = &[(5, false), (5, true)];
const MANY: &[(u32, bool)] = &[(5, false), (5, true), (2, false), (10, false), (100, false)];
const PLANS: [Plan; 4] = [
    Plan {
        voters: 17,
        elections: 10_000,
        fields: FIELDS,
        scales: TWO,
    },
    Plan {
        voters: 101,
        elections: 10_000,
        fields: FIELDS,
        scales: MANY,
    },
    Plan {
        voters: 1001,
        elections: 2_000,
        fields: FIELDS,
        scales: TWO,
    },
    Plan {
        voters: 10_001,
        elections: 1_000,
        fields: &[2, 3, 5, 7],
        scales: &[(5, false)],
    },
];
fn table(voters: Option<usize>) {
    println!("model,voters,k,top_mark,stretched,{}", COLUMNS.join(","));
    for plan in PLANS
        .iter()
        .filter(|p| voters.is_none_or(|n| n == p.voters))
    {
        for model in 0..MODELS.len() {
            for (c, tally) in run(plan, model) {
                let numbers: Vec<_> = tally.iter().map(u64::to_string).collect();
                let stretched = u8::from(c.scale.1);
                println!(
                    "{},{},{},{},{stretched},{}",
                    MODELS[c.model],
                    c.voters,
                    c.k,
                    c.scale.0,
                    numbers.join(",")
                );
            }
        }
    }
}

/// One election per line: scores, rankings, draw and the four winners.
fn sample() {
    println!("model,voters,k,scores,rankings,draw,star,irv,approval_irv,split_irv");
    for (model, name) in MODELS.iter().enumerate() {
        for family in 1..=150 {
            for (voters, k) in [(4, 3), (7, 5), (12, 6), (17, 8)] {
                let u = preferences(model, voters, family);
                let lot = lottery(model, voters, family);
                let s: Vec<_> = u.iter().map(|r| marks(r, k, 5, family % 2 == 0)).collect();
                let mut noise = draws(model, voters, family, 3);
                let orders: Vec<_> = s
                    .iter()
                    .map(|r| completed(r, &keys(&random_order(&mut noise))))
                    .collect();
                let text = |rows: Vec<String>| rows.join("/");
                let a = text(
                    s.iter()
                        .map(|r| r[..k].iter().map(u32::to_string).collect())
                        .collect(),
                );
                let b = text(
                    orders
                        .iter()
                        .map(|r| {
                            let mut field: Vec<_> = (0..k).collect();
                            field.sort_by_key(|&c| Reverse(r[c]));
                            field.iter().map(usize::to_string).collect()
                        })
                        .collect(),
                );
                let mut draw: Vec<_> = (0..k).collect();
                draw.sort_by_key(|&c| lot[c]);
                let draw: String = draw.iter().map(usize::to_string).collect();
                println!(
                    "{name},{voters},{k},{a},{b},{draw},{},{},{},{}",
                    star(&s, k, 5, &lot),
                    irv(&orders, k, &lot).0,
                    equal_irv(&s, k, &lot, false),
                    equal_irv(&s, k, &lot, true)
                );
            }
        }
    }
}

fn main() {
    match std::env::args().nth(1).as_deref() {
        None => table(None),
        Some("sample") => sample(),
        Some(n) => table(Some(n.parse().expect("a number of voters, or sample"))),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use star_tabulation::{Ballot, Contest, TieFloor, tabulate};

    /// Tiny electorates tie constantly, so every rung of both ladders gets used.
    #[test]
    fn star_matches_the_library_tabulator() {
        let mut rng = ChaCha12Rng::seed_from_u64(7);
        for trial in 0..40_000 {
            let (n, k) = (rng.random_range(1..8), rng.random_range(2..7));
            let max = if trial % 2 == 0 { 5 } else { 2 };
            let s: Vec<Marks> = (0..n)
                .map(|_| std::array::from_fn(|i| if i < k { rng.random_range(0..=max) } else { 0 }))
                .collect();
            let mut lot: [usize; POOL] = std::array::from_fn(|i| i);
            lot.shuffle(&mut rng);
            let mut draw: Vec<_> = (0..k).collect();
            draw.sort_by_key(|&c| lot[c]);
            let ballots = s.iter().map(|r| Ballot::new(r[..k].to_vec())).collect();
            let contest = Contest::new(k, ballots)
                .with_max_score(max)
                .with_floor(TieFloor::LotOrder(draw));
            assert_eq!(star(&s, k, max, &lot), tabulate(&contest).unwrap().winner);
        }
    }

    /// With no equal marks the three instant runoff counts are the same count.
    #[test]
    fn strict_ballots_make_every_instant_runoff_agree() {
        let mut rng = ChaCha12Rng::seed_from_u64(8);
        for _ in 0..5_000 {
            let k = rng.random_range(2..7);
            let mut lot: [usize; POOL] = std::array::from_fn(|i| i);
            lot.shuffle(&mut rng);
            let s: Vec<Marks> = (0..rng.random_range(1..12))
                .map(|_| {
                    let mut row: Vec<u32> = (0..6).collect();
                    row.shuffle(&mut rng);
                    std::array::from_fn(|i| if i < k { row[i] } else { 0 })
                })
                .collect();
            let orders: Vec<_> = s
                .iter()
                .map(|r| completed(r, &keys(&random_order(&mut rng))))
                .collect();
            let w = irv(&orders, k, &lot).0;
            assert_eq!(
                [w, w],
                [equal_irv(&s, k, &lot, false), equal_irv(&s, k, &lot, true)]
            );
        }
    }

    #[test]
    fn a_stretched_ballot_uses_both_ends() {
        for u in preferences(3, 200, 1) {
            let s = marks(&u, 4, 5, true);
            assert!(s[..4].contains(&0) && s[..4].contains(&5) && s[4..] == [0; 16]);
        }
    }
}
