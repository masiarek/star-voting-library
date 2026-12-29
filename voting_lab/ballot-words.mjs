// From star-secure-spec, phase1/web. The STAR Lab uses it too. Keep the two files the same.
// One ballot in plain words: what the voter likes best and least, what gets the same score, and which voting style of the
// Library's gallery the scores look like. The scores can't show why somebody votes this way, so the words don't guess.
export const gallery = 'https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/voting_styles/';
const styles = {
  nuanced:['Nuanced','5 for the best, 0 for the last choice, and scores in between.'],
  decent_backup:['Decent Backup','5 stars for one favorite, and a strong second choice with 4.'],
  not_much_of_a_backup:['Not Much of a Backup','5 stars for one favorite, and only 1 for the second choice.'],
  anyone_but:['Anyone But…','5 stars for every choice but one.'],
  approval_style:['Approval-style','Only 5s and 0s. Each choice is a yes or a no.'],
  traditional:['Traditional','Stars for one choice, and nothing for the others.'],
  ranked:['Ranked','A different score for each choice, one step apart, like a ranking.'],
  partial_ballot:['Partial Ballot','Some choices are blank. A blank counts as 0.'],
  compressed_middle:['Compressed Middle','No 5 and no 0. Every score is in the middle.'],
  protest_vote:['Protest Vote','Hardly any stars for anyone.'],
  same_score_for_all:['Same Score for All','No preference between any two choices.']
};
// The pages of the gallery, and the name and the sentence for each. close says what keeps a ballot from being Nuanced.
export function ballotStyle(scores) {
  const is = (page, close) => ({page,name:close ? 'Close to Nuanced' : styles[page][0],text:close ?? styles[page][1]});
  if (scores.every(score => score === null)) return null;
  const given = scores.map(score => score ?? 0), [most,second,...rest] = [...given].sort((a,b) => b-a);
  const least = Math.min(...given), some = given.filter(Boolean).length, zeros = given.length-some;
  if (most === least) return is('same_score_for_all');
  if (most < 3 && !least) return is('protest_vote');
  if (some === 1) return is('traditional');
  if (given.every(score => score === 5 || !score)) return is(zeros === 1 ? 'anyone_but' : 'approval_style');
  if (some === 2 && zeros && most === 5 && (second === 4 || second === 1)) return is(second === 4 ? 'decent_backup' : 'not_much_of_a_backup');
  if (rest.length && [most,second,...rest].every((score,i) => score === 5-i)) return is('ranked');
  if (scores.includes(null)) return is('partial_ballot');
  if (most < 5 && least) return is('compressed_middle');
  return is('nuanced',most < 5 ? 'Like Nuanced, but no choice gets 5 stars.' : least ? 'Like Nuanced, but every choice gets some stars.' : undefined);
}
// The choices by score, best first, and the groups with the same score.
export function ballotGroups(names, scores) {
  const groups = [5,4,3,2,1,0].map(score => ({score,names:names.filter((_,i) => (scores[i] ?? 0) === score)})).filter(group => group.names.length);
  const one = groups.length === 1;
  return {best:one ? null : groups[0],between:one ? [] : groups.slice(1,-1),least:one ? null : groups.at(-1),equal:groups.filter(group => group.names.length > 1)};
}
const and = (parts, say) => new Intl.ListFormat('en').formatToParts(parts.map((_,i) => String(i))).flatMap(({type,value}) => type === 'element' ? say(parts[value]) : value);
// The words on the page. h makes an element and color gives a choice its class. votes has a label and two finalists for each runoff.
export function ballotInWords({h, color, names, scores, who, votes = []}) {
  const style = ballotStyle(scores);
  if (!style) return [h('h2',{},who+' hasn’t scored yet'),h('p',{},'Give each choice 0 to 5 stars. The words and the voting style show here.')];
  const say = name => h('strong',{class:color(names,name)},name), stars = name => scores[names.indexOf(name)] ?? 0;
  const each = groups => and(groups.flatMap(group => group.names),name => [say(name),' '+stars(name)]);
  const line = (label, ...words) => [h('dt',{},label),h('dd',{},...words)], {best,between,least,equal} = ballotGroups(names,scores);
  return [h('h2',{},'What '+who+'’s ballot says'),h('dl',{},...[
    best && line('Likes best',each([best])),
    between.length && line('In between',each(between)),
    least && line('Likes least',each([least])),
    equal.length && line('Supports equally',equal.flatMap((group,i) => [i ? h('br') : '',...and(group.names,say),', '+group.score+' each'])),
    ...votes.map(({label,pair}) => {
      const [first,second] = [...pair].sort((a,b) => stars(b)-stars(a));
      return line(label,stars(first) === stars(second) ? ['Equal Support. ',say(first),' and ',say(second),' both have '+stars(first)+'.'] : [say(first),', with '+stars(first)+' to '+stars(second)+' against ',say(second),'.']);
    }),
    line('Voting style',h('strong',{},style.name),h('p',{},style.text+' ',h('span',{class:'about'},h('a',{href:gallery+style.page+'.html',target:'_blank',rel:'noopener noreferrer'},'About this style ↗'))))
  ].filter(Boolean).flat())];
}
