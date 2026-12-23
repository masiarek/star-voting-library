//! Synthetic profiles only. Each family defines a fixed universe of 20 candidates.
//! Fields are prefixes of this universe. Ballot priorities and count lots are separate.
use rand::{Rng, SeedableRng, seq::SliceRandom};
use rand_chacha::ChaCha12Rng;
use star_tabulation::{Ballot, Contest, TieFloor, tabulate};
use std::{
    array,
    cmp::Reverse,
    io::{self, Write},
};

const K: usize = 20;
const R: usize = 32;
const SEED: u64 = 20261222;
type Order = [usize; K];
type Utility = [f64; K];
type Point = (f64, f64);

fn stream(family: u64, channel: u64) -> ChaCha12Rng {
    let mut rng = ChaCha12Rng::seed_from_u64(SEED);
    rng.set_stream(family * 16 + channel);
    rng
}

fn priority(rng: &mut ChaCha12Rng) -> Order {
    let mut p = array::from_fn(|i| i);
    p.shuffle(rng);
    p
}

fn normal_pair(rng: &mut ChaCha12Rng) -> Point {
    let radius = (-2.0 * (1.0 - rng.random::<f64>()).ln()).sqrt();
    let angle = std::f64::consts::TAU * rng.random::<f64>();
    (radius * angle.cos(), radius * angle.sin())
}

fn group(rng: &mut ChaCha12Rng) -> Point {
    match rng.random_range(0u32..10) {
        0..=4 => (-0.55, -0.30),
        5..=7 => (0.55, -0.30),
        _ => (0.0, 0.60),
    }
}

fn around(at: Point, offset: Point, sd: f64) -> Point {
    (at.0 + sd * offset.0, at.1 + sd * offset.1)
}

fn spatial(v: Point, candidates: &[Point; K]) -> Utility {
    candidates.map(|p| 1.0 - (v.0 - p.0).hypot(v.1 - p.1) / 2.0)
}

fn utilities(family: u64, model: &str, n: usize) -> Vec<Utility> {
    let mut c = stream(family, 0);
    let mut v = stream(family, 1);
    match model {
        "independent" => (0..n).map(|_| array::from_fn(|_| v.random())).collect(),
        "line" => {
            let field: Utility = array::from_fn(|_| c.random());
            (0..n)
                .map(|_| {
                    let x = v.random::<f64>();
                    field.map(|y| 1.0 - (x - y).abs())
                })
                .collect()
        }
        "groups" | "overlap" => {
            let field = array::from_fn(|_| around(group(&mut c), normal_pair(&mut c), 0.18));
            let sd = if model == "groups" { 0.18 } else { 0.42 };
            (0..n)
                .map(|_| spatial(around(group(&mut v), normal_pair(&mut v), sd), &field))
                .collect()
        }
        _ => unreachable!(),
    }
}

fn stars(u: &Utility) -> [u32; K] {
    u.map(|x| (x.clamp(0.0, 1.0) * 5.0).round() as u32)
}

fn native(u: &Utility) -> Order {
    let mut order = array::from_fn(|i| i);
    order.sort_unstable_by(|&i, &j| u[j].total_cmp(&u[i]).then(i.cmp(&j)));
    order
}

fn complete(s: &[u32; K], p: &Order) -> Order {
    let mut order = array::from_fn(|i| i);
    order.sort_unstable_by_key(|&i| (Reverse(s[i]), p[i]));
    order
}

// Count the k-candidate prefix. An earlier position in the count lot protects
// a candidate in a tie for last. A later position is eliminated first.
#[derive(Debug, PartialEq, Eq, Clone, Copy)]
struct Decision {
    winner: usize,
    lot: bool,
    positive: bool,
    majority: bool,
    final_pair: Option<[usize; 2]>,
}

