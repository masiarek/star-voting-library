// Standalone exercise. This module does not call the room or load its counter.
function requireValue(condition, message='The numbers do not describe a consistent Room result.') {
  if (!condition) throw new Error(message);
}
const whole = (n,max) => Number.isInteger(n) && n>=0 && n<=max;
const list = (values,n) => Array.isArray(values) && values.length===n;

function fromBallots({version,setup,ballots,batch}) {
  requireValue(version==='0.1' && setup?.source==='ROOM' && setup.method==='STAR' &&
    setup.seats===1 && ['blank-zero-1','explicit-1'].includes(setup.rules) && batch==='final',
    'Use a closed Room ballot file. Paper records need their own review.');
  const ids=Object.keys(setup.candidates).sort();
  const zeros=()=>ids.map(()=>0);
  requireValue(ids.length>=2 && ids.length<=5 && ids.every((id,i)=>id==='ABCDE'[i]));
  requireValue(Array.isArray(ballots) && ballots.length>0 && ballots.length<=50);
  const stars=zeros(), fives=zeros(), blanks=zeros(), marked=zeros(), over=ids.map(zeros);
  const seen=new Set();
  for (const row of ballots) {
    requireValue(row.status==='SUBMITTED' && Number.isInteger(row.row) && row.row>0 &&
      !seen.has(row.row) && !('race' in row) && Object.keys(row.marks).length===ids.length && ids.every(id=>Object.hasOwn(row.marks,id)));
    seen.add(row.row);
    const scores=ids.map((key,i)=>{
      const mark=row.marks[key];
      if (mark==='BLANK' && setup.rules==='blank-zero-1') {blanks[i]++;return 0;}
      requireValue(whole(mark,5),'Every Room choice needs one score from 0 to 5 or a permitted blank.');
      if (mark===0) marked[i]++;
      return mark;
    });
    requireValue(ids.some(id=>row.marks[id]!=='BLANK'),'An entirely blank Room ballot needs review.');
    scores.forEach((s,i)=>{
      stars[i]+=s;
      fives[i]+=Number(s===5);
      scores.forEach((v,j)=>{over[i][j]+=Number(s>v);});
    });
  }
  return {choices:ids.map(id=>setup.candidates[id]),count:ballots.length,stars,fives,blanks,
    zeros:marked,over,draw:setup.draw.map(id=>ids.indexOf(id)),closed:true};
}

export function recount(input) {
  const raw=input?.format==='STAR-BALLOTS';
  requireValue(raw || input?.format==='star-room-1',
    'Choose the Room’s totals or ballot JSON. A setup file has no count.');
  const t=raw?fromBallots(input):input;
  const {choices,count,stars,fives,over,draw}=t;
  requireValue(Array.isArray(choices)&&choices.length>=2&&choices.length<=5&&choices.every(x=>
    typeof x==='string'&&x.trim().length&&x.length<=64)&&new Set(choices).size===choices.length);
  const ids=choices.map((_,i)=>i), n=ids.length;
  requireValue(typeof t.closed==='boolean'&&whole(count,50)&&
    (raw||([5,10,20,50].includes(t.limit)&&count<=t.limit&&(count<t.limit||t.closed))));
  requireValue([stars,fives,over,draw].every(a=>list(a,n))&&ids.every(i=>draw.includes(i)&&list(over[i],n)));
  const hasBlanks=t.blanks!==undefined||t.zeros!==undefined;
  if (hasBlanks) requireValue(list(t.blanks,n)&&list(t.zeros,n));
  for (const i of ids) {
    requireValue(whole(stars[i],5*count)&&whole(fives[i],count)&&stars[i]>=fives[i]*5&&stars[i]<=count*4+fives[i]);
    if (hasBlanks) {
      requireValue(whole(t.blanks[i],count)&&whole(t.zeros[i],count));
      const other=count-t.blanks[i]-t.zeros[i]-fives[i], remainder=stars[i]-5*fives[i];
      requireValue(other>=0&&remainder>=other&&remainder<=4*other);
    }
    for (const j of ids) {
      const x=over[i][j],y=over[j][i];
      requireValue(whole(x,count)&&whole(y,count)&&x+y<=count&&(i!==j||x===0));
      requireValue(stars[i]-stars[j]<=5*x-y && x<=stars[i] && x<=count-fives[j]);
    }
  }
  if (!count) return {t,raw};
  // Rank candidates by an ordered list of criteria, comparing head-to-head
  // wins only inside the tied group at the second-highest score.
  const cutoff=[...stars].sort((a,b)=>b-a)[1];
  const tied=ids.filter(i=>stars[i]===cutoff);
  const needsTie=ids.filter(i=>stars[i]>=cutoff).length>2;
  const wins=ids.map(i=>tied.filter(j=>over[i][j]>over[j][i]).length);
  const fallback=(i,j)=>fives[j]-fives[i] || draw.indexOf(i)-draw.indexOf(j);
  const [a,b]=ids.sort((i,j)=>stars[j]-stars[i]||
    (needsTie && stars[i]===cutoff ? wins[j]-wins[i]||fallback(i,j) : i-j));
  const x=over[a][b], y=over[b][a];
  const winner=x!==y?(x>y?a:b):stars[a]!==stars[b]?(stars[a]>stars[b]?a:b):fallback(a,b)<0?a:b;
  const reason=x!==y?'runoff votes':stars[a]!==stars[b]?'total stars after a tied runoff':
    fives[a]!==fives[b]?'five-star ratings after a tie':'the room’s recorded draw after a tie';
  return {t,raw,winner,a,b,x,y,equal:count-x-y,reason,needsTie};
}

