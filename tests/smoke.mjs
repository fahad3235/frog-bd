import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9900+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Frog BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#tab-guide .card .big").length===6`));
  check(`${width} 49 fact`,await ev(`document.body.textContent.includes("49")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 12 species`,await ev(`document.querySelectorAll("#spList .card").length===12`));
  await ev(`document.getElementById("q").value="bullfrog";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search bullfrog=2`,await ev(`document.querySelectorAll("#spList .card").length===2`));
  await ev(`document.querySelectorAll("#tabs button")[2].click()`);
  await ev(`document.getElementById("iHab").value="pond";document.getElementById("iSize").value="large";document.getElementById("iSkin").value="banded";document.getElementById("iBtn").click()`);
  check(`${width} identify bullfrog`,await ev(`document.getElementById("iOut").textContent.includes("Indian Bullfrog")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click()`);
  await ev(`document.getElementById("cMonth").value="7";document.getElementById("cBtn").click()`);
  check(`${width} chorus score`,await ev(`/\\d+\\/100/.test(document.getElementById("cOut").textContent)`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("sAdd").click()`);
  check(`${width} empty place rejected`,await ev(`document.getElementById("sMsg").textContent.length>0`));
  await ev(`document.getElementById("sPlace").value="Sylhet haor";document.getElementById("sAdd").click()`);
  check(`${width} sighting added`,await ev(`document.body.textContent.includes("Sylhet haor")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} 30 quiz options`,await ev(`document.querySelectorAll("#tab-quiz input[type=radio]").length===30`));
  await ev(`document.querySelector('input[name=q0][value="1"]').click();document.getElementById("qBtn").click()`);
  check(`${width} quiz score 1`,await ev(`document.getElementById("qOut").textContent.includes("1/10")`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("ব্যাঙ কেন গুরুত্বপূর্ণ")`));
  check(`${width} BN digits`,await ev(`document.body.textContent.includes("৪৯")`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network requests`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
