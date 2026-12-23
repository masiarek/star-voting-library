// Practice profiles. One digit per choice in A, B, C, D, E order, high is best.
// For ranked counts we discard the distances between adjacent values.
const majority = '210 210 210 054 054';
const group = '3210 3210 3210 0145 0145';
const clone = '1423 1423 4312 4321 3241 2134';
const withClone = clone.split(' ').map(row=>{
  const [a] = row;
  return Array.from(row,v=>v>=a ? Number(v)+1 : v).join('')+a;
}).join(' ');
const join = '14341 33223 43135 12544 41354 33524 21312';
const joinStars = '014 450 230 405 503 240';
const later = '51233 35434 32541 15122 51345 14313 ';
const laterStars = '305 104 103 432 032 540 032 320 ';
const districts = ['4231 1243 4123 1243 2413 1234','1432 3142 1432 4132 3214 2314'];
const districtsStars = ['501 014 203','413 130 534 025 234 250'];
const major = ['STAR','Three of five voters put A first. A would beat either rival 3–2, but B and C earn more stars. All five prefer B to C.',[majority],'B'];
const mutual = ['STAR','Three of five voters put both A and B above C and D. C and D earn 11 and 10 stars, so both finalists come from outside the group.',[group],'C'];

// Published Library pages, relative to compare.html. The ballot sets stay in this table.
const topics = '../../07_Concepts/topics/';
const paradoxes = '../../07_Concepts/voting_paradoxes/';
export const guides = {
  'Majority': topics+'majority_criterion/index.html#the-plain-english-version',
  'Majority loser': paradoxes+'absolute_loser_paradox.html',
  'Mutual majority': topics+'majority_criterion/index.html#mutual-majority',
  'Condorcet winner': topics+'condorcet/index.html',
  'Condorcet loser': paradoxes+'condorcet_loser_paradox.html',
  'Smith criterion': topics+'smith_set.html#the-definition-the-smallest-club-that-beats-everyone-outside',
  'Independence of clones': '../../05_Ranked_Robin/03_Criteria/clone_independence/index.html',
  'Monotonicity': topics+'monotonicity/index.html',
  'Local independence': 'index.html#local-independence',
  'Reversal symmetry': '../reversal_symmetry/index.html#reversing-star-scores',
  'Participation': topics+'participation/index.html',
  'Consistency': '../reinforcement_paradox/index.html',
  'Later-no-harm': topics+'favorite_betrayal_and_later_no_harm.html',
  'Resolvability': 'index.html#resolvability',
  'Fast computation': 'index.html#fast-computation'
};

