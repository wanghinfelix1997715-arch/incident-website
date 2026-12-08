import test from 'node:test';
import assert from 'node:assert/strict';
import {handleGenerate} from '../lib/generate.ts';
import {handleNote,targets} from '../lib/note-generator.ts';
import {draftIncident} from '../lib/incident.ts';
import {headings} from '../lib/drafts.ts';

const cases=[
 {pathway:'fall',input:{resident:'Synthetic Resident',date:'02/01/26',time:'08:00',place:'Bedroom',found:'Care staff reported finding the resident on the floor at 08:00.',actions:'I assisted the resident back to bed at 08:10.',gp:'Pending'},
  key:'details',writer:'The notes state that care staff found the resident on the floor and the author assisted them back to bed.',
  expected:'Care staff reported finding the resident on the bedroom floor at 08:00. I assisted the resident back to bed at 08:10.'},
 {pathway:'wound',input:{resident:'Synthetic Resident',date:'02/01/26',wound_0_site:'Left forearm',wound_0_type:'Skin tear',wound_0_appearance:'A skin tear was observed on the left forearm at 09:00. At 09:25, no further bleeding was observed.'},
  key:'details',writer:'The information provided states the skin tear later stopped bleeding.',
  expected:'A skin tear was observed on the left forearm at 09:00. No further bleeding was observed at 09:25.'},
 {pathway:'infection',input:{resident:'Synthetic Resident',date:'02/01/26',infectionType:'Respiratory',infectionStatus:'Suspected',medication:'The GP charted Medicine X 250 mg. The first dose is planned for this evening.',gp:'Pending'},
  key:'actions',writer:'The plan records that the nurse administered Medicine X 250 mg.',
  expected:'The general practitioner prescribed Medicine X 250 mg. The first dose is planned for this evening.'},
];
const request=(route,body)=>new Request('https://care.test/api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
const provider=value=>Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(value)}]}]});
const config={key:'synthetic-only',model:'test-model'};
function checkVoice(instructions){
 assert.match(instructions,/documenting RN’s perspective/);
 assert.match(instructions,/Use first person only when the original input explicitly identifies the documenting RN as the actor/);
 assert.match(instructions,/If no actor is supplied, use neutral wording/);
 assert.match(instructions,/without turning the report into a personal observation/);
 assert.match(instructions,/GP contact remains pending/);
}
for(const c of cases)test(c.pathway+' draft with incomplete anchors reaches corrective review and retains source facts',async()=>{
 const canonical=draftIncident(c.pathway,c.input), documents={...canonical,[c.key]:c.writer};
 const calls=[];
 const response=await handleGenerate(request('generate',{pathway:c.pathway,incident:c.input}),config,true,async(_url,opts)=>{
  const call=JSON.parse(opts.body);calls.push(call);
  return provider(calls.length===1?{documents,warnings:[],references:c.pathway==='wound'?[{field:'details',source:'not an exact quote',draft:'unmatched anchor'}]:[]}:
   {approved:true,issues:[],warnings:[],corrections:[{field:c.key,text:c.expected}]});
 });
 const result=await response.json();
 assert.equal(response.status,200,JSON.stringify(result));assert.equal(calls.length,2);assert.ok(calls.every(c=>c.model==='test-model'));
 for(const call of calls){checkVoice(call.instructions);assert.ok(call.instructions.includes(targets.gp.instruction));assert.ok(call.instructions.includes(targets.nok.instruction));}
 assert.deepEqual(JSON.parse(calls[1].input).incident,c.input);
 assert.equal(result.mode,'ai');assert.equal(result.reviewStatus,'checked');
 assert.deepEqual(result.documents,{...canonical,[c.key]:c.expected});
 if(c.pathway==='fall')for(const h of headings)assert.ok(result.documents.ecase.includes(h+':'));
});

const note={source:'I called the pharmacy at 10:10. Draft GP email only, not sent. Care staff reported the resident ate breakfast.',context:'',sourceType:'Outgoing email',communicationStatus:'Draft — not sent',target:'ecase'};
test('note review corrects authorship and status rather than rejecting a draft without anchors',async()=>{
 const text='The notes state that the nurse called the pharmacy. GP notified.';
 const expected='I called the pharmacy at 10:10. GP email drafted but not sent. Care staff reported that the resident ate breakfast.';
 const calls=[];
 const r=await(await handleNote(request('notes',note),config,true,async(_url,opt)=>{
  calls.push(JSON.parse(opt.body));
  return provider(calls.length===1?{text,warnings:[],references:[]}:{approved:true,issues:[],corrections:[{field:'text',text:expected}]});
 })).json();
 assert.equal(calls.length,2);calls.forEach(c=>checkVoice(c.instructions));
 assert.equal(JSON.parse(calls[1].input).source,note.source);
 assert.equal(r.mode,'ai_draft');assert.equal(r.reviewStatus,'checked');assert.equal(r.document,expected);
});

test('unavailable review still returns the no-anchor draft; malformed body is a labelled fallback',async()=>{
 const text='I called the pharmacy at 10:10.';
 for(const candidate of [{text,warnings:[],references:[]},{text:' ',warnings:[],references:[]}]){
  let calls=0;
  const r=await(await handleNote(request('notes',note),config,true,async()=>{
   if(++calls===1)return provider(candidate);
   return Response.json({}, {status:504});
  })).json();
  assert.equal(r.reviewStatus,'unavailable');
  assert.equal(calls,candidate.text.trim()?2:1);
  assert.equal(r.document,candidate.text.trim()?text:note.source);
 }
});