fn irv(ranks: &[Order], k: usize, lot: &Order) -> Decision {
    let mut active = [false; K];
    active[..k].fill(true);
    let mut next = vec![0usize; ranks.len()];
    let mut drew = false;
    let mut positive = false;
    for left in (1..=k).rev() {
        let mut top = [0usize; K];
        for (order, i) in ranks.iter().zip(&mut next) {
            while !active[order[*i]] {
                *i += 1;
            }
            top[order[*i]] += 1;
        }
        let mut low = usize::MAX;
        let mut loser = 0;
        let mut tied = false;
        for a in (0..k).filter(|&a| active[a]) {
            if top[a] > ranks.len() / 2 {
                let pair = (left == 2).then(|| {
                    [
                        active.iter().position(|&b| b).unwrap(),
                        active.iter().rposition(|&b| b).unwrap(),
                    ]
                });
                return Decision {
                    winner: a,
                    lot: drew,
                    positive,
                    majority: left == k,
                    final_pair: pair,
                };
            }
            if top[a] < low {
                low = top[a];
                loser = a;
                tied = false;
            } else if top[a] == low {
                tied = true;
                if lot[a] > lot[loser] {
                    loser = a;
                }
            }
        }
        drew |= tied;
        positive |= tied && low > 0;
        active[loser] = false;
    }
    unreachable!()
}

fn star(scores: &[[u32; K]], k: usize, lot: &Order) -> star_tabulation::StarResult {
    let ballots = scores
        .iter()
        .map(|s| Ballot::new(s[..k].to_vec()))
        .collect();
    let mut p: Vec<_> = (0..k).collect();
    p.sort_unstable_by_key(|&a| lot[a]);
    tabulate(&Contest::new(k, ballots).with_floor(TieFloor::LotOrder(p))).unwrap()
}

// Recount sampled profiles without a priority order. Stop before any draw.
// This version scans every ranking from the beginning after each elimination.
fn before_draw(ranks: &[Order], k: usize) -> Option<usize> {
    let mut active: Vec<_> = (0..k).collect();
    loop {
        let mut counts = [0usize; K];
        for ranking in ranks {
            let first = ranking.iter().find(|a| active.contains(a)).unwrap();
            counts[*first] += 1;
        }
        if let Some(&winner) = active.iter().find(|&&a| counts[a] > ranks.len() / 2) {
            return Some(winner);
        }
        let low = active.iter().map(|&a| counts[a]).min().unwrap();
        let old_len = active.len();
        active.retain(|&a| counts[a] != low);
        if active.len() + 1 != old_len {
            return None;
        }
    }
}

fn check(scores: &[[u32; K]], k: usize, ranks: &[Order], r: Decision) {
    for (s, order) in scores.iter().zip(ranks) {
        assert!(order.windows(2).all(|p| s[p[0]] >= s[p[1]]));
    }
    assert_eq!(before_draw(ranks, k), (!r.lot).then_some(r.winner));
}

