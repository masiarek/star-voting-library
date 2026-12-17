/*
Browser adaptation of Condorcet PHP's SchulzeWinning and SchulzeCore.
https://github.com/julien-boudry/Condorcet/tree/e86a1fd8e03215ab72541fdccac8966c3f74c162/src/Algo/Methods/Schulze

The MIT License (MIT)

Copyright (c) 2014-2020 Julien Boudry (France, born on 1988-10-22)

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/

// votes[i][j] counts strict preferences for i over j. An equal rank
// contributes to neither direction. Use winning votes, not victory margins.
export function schulze(votes) {
  const paths = votes.map((row,i)=>row.map((count,j)=>count > votes[j][i] ? count : 0));
  const field = votes.map((_,i)=>i);
  for (const via of field) {
    for (const a of field) {
      if (!paths[a][via]) continue;
      for (const b of field) {
        if (a === b) continue;
        const strength = Math.min(paths[a][via],paths[via][b]);
        paths[a][b] = Math.max(paths[a][b],strength);
      }
    }
  }
  const winners = field.filter(i=>field.every(j=>paths[i][j] >= paths[j][i]));
  return {paths,winners};
}

// Compare the complete sets. A shared winner in a tie is not a reversal.
export function compareSchulze(names,votes,robin) {
  const {paths,winners} = schulze(votes);
  const same = winners.length===robin.length && winners.every(i=>robin.includes(i));
  const different = !winners.some(i=>robin.includes(i));
  const outcome = ids=>ids.length===1 ? 'picks '+names[ids[0]] : 'ties '+ids.map(i=>names[i]).join(' and ');
  let summary;
  if (same) summary = winners.length===1 ? 'Schulze agrees · '+names[winners[0]] : 'Same tie · '+winners.map(i=>names[i]).join(', ');
  else {
    const heading = different ? 'Different winners' : 'Overlapping results';
    summary = heading+' · Ranked Robin '+outcome(robin)+'. Schulze '+outcome(winners)+'.';
  }
  const [a] = winners, [b] = robin;
  const detail = different && winners.length===1 && robin.length===1
    ? 'Strongest paths · '+names[a]+' → '+names[b]+' '+paths[a][b]+', '+names[b]+' → '+names[a]+' '+paths[b][a]+'.'
    : '';
  return {winners,paths,same,different,summary,detail};
}
