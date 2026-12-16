// Synthetic ballots and recorded draw orders from the linked Library cases.
// A group expands to separate, independently editable ballots.
const group = (n,...row) => Array.from({length:n},()=>[...row]);
const line = {
  names:['Ash','Beck','Cora'], bv:'qdtqf2', lot:['Ash','Beck','Cora'],
};
export const lessons = {
  fruit:{
    title:'Fruit · Count the checks', names:['Apple','Orange','Banana'],
    rows:[[0,1,1],[0,1,1],[0,1,0]], lot:['Orange','Banana','Apple'],
    source:'../../method_comparisons/majoritarian_vs_utilitarian/cases/bv2279_qywq7d_approval', bv:'qywq7d', race:3,
    question:'Does checking Apple cost Orange a vote?',
    lesson:'All three ballots approve Orange. Two also approve Banana. Add Apple to the first ballot and watch which total changes.',
    action:'Approve Apple on ballot 1', mark:[0,0]
  },
  club:{
    title:'Club · A close count', names:['Ann','Bob','Cal'],
    rows:[[1,1,0],[0,1,1],[1,1,0],[0,1,0],[1,0,1]], lot:['Bob','Ann','Cal'],
    source:'cases/approval_101_c3_b5', bv:'ff6mk3',
    question:'What happens if Ann catches Bob?',
    lesson:'Ann has three approvals and Bob has four. Approve Ann on ballot 4 as well. Look for the tie explanation in the result.',
    action:'Approve Ann on ballot 4', mark:[3,0]
  },
  pets:{
    title:'Pets · Ballots and marks', names:['Dog','Cat','Fish'],
    rows:[...group(9,1,1,0),...group(13,0,1,1)], lot:['Fish','Dog','Cat'],
    source:'../../method_comparisons/pet_poll_four_methods/cases/bv2132_ykjjhy_pet_approval', bv:'ykjjhy', race:3,
    question:'How can the percentages add up to 200%?',
    lesson:'Everyone checks two pets. Cat appears on all 22 ballots and gets 22 of the 44 marks. Add a ballot with no checks. Does Cat still have 100% approval?',
    action:'Add a blank ballot', append:[0,0,0]
  },
  broad:{
    ...line, title:'Panel · Broad approval',
    rows:[...group(3,1,1,0),...group(2,0,1,1),...group(4,1,0,1)],
    source:'../../01_STAR/05_Practice/cases/ex13_approve3', race:2,
    question:'Where would you draw the line?',
    lesson:'Imagine nine voters approving everyone they would give at least 3 stars. Ash gets seven checks. Next, see what changes when those same voters require 4 stars.',
    action:'Compare stricter approval', compare:'strict'
  },
  strict:{
    ...line, title:'Panel · Stricter approval',
    rows:[...group(3,1,1,0),...group(2,0,1,0),...group(4,0,0,1)],
    source:'../../01_STAR/05_Practice/cases/ex13_approve4', race:3,
    question:'Can the winner change without gaining a check?',
    lesson:'At 4 stars or more, Beck keeps five approvals. Ash loses four and Cora loses two. Predict the result if everyone approves only their favorite.',
    action:'Compare favorites only', compare:'favorites'
  },
  favorites:{
    ...line, title:'Panel · Favorites only', lot:['Beck','Cora','Ash'],
    rows:[...group(3,1,0,0),...group(2,0,1,0),...group(4,0,0,1)],
    source:'../../01_STAR/05_Practice/cases/ex13_bullet', race:4,
    question:'Can four approvals win out of nine?',
    lesson:'These voters checked only their favorite. Cora leads with four approvals. The highest total wins even when fewer than half the voters approve the winner.',
    action:'Revisit broad approval', compare:'broad'
  },
  empty:{
    title:'Meeting · Start empty', names:['Mon','Tue','Wed'], rows:[],
    question:'Which day works for everyone?',
    lesson:'Make three ballots. Approve two days on each and give just one day three checks. Can you keep the same number of checks and make a three-way tie?',
    action:'Add Monday and Tuesday', append:[1,1,0]
  }
};