fn trial(out: &mut impl Write, model: &str, n: usize, family: u64, id: usize) -> io::Result<()> {
    let u = utilities(family, model, n);
    let s: Vec<_> = u.iter().map(stars).collect();
    let raw: Vec<_> = u.iter().map(native).collect();
    let lot = priority(&mut stream(family, 2));
    let alternate = priority(&mut stream(family, 5));
    let shared = priority(&mut stream(family, 3));
    let common: Vec<_> = s.iter().map(|row| complete(row, &shared)).collect();
    let mut shuffle = stream(family, 4);
    let orders: Vec<Vec<_>> = (0..R)
        .map(|_| {
            s.iter()
                .map(|row| complete(row, &priority(&mut shuffle)))
                .collect()
        })
        .collect();
    for k in 2..=K {
        let a = star(&s, k, &lot);
        let b = irv(&raw, k, &lot);
        let c = irv(&common, k, &lot);
        let a2 = if a.lot_decided() {
            star(&s, k, &alternate).winner
        } else {
            a.winner
        };
        let b2 = if b.lot {
            irv(&raw, k, &alternate).winner
        } else {
            b.winner
        };
        if !b.positive {
            assert_eq!(b.winner, b2);
        }
        let mut f = a.finalists.unwrap();
        f.sort_unstable();
        let equal = a.runoff.as_ref().unwrap().equal_support;
        let tied_top = s
            .iter()
            .filter(|row| {
                let hi = *row[..k].iter().max().unwrap();
                row[..k].iter().filter(|&&x| x == hi).count() > 1
            })
            .count();
        if b.final_pair == Some(f) && equal == 0 {
            assert_eq!(a.winner, b.winner);
        }
        if id <= 5 {
            check(&s, k, &raw, b);
            check(&s, k, &common, c);
        }
        write!(
            out,
            "{model},{n},{id},{family},{k},{},{},{},{},{equal},{},{},{},{},{},{},{tied_top}",
            a.winner,
            u8::from(a.lot_decided()),
            f[0],
            f[1],
            b.winner,
            u8::from(b.lot),
            u8::from(b.majority),
            u8::from(b.final_pair == Some(f)),
            c.winner,
            u8::from(c.lot)
        )?;
        for (i, order) in orders.iter().enumerate() {
            let random = irv(order, k, &lot);
            if id <= 5 && i == 0 {
                check(&s, k, order, random);
            }
            write!(out, ",{},{}", random.winner, u8::from(random.lot))?;
        }
        for order in &orders {
            write!(out, ",{}", irv(order, k, &alternate).winner)?;
        }
        let repeated = s
            .iter()
            .filter(|row| {
                let mut seen = [false; 6];
                row[..k]
                    .iter()
                    .any(|&score| std::mem::replace(&mut seen[score as usize], true))
            })
            .count();
        let c2 = irv(&common, k, &alternate).winner;
        writeln!(out, ",{repeated},{c2},{},{a2},{b2}", u8::from(b.positive))?;
    }
    Ok(())
}

fn study(out: &mut impl Write, families: usize) -> io::Result<()> {
    assert!((1..1_000_000).contains(&families));
    write!(
        out,
        "model,voters,trial,family,k,star,star_lot,f1,f2,equal,native,native_lot,majority,same_pair,common,common_lot,tied_top"
    )?;
    for i in 1..=R {
        write!(out, ",r{i},lot{i}")?;
    }
    for i in 1..=R {
        write!(out, ",alt{i}")?;
    }
    writeln!(out, ",repeated,common_alt,positive,star_alt,native_alt")?;
    for_each_family(families, |model, n, family, id| {
        trial(out, model, n, family, id)
    })
}

fn for_each_family(
    families: usize,
    mut visit: impl FnMut(&str, usize, u64, usize) -> io::Result<()>,
) -> io::Result<()> {
    for (m, model) in ["independent", "line", "groups", "overlap"]
        .iter()
        .enumerate()
    {
        for n in [17, 101] {
            for id in 1..=families {
                let family = (m.min(2) * 1_000_000_000 + n * 1_000_000 + id) as u64;
                visit(model, n, family, id)?;
            }
        }
    }
    Ok(())
}

// Change only the finalist rule for three-way or larger score ties.
// Keep the original count priority, even when the new runoff needs a draw.
fn five_stars_first(
    result: &star_tabulation::StarResult,
    lot: &Order,
) -> Option<([usize; 2], usize)> {
    if !result.tiebreaks.iter().any(|t| t.tied.len() >= 3) {
        return None;
    }
    let score_key = |i: usize| {
        (
            result.total_scores[i],
            result.five_star_counts[i],
            Reverse(lot[i]),
        )
    };
    let mut candidates: Vec<_> = (0..result.total_scores.len()).collect();
    candidates.sort_unstable_by_key(|&i| Reverse(score_key(i)));
    let (a, b) = (candidates[0], candidates[1]);
    // The same runoff rule applies even if the two finalists change.
    let winner =
        if (result.preferences[a][b], score_key(a)) > (result.preferences[b][a], score_key(b)) {
            a
        } else {
            b
        };
    Some(([a.min(b), a.max(b)], winner))
}