// Each example has a method, a reading prompt, one or more elections and expected winners.
// In a two-part example the second ballot list replaces the first one.
export const criteria = [
  ['Majority','Must a candidate win if more than half the voters put them alone in first place?', 'yyn',
   'The same voters give A a majority against every rival. That guarantees A wins under Copeland and Ranked Robin. In STAR, A would win any runoff they reached. The risk is finishing third or lower in total stars.',[major]],
  ['Majority loser','Must a candidate lose if more than half the voters put them alone in last place?', 'yyy',
   'That majority prefers every other candidate. The last choice loses every matchup, including any STAR runoff they could reach.'],
  ['Mutual majority','If a majority puts the same group above every outsider, must the winner come from that group?', 'yyn',
   'Voters can disagree about their favorite within the group. Each member beats every outsider. An outsider can earn points only against the other outsiders, so each member finishes ahead of every outsider. STAR can send both outsiders to the runoff.',[mutual]],
  ['Condorcet winner','Does a candidate who beats every opponent head-to-head always win?', 'yyn',
   'Different voters can supply the winning votes against each rival. Winning every matchup puts this candidate first under both ranked methods. STAR compares just the two highest scorers in the runoff. A can beat B and C separately while finishing third in stars.',[major]],
  ['Condorcet loser','Must a candidate who loses every head-to-head matchup lose the election?', 'yyy',
   'Every rival has at least the win against that candidate. The candidate has none. They would also lose a STAR runoff against any finalist. A drawn matchup is different from a loss.'],
  ['Smith criterion','Must the winner belong to the smallest nonempty group whose members each beat every outsider?', 'yyn',
   'Different voters can give the group its wins in different matchups. Each member beats every outsider, so even the best outsider trails every member on matchup points. Here A alone forms the Smith set. STAR can still elect B.',[major]],
  ['Independence of clones','Must adding a near-copy of a candidate leave the outcome unchanged for everyone outside the pair?', 'nnn',
   'A clone ranks next to its original on every ballot, with no outsider between them. Here the extra matchup changes the lead. In STAR, two similar high scorers can take both finalist places. The scores of the original candidates stay fixed.',[
    ['Ranked','Add E just below A everywhere. B loses the lead to A.',[clone,withClone],'BA'],
    ['STAR','Add D just below B everywhere. A loses a finalist place.', ['540 540 540 051 051','5403 5403 5403 0514 0514'],'AB']]],
  ['Monotonicity','If voters raise only the winner’s rank or score, must that candidate keep winning?', 'yyy',
   'For the ranked rules, the winner’s matchups can only improve. A new matchup point or half-point puts a tied leader ahead. Otherwise the tied group stays fixed and the winner’s margins cannot worsen. In STAR with a clear cutoff, raising just the winner’s stars keeps them in the runoff against the same highest-scoring rival and cannot cost a runoff vote.'],
  ['Local independence','If we remove the candidate who finished last, must everyone else finish in the same order?', 'nnx',
   'B finishes last. Removing B costs C a win and erases a loss for D. D takes the lead even though nobody changed how they ranked C against D. The STAR rule here selects one winner without ordering the entire field, so this test does not apply.',[
    ['Ranked','Remove B from every ranking. The second count keeps the original names.', ['4123 2134 1342 1432 3124 4231 2413 3241','423 234 142 132 324 431 213 341'],'CD',['ABCD','ACD']]]],
  ['Reversal symmetry','If everyone reverses their ballot, must the original winner stop winning outright?', 'yyn',
   'Every win becomes a loss and every loss becomes a win. A leader can remain on top only if everyone was level. In that case the Library compares all margins, which also reverse. With STAR a middle scorer can face a different opponent and win both times.',[
    ['STAR','Replace each score s with 5 − s. C beats A first, then B.', ['305 520 032','250 035 523'],'CC']]],
  ['Participation','Is a voter guaranteed to do at least as well by voting sincerely as by staying home?', 'nnn',
   'Read the last ballot of the second count. Its voter prefers the original winner to the new winner. In STAR the added ballot puts C ahead of B in stars. A then beats C, even though the new voter prefers B to A.',[
    ['Ranked','The added voter prefers C to E.', [join,join+' 51342'],'CE'],
    ['STAR','The added voter gives B two stars and A one.', [joinStars,joinStars+' 125'],'BA']]],
  ['Consistency','If two groups elect the same person separately, must that person win when their ballots are combined?', 'nnn',
   'The first two counts are separate groups. The last count combines every ballot. Winning individual matchups or making the runoff can depend on which ballots are pooled.',[
    ['Ranked','Both groups elect D. The combined count elects C.', [...districts,districts.join(' ')],'DDC'],
    ['STAR','Both groups elect C. The combined count elects A.', [...districtsStars,districtsStars.join(' ')],'CCA']]],
  ['Later-no-harm','Is a higher choice always safe from losing when you add a backup?', 'nnn',
   'Only the final ballot changes. In the ranked example it adds B below E while all omitted choices stay tied at the bottom. In STAR we test increasing a lower score from zero while keeping it below the favorite.',[
    ['Ranked','The voter keeps E first and adds B second.', [later+'00005',later+'01005'],'EB'],
    ['STAR','C keeps five stars. B goes from zero to three.', [laterStars+'005',laterStars+'035'],'CB']]],
  ['Resolvability','In this model, does the chance of a tie for first approach zero as more people vote?', 'nyy',
   'Each voter independently picks one of six rankings of three candidates, all equally likely. For STAR the ranks get 5, 3 and 1 stars. A cycle gives each candidate one win and one loss, so Copeland ties even when every matchup is decisive. Cycles persist in this model. The exact ties in margins, stars or runoff votes needed to leave Ranked Robin or STAR unresolved become rare.'],
  ['Fast computation','Can we find the winner in polynomial time as the numbers of voters and candidates grow?', 'yyy',
   'Ten candidates make 45 pairs. Twenty make 190. Both ranked methods can check each pair once per ballot. STAR can add up the scores and then compare just the finalists. All three avoid trying every possible finishing order.']
];