if (typeof document!=='undefined') {
  const answer=document.querySelector('#answer');
  const input=document.querySelector('#input');
  const line=(s,tag='p',parent=answer)=>{
    const node=document.createElement(tag);
    node.textContent=s;
    parent.append(node);
    return node;
  };
  function reject(e) {
    answer.replaceChildren();
    answer.className='bad';
    line(e instanceof TypeError||e instanceof SyntaxError?'The file is incomplete or unreadable. Select a Room JSON export.':e.message);
  }
  function display(file) {
    const {t,raw,winner,a,b,x,y,equal,reason,needsTie}=recount(file);
    answer.replaceChildren();
    answer.className='';
    const {choices:names,stars,over,count}=t;
    if (!count) {line('No ballots yet. There is no winner.');return;}
    line(names[winner]+(t.closed?' wins':' currently leads')+' on '+reason+'.','h3');
    const code=raw?file.setup.practice?.replace(/^room-/, ''):t.roomCode;
    if (typeof code==='string' && /^[A-HJ-NP-Z2-9]{8}$/.test(code)) line('Room code · '+code);
    line((raw?'Recounted from ballot rows':'Calculated from totals')+' · '+count+(count===1?' ballot':' ballots'));
    line(names.map((name,i)=>name+' '+stars[i]).join(' · ')+' stars');
    if(needsTie) line('A tie for a finalist place required the room’s tie rules.');
    line('Runoff · '+names[a]+' '+x+' · '+names[b]+' '+y+' · Equal '+equal);
    if (t.blanks) line('Blank / marked zero · '+names.map((name,i)=>name+' '+t.blanks[i]+' / '+t.zeros[i]).join(' · '));
    if (raw) {
      const rows=line('','details');
      line('Read the saved ballot marks','summary',rows);
      line('^ means blank. 0 means marked zero. Both count as zero stars. Each row shows the ballot’s vote between the finalists.','p',rows);
      const marks=line('','table',line('','div',rows));
      marks.parentNode.className='matrix';
      const labels=line('','tr',marks);
      for (const name of ['Row',...names,'Runoff'])line(name,'th',labels);
      const ids=Object.keys(file.setup.candidates).sort();
      for (const ballot of file.ballots) {
        const tr=line('','tr',marks);
        line(ballot.row,'th',tr);
        const scores=ids.map(id=>ballot.marks[id]);
        for (const score of scores)line(score==='BLANK'?'^':score,'td',tr);
        const left=scores[a]==='BLANK'?0:scores[a];
        const right=scores[b]==='BLANK'?0:scores[b];
        line(left===right?'Equal':names[left>right?a:b],'td',tr);
      }
    }
    const more=line('','details');
    line('Read the head-to-head table','summary',more);
    line('Each cell counts how many ballots rated the row higher than the column.', 'p',more);
    const table=line('','table',line('','div',more));
    table.parentNode.className='matrix';
    const head=line('','tr',table);
    for(const s of ['Choice',...names])line(s,'th',head);
    names.forEach((name,i)=>{
      const row=line('','tr',table);
      line(name,'th',row);
      over[i].forEach((v,j)=>line(i===j?'—':v,'td',row));
    });
    line('Five-star ratings · '+names.map((name,i)=>name+' '+t.fives[i]).join(' · '),'p',more);
    line('Draw order · '+t.draw.map(i=>names[i]).join(', '),'p',more);
  }
  input.onchange=async()=>{
    const file=input.files[0];
    if (!file) return;
    try {
      requireValue(file.size<128*1024,'Choose a small practice file under 128 KB.');
      display(JSON.parse(await file.text()));
    } catch(e) {reject(e);}
  };
  document.querySelector('#example').onclick=()=>{
    input.value='';
    display({format:'star-room-1',choices:['Vanilla','Chocolate','Mint'],count:5,limit:5,closed:true,
      stars:[15,18,6],fives:[3,2,0],over:[[0,3,3],[2,0,4],[2,0,0]],draw:[1,2,0]});
  };
}
