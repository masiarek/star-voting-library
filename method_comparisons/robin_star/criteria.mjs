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
const major = ['STAR','Three of five voters put A first. B and C have more stars. B wins the runoff.',[majority],'B'];
const mutual = ['STAR','Three voters put both A and B above C and D. Both finalists come from outside that group.',[group],'C'];

// Each example has a method, a reading prompt, one or more elections and expected winners.
// In a two-part example the second ballot list replaces the first one.
export const criteria = [
  ['Majority','Does a candidate placed strictly first by more than half of voters always win?', 'yyn',
   'A strict majority for A gives A a win against each rival. That puts A alone at the top of both head-to-head counts. STAR uses score totals to pick finalists, so even a majority favorite can miss the runoff.',[major]],
  ['Majority loser','Is someone placed strictly last by more than half always excluded from winning?', 'yyy',
   'That majority prefers every other candidate. The last choice loses every matchup, including any STAR runoff they could reach.'],
  ['Mutual majority','If a majority puts the same group above every outsider, must the winner come from that group?', 'yyn',
   'Each member beats every outsider. Members can disagree about the order within the group. With k outsiders each member earns at least k wins, while an outsider can earn at most k − 1. STAR totals can advance two outsiders.',[mutual]],
  ['Condorcet winner','Does a candidate who beats every opponent head-to-head always win?', 'yyn',
   'Such a candidate earns every possible win and needs no tiebreak. STAR compares just the two highest scorers in the runoff. A can beat B and C separately while finishing third in stars.',[major]],
  ['Condorcet loser','Can we rule out a winner who loses every head-to-head matchup?', 'yyy',
   'Every rival has at least the win against that candidate. The candidate has none. They would also lose a STAR runoff against any finalist. A drawn matchup is different from a loss.'],
  ['Smith criterion','Must the winner belong to the smallest nonempty group whose members each beat every outsider?', 'yyn',
   'The count of wins protects this group for the same reason as mutual majority. Different voters can form the majority in each matchup. When A beats everyone, the group contains just A. That is enough to test STAR.',[major]],
  ['Independence of clones','Can adding a near-copy of a candidate never change whether someone outside the pair wins?', 'nnn',
   'A clone ranks next to its original on every ballot, with no outsider between them. Here the extra matchup changes the lead. In STAR, two similar high scorers can take both finalist places. The scores of the original candidates stay fixed.',[
    ['Ranked','Add E just below A everywhere. B loses the lead to A.',[clone,withClone],'BA'],
    ['STAR','Add D just below B everywhere. A loses a finalist place.', ['540 540 540 051 051','5403 5403 5403 0514 0514'],'AB']]],
  ['Monotonicity','If voters move only the winner higher, must that candidate keep winning?', 'yyy',
   'For the ranked rules, the winner’s matchups can only improve. A new matchup point or half-point puts a tied leader ahead. Otherwise the tied group stays fixed and the winner’s margins cannot worsen. In STAR with a clear cutoff, raising just the winner’s stars keeps them in the runoff against the same highest-scoring rival and cannot cost a runoff vote.'],
  ['Local independence','Does removing the sole last-place candidate preserve the order among the remaining candidates?', 'nnx',
   'Here B is last by Copeland points and C leads outright. Remove B and D takes the lead under both ranked rules. This already violates preservation of the order. Our STAR rule picks a winner without specifying a complete final ranking, so this version has no STAR verdict.',[
    ['Ranked','Remove B from every ranking. The second count keeps the original names.', ['4123 2134 1342 1432 3124 4231 2413 3241','423 234 142 132 324 431 213 341'],'CD',['ABCD','ACD']]]],
  ['Reversal symmetry','If everyone reverses their preferences, must a unique winner cease to be the unique winner?', 'yyn',
   'Reversal negates wins minus losses. A leader can remain on top only if everyone was level. In that case the Library compares all margins, which also reverse. With STAR a middle scorer can face a different opponent and win both times.',[
    ['STAR','Replace each score s with 5 − s. C beats A first, then B.', ['305 520 032','250 035 523'],'CC']]],
  ['Participation','Can we rule out a voter getting a worse outcome by joining in with a sincere ballot?', 'nnn',
   'Read the last ballot of the second count. Its voter prefers the original winner to the new winner.',[
    ['Ranked','The added voter prefers C to E.', [join,join+' 51342'],'CE'],
    ['STAR','The added voter gives B two stars and A one.', [joinStars,joinStars+' 125'],'BA']]],
  ['Consistency','If two groups elect the same person separately, must that person win when their ballots are combined?', 'nnn',
   'The first two counts are separate groups. The last count combines every ballot. Winning individual matchups or making the runoff can depend on which ballots are pooled.',[
    ['Ranked','Both groups elect D. The combined count elects C.', [...districts,districts.join(' ')],'DDC'],
    ['STAR','Both groups elect C. The combined count elects A.', [...districtsStars,districtsStars.join(' ')],'CCA']]],
  ['Later-no-harm','Does adding a lower preference always leave an earlier choice safe?', 'nnn',
   'Only the final ballot changes. In the ranked example it adds B below E while all omitted choices stay tied at the bottom. In STAR we test increasing a lower score from zero while keeping it below the favorite.',[
    ['Ranked','The voter keeps E first and adds B second.', [later+'00005',later+'01005'],'EB'],
    ['STAR','C keeps five stars. B goes from zero to three.', [laterStars+'005',laterStars+'035'],'CB']]],
  ['Resolvability','Does the chance of a tie for first tend to zero as the electorate grows?', 'nyy',
   'Model for this row only · Three candidates. Each voter independently chooses one of the six strict orders with equal probability. Give those positions 5, 3 and 1 stars for STAR. A three-way cycle retains a positive limiting probability and always ties bare Copeland. A tied matchup becomes rare. In a cycle, Ranked Robin needs exact equality of two net margins to stay tied. STAR needs a tied score total or matchup. Each equality is a tie in a sum of independent, varying ballot contributions, whose probability tends to zero. This says nothing about a particular electorate.'],
  ['Fast computation','Can the count be computed in polynomial time as the numbers of voters and candidates grow?', 'yyy',
   'With n candidates there are n × (n − 1) / 2 pairs. Both ranked methods can count those pairs in one pass per ballot and then sum margins. STAR can total scores and revisit the ballots for the finalists. This describes the work of counting, excluding encryption and audit procedures.']
];