fn tiebreaks(out: &mut impl Write) -> io::Result<()> {
    writeln!(
        out,
        "model,voters,trial,k,f1,f2,star,alt_f1,alt_f2,alt_star,native"
    )?;
    for_each_family(1000, |model, n, family, id| {
        let values = utilities(family, model, n);
        let scores: Vec<_> = values.iter().map(stars).collect();
        let ranks: Vec<_> = values.iter().map(native).collect();
        let lot = priority(&mut stream(family, 2));
        for k in 3..=K {
            let result = star(&scores, k, &lot);
            if let Some(([x, y], winner)) = five_stars_first(&result, &lot) {
                let mut finalists = result.finalists.unwrap();
                finalists.sort_unstable();
                let [a, b] = finalists;
                if [x, y] == [a, b] {
                    assert_eq!(winner, result.winner);
                }
                writeln!(
                    out,
                    "{model},{n},{id},{k},{a},{b},{},{x},{y},{winner},{}",
                    result.winner,
                    irv(&ranks, k, &lot).winner
                )?;
            }
        }
        Ok(())
    })
}

// A separate illustration. Translate one centered sample without redrawing voters.
fn maps(out: &mut impl Write) -> io::Result<()> {
    let mut rng = stream(0, 6);
    let mut offsets: Vec<_> = (0..101).map(|_| normal_pair(&mut rng)).collect();
    let mx = offsets.iter().map(|p| p.0).sum::<f64>() / 101.0;
    let my = offsets.iter().map(|p| p.1).sum::<f64>() / 101.0;
    for p in &mut offsets {
        p.0 -= mx;
        p.1 -= my;
    }
    let field: [Point; K] = [
        (-0.55, -0.30),
        (0.55, -0.30),
        (0.0, 0.60),
        (-0.04, -0.05),
        (0.65, 0.48),
        (-0.62, 0.44),
        (0.12, -0.74),
        (0.31, 0.15),
        (-0.26, 0.28),
        (-0.75, -0.65),
        (0.81, -0.69),
        (-0.8, 0.01),
        (-0.3, -0.59),
        (-0.6, 0.78),
        (0.32, 0.8),
        (0.84, 0.05),
        (-0.20, 0.83),
        (0.03, 0.28),
        (0.36, -0.43),
        (-0.41, 0.06),
    ];
    let lot = priority(&mut stream(0, 2));
    let mut rnd = stream(0, 4);
    let priorities: Vec<_> = (0..101).map(|_| priority(&mut rnd)).collect();
    writeln!(
        out,
        "k,sd,x,y,star,native,shuffle,star_lot,native_lot,shuffle_lot,equal,native_positive,shuffle_positive"
    )?;
    for sd in [0.18, 0.42] {
        for j in 0..=80 {
            for i in 0..=80 {
                let center = (i as f64 / 40.0 - 1.0, 1.0 - j as f64 / 40.0);
                let u: Vec<_> = offsets
                    .iter()
                    .map(|&p| spatial(around(center, p, sd), &field))
                    .collect();
                let s: Vec<_> = u.iter().map(stars).collect();
                let raw: Vec<_> = u.iter().map(native).collect();
                let shuffled: Vec<_> = s
                    .iter()
                    .zip(&priorities)
                    .map(|(r, q)| complete(r, q))
                    .collect();
                for k in [3, 5, 6, 7, 20] {
                    let a = star(&s, k, &lot);
                    let b = irv(&raw, k, &lot);
                    let c = irv(&shuffled, k, &lot);
                    writeln!(
                        out,
                        "{k},{sd},{i},{j},{},{},{},{},{},{},{},{},{}",
                        a.winner,
                        b.winner,
                        c.winner,
                        u8::from(a.lot_decided()),
                        u8::from(b.lot),
                        u8::from(c.lot),
                        a.runoff.unwrap().equal_support,
                        u8::from(b.positive),
                        u8::from(c.positive)
                    )?;
                }
            }
        }
    }
    Ok(())
}
fn main() -> io::Result<()> {
    let mut out = io::BufWriter::new(io::stdout().lock());
    let args: Vec<_> = std::env::args().collect();
    match args.get(1).map(String::as_str) {
        Some("tiebreaks") => tiebreaks(&mut out)?,
        Some("maps") => maps(&mut out)?,
        Some("entry") => entry(&mut out)?,
        Some("welfare") => welfare(&mut out)?,
        n => study(
            &mut out,
            n.map_or(1000, |x| x.parse().expect("supply a family count")),
        )?,
    }
    out.flush()
}
// Optional secondary endpoint. Use unrounded, unclipped preferences.
fn losses(u: &[Utility], k: usize, winner: usize) -> (f64, f64) {
    let mut gaps: Vec<f64> = u
        .iter()
        .map(|row| row[..k].iter().copied().fold(f64::NEG_INFINITY, f64::max) - row[winner])
        .collect();
    gaps.sort_by(|a, b| b.total_cmp(a));
    let n = gaps.len();
    let tail =
        (10.0 * gaps[..n / 10].iter().sum::<f64>() + (n % 10) as f64 * gaps[n / 10]) / n as f64;
    (gaps.iter().sum::<f64>() / n as f64, tail)
}

