"use strict";
const A=require("../js/app.js");
let pass=0,fail=0;
const eq=(name,got,want)=>{const ok=JSON.stringify(got)===JSON.stringify(want);
 console.log((ok?"PASS ":"FAIL ")+name+(ok?"":` got=${JSON.stringify(got)} want=${JSON.stringify(want)}`));ok?pass++:fail++;};
const ok=(name,c)=>eq(name,!!c,true);
eq("12 species",A.SPECIES.length,12);
eq("6 facts",A.FACTS.length,6);
eq("10 quiz",A.QUIZ.length,10);
ok("unique species ids",new Set(A.SPECIES.map(s=>s.id)).size===12);
ok("all species bilingual",A.SPECIES.every(s=>s.en&&s.bn&&s.sci&&s.id_en&&s.id_bn));
ok("quiz answers in range",A.QUIZ.every(q=>q.a>=0&&q.a<q.opts.length&&q.opts.length===3));
eq("search bullfrog",A.filterSpecies(A.SPECIES,"bullfrog","","",[],false).map(s=>s.id),["bullfrog","banded-bullfrog"]);
eq("search bangla",A.filterSpecies(A.SPECIES,"কোলাব্যাঙ","","",[],false).map(s=>s.id),["bullfrog"]);
eq("filter stream",A.filterSpecies(A.SPECIES,"","stream","",[],false).length,3);
eq("filter CR",A.filterSpecies(A.SPECIES,"","","CR",[],false).map(s=>s.id),["khare"]);
eq("favs only",A.filterSpecies(A.SPECIES,"","","",["skipper"],true).map(s=>s.id),["skipper"]);
eq("identify bullfrog top",A.rankIdentify("pond","large","banded")[0],{id:"bullfrog",score:10});
eq("identify toad top",A.rankIdentify("garden","medium","warty")[0].score,10);
ok("identify sorted",(()=>{const r=A.rankIdentify("tree","medium","smooth");return r.every((x,i)=>i===0||r[i-1].score>=x.score);})());
eq("chorus peak",A.chorusScore(7,25,29,90),100);
eq("chorus dry winter low",A.chorusScore(1,0,18,50)<25,true);
ok("chorus monsoon > winter",A.chorusScore(6,10,29,85)>A.chorusScore(12,10,29,85));
for(const bad of [[13,0,29,80],[6,-1,29,80],[6,0,99,80],[6,0,29,101]]){
 let threw=false;try{A.chorusScore(...bad);}catch(e){threw=true;}ok("chorus rejects "+bad,threw);}
eq("valid date",A.validDateStr("2026-06-15","2026-12-14"),true);
eq("future date rejected",A.validDateStr("2026-12-15","2026-12-14"),false);
eq("impossible date rejected",A.validDateStr("2026-02-30","2026-12-14"),false);
eq("bad format rejected",A.validDateStr("15/06/2026","2026-12-14"),false);
eq("sighting ok",A.validateSighting({species:"skipper",date:"2026-06-15",place:"Sylhet",note:""},  "2026-12-14"),null);
eq("sighting bad species",A.validateSighting({species:"dragon",date:"2026-06-15",place:"x"},"2026-12-14"),"species");
eq("sighting empty place",A.validateSighting({species:"skipper",date:"2026-06-15",place:"  "},"2026-12-14"),"place");
eq("import ok",A.parseImport('[{"species":"skipper","date":"2026-06-15","place":" Sylhet "}]',"2026-12-14"),
 [{species:"skipper",date:"2026-06-15",place:"Sylhet",note:""}]);
for(const bad of ["not json",'{"a":1}','[{"species":"x","date":"2026-06-15","place":"y"}]']){
 let threw=false;try{A.parseImport(bad,"2026-12-14");}catch(e){threw=true;}ok("import rejects: "+bad.slice(0,20),threw);}
eq("grade perfect",A.gradeQuiz(A.QUIZ.map(q=>q.a)),10);
eq("grade zero",A.gradeQuiz(A.QUIZ.map(q=>(q.a+1)%3)),0);
eq("bn digits",A.bnDigits(632),"৬৩২");
console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