fn welfare(out: &mut impl Write) -> io::Result<()> {
    writeln!(
        out,
        "model,voters,trial,k,diff,mean_star,mean_irv,tail_star,tail_irv,prefer_star,prefer_irv"
    )?;
    for (m, model) in ["independent", "line", "groups", "overlap"]
        .iter()
        .enumerate()
    {
        for n in [17, 101] {
            for id in 1..=1000 {
                let family = (m.min(2) * 1_000_000_000 + n * 1_000_000 + id) as u64;
                let u = utilities(family, model, n);
                let s: Vec<_> = u.iter().map(stars).collect();
                let ranks: Vec<_> = u.iter().map(native).collect();
                let lot = priority(&mut stream(family, 2));
                for k in 2..=K {
                    let a = star(&s, k, &lot).winner;
                    let b = irv(&ranks, k, &lot).winner;
                    let (am, at) = losses(&u, k, a);
                    let (bm, bt) = losses(&u, k, b);
                    let pa = u.iter().filter(|v| v[a] > v[b]).count();
                    let pb = u.iter().filter(|v| v[b] > v[a]).count();
                    writeln!(
                        out,
                        "{model},{n},{id},{k},{},{am:.12},{bm:.12},{at:.12},{bt:.12},{pa},{pb}",
                        u8::from(a != b)
                    )?;
                }
            }
        }
    }
    Ok(())
}

#[test]
fn losses_weight_partial_tenth_and_keep_raw_values() {
    let mut u = [[0.0; K]; 17];
    u[0][1] = -1.;
    u[1][0] = 0.5;
    let (mean, tail) = losses(&u, 2, 1);
    assert!((mean - 1.5 / 17.0).abs() < 1e-12);
    assert!((tail - 13.5 / 17.0).abs() < 1e-12);
    assert_eq!(losses(&u, 2, 0), (0.0, 0.0));
}

// Shared exposure: require the same incumbent winner under both rules before entry.
// Record initial-order support from unrounded preferences, never as STAR vote transfers.
fn entry(out: &mut impl Write) -> io::Result<()> {
    writeln!(
        out,
        "model,voters,trial,k,candidate_group,before,kept,switched,same_group"
    )?;
    for model in ["groups", "overlap"] {
        for n in [17, 101] {
            for id in 1..=1000 {
                let family = (2_000_000_000 + n * 1_000_000 + id) as u64;
                let mut c = stream(family, 0);
                let centers: [Point; K] = array::from_fn(|_| {
                    let center = group(&mut c);
                    let _ = normal_pair(&mut c);
                    center
                });
                let u = utilities(family, model, n);
                let ranks: Vec<_> = u.iter().map(native).collect();
                for k in 3..=K {
                    let entrant = k - 1;
                    let label = if centers[entrant].0 < 0.0 {
                        0
                    } else if centers[entrant].0 > 0.0 {
                        1
                    } else {
                        2
                    };
                    let mut stayed = [0usize; K];
                    let mut switched = [0usize; K];
                    for row in &ranks {
                        let before = *row.iter().find(|&&a| a < entrant).unwrap();
                        let after = *row.iter().find(|&&a| a < k).unwrap();
                        if after == before {
                            stayed[before] += 1;
                        } else {
                            assert_eq!(after, entrant);
                            switched[before] += 1;
                        }
                    }
                    for a in 0..entrant {
                        let prior = if centers[a] == centers[entrant] { 1 } else { 0 };
                        writeln!(
                            out,
                            "{model},{n},{id},{k},{label},{a},{},{},{}",
                            stayed[a], switched[a], prior
                        )?;
                    }
                }
            }
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    fn order(prefix: &[usize]) -> Order {
        let mut p = array::from_fn(|i| i);
        p[..prefix.len()].copy_from_slice(prefix);
        p
    }
    #[test]
    fn multiway_tie_can_change_the_winner_without_a_decisive_draw() {
        let mut scores = [[0; K]; 3];
        for (row, marks) in scores.iter_mut().zip([[1, 0, 5], [2, 1, 0], [3, 5, 1]]) {
            row[..3].copy_from_slice(&marks);
        }
        for p in [
            [0, 1, 2],
            [1, 0, 2],
            [0, 2, 1],
            [2, 0, 1],
            [1, 2, 0],
            [2, 1, 0],
        ] {
            let lot = order(&p);
            let result = star(&scores, 3, &lot);
            assert_eq!(result.total_scores, [6, 6, 6]);
            assert_eq!(result.finalists, Some([0, 1]));
            assert_eq!(result.winner, 0);
            assert_eq!(five_stars_first(&result, &lot), Some(([1, 2], 1)));
        }
    }

    #[test]
    fn only_ties_crossing_the_cutoff_with_at_least_three_names_qualify() {
        let mut scores = [[0; K]; 1];
        scores[0][..5].copy_from_slice(&[5, 4, 4, 3, 4]);
        let lot = order(&[]);
        for k in 2..=4 {
            assert_eq!(five_stars_first(&star(&scores, k, &lot), &lot), None);
        }
        assert_eq!(
            five_stars_first(&star(&scores, 5, &lot), &lot),
            Some(([0, 1], 0))
        );
        scores[0][..5].copy_from_slice(&[5, 4, 3, 3, 3]);
        assert_eq!(five_stars_first(&star(&scores, 5, &lot), &lot), None);
    }

    #[test]
    fn one_score_changes_finalists_while_all_rankings_stay_fixed() {
        for (mark, sums, winner, pair) in
            [(2, vec![5, 7, 6], 1, [1, 2]), (5, vec![8, 7, 6], 0, [0, 1])]
        {
            let mut s = [[0; K]; 3];
            for (row, values) in s.iter_mut().zip([[mark, 1, 0], [3, 2, 1], [0, 4, 5]]) {
                row[..3].copy_from_slice(&values);
            }
            let ranks = s.map(|scores| complete(&scores, &order(&[])));
            let r = star(&s, 3, &order(&[]));
            assert_eq!(r.total_scores, sums);
            assert_eq!(r.finalists, Some(pair));
            let runoff = r.runoff.unwrap();
            assert_eq!(runoff.votes, [2, 1]);
            assert_eq!(runoff.equal_support, 0);
            assert_eq!(r.winner, winner);
            assert_eq!(irv(&ranks, 3, &order(&[])).winner, 0);
        }
    }
    #[test]
    fn same_pair_strict() {
        let ballots = [order(&[1, 0]), order(&[]), order(&[])];
        let mut u = [[0.0; K]; 3];
        u[0][1] = 0.8;
        u[1][0] = 0.8;
        u[2][0] = 0.2;
        let s = star(&u.map(|v| stars(&v)), 2, &order(&[]));
        assert_eq!(s.winner, 0);
        assert_eq!(irv(&ballots, 2, &order(&[])).winner, s.winner);
    }
    #[test]
    fn within_ballot_ties_can_change_two_candidate_result() {
        let mut scores = [[0; K]; 3];
        for (row, pair) in scores.iter_mut().zip([[5, 4], [5, 5], [3, 3]]) {
            row[..2].copy_from_slice(&pair);
        }
        let lot = order(&[]);
        let a = star(&scores, 2, &lot);
        assert_eq!(a.winner, 0);
        assert_eq!(a.runoff.unwrap().equal_support, 2);
        for (p, winner) in [(order(&[]), 0), (order(&[1, 0]), 1)] {
            assert_eq!(
                irv(&scores.map(|s| complete(&s, &p)), 2, &lot).winner,
                winner
            );
        }
    }
    #[test]
    fn only_zero_ties_do_not_change_transfers() {
        let ballots = [
            order(&[1, 0, 2, 3, 4]),
            order(&[1, 0, 2, 3, 4]),
            order(&[]),
            order(&[]),
            order(&[2, 0, 1, 3, 4]),
        ];
        for p in [order(&[]), order(&[4, 3, 2, 1, 0])] {
            let d = irv(&ballots, 5, &p);
            assert!(d.lot && !d.positive);
            assert_eq!(d.winner, 0);
        }
    }
    #[test]
    fn positive_tie_can_matter() {
        let ballots = [order(&[0, 1, 2]), order(&[1, 2, 0]), order(&[2, 0, 1])];
        let a = irv(&ballots, 3, &order(&[]));
        let b = irv(&ballots, 3, &order(&[2, 1, 0]));
        assert!(a.lot && a.positive && b.positive);
        assert_eq!((a.winner, b.winner), (0, 1));
    }
    #[test]
    fn all_twenty_ranked_and_strict_differences_preserved() {
        let u = utilities(911, "groups", 101);
        let mut rng = stream(17, 4);
        for v in &u {
            let s = stars(v);
            for mut p in [native(v), complete(&s, &priority(&mut rng))] {
                assert!(p.windows(2).all(|w| s[w[0]] >= s[w[1]]));
                p.sort_unstable();
                assert_eq!(p, order(&[]));
            }
        }
    }
    #[test]
    fn counts_are_invariant_when_labels_and_priorities_move_together() {
        let k = 20;
        let lot = priority(&mut stream(1, 4));
        let rev = |i: usize| k - 1 - i;
        let renamed_lot = array::from_fn(|i| lot[rev(i)]);
        for id in 10..50 {
            let u = utilities(id, "groups", 17);
            let s: Vec<_> = u.iter().map(stars).collect();
            let renamed_s: Vec<_> = s.iter().map(|a| array::from_fn(|i| a[rev(i)])).collect();
            let ranks: Vec<_> = u.iter().map(native).collect();
            let renamed_ranks: Vec<_> = ranks.iter().map(|o| o.map(rev)).collect();
            assert_eq!(
                rev(irv(&ranks, k, &lot).winner),
                irv(&renamed_ranks, k, &renamed_lot).winner
            );
            assert_eq!(
                rev(star(&s, k, &lot).winner),
                star(&renamed_s, k, &renamed_lot).winner
            );
        }
    }
}
