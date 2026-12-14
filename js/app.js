"use strict";
/* Frog BD — offline bilingual field guide. No network requests. */
const FACTS=[
 {n:"49",en:"amphibian species assessed in the IUCN Red List of Bangladesh (2015)",bn:"বাংলাদেশের IUCN লাল তালিকায় (২০১৫) মূল্যায়িত উভচর প্রজাতি",src:"IUCN Bangladesh 2015"},
 {n:"2 · 3 · 5",en:"Critically Endangered · Endangered · Vulnerable among those 49 (plus 6 Near Threatened, 6 Data Deficient, 27 Least Concern)",bn:"ওই ৪৯টির মধ্যে মহাবিপন্ন · বিপন্ন · সংকটাপন্ন (আরও ৬টি প্রায়-বিপন্ন, ৬টি তথ্য-অপর্যাপ্ত, ২৭টি কম উদ্বেগের)",src:"IUCN Bangladesh 2015, via Milonchari survey 2020"},
 {n:"19 → 42 → 62",en:"species in checklists: Khan 1982 → Khan 2010 → Rahman 2021. Counts grow as surveys and taxonomy improve — they are not all the same list.",bn:"তালিকায় প্রজাতি: খান ১৯৮২ → খান ২০১০ → রহমান ২০২১। জরিপ ও শ্রেণিবিন্যাস উন্নত হওয়ায় সংখ্যা বাড়ে — সব তালিকা এক নয়।",src:"Updated checklist synthesis (EcoEvoRxiv preprint)"},
 {n:"96",en:"native amphibians in a recent updated checklist synthesis (94 frogs/toads + 2 caecilians, no salamanders). A preprint figure — shown separately, never merged with the 49.",bn:"সাম্প্রতিক হালনাগাদ তালিকা-সংশ্লেষণে দেশীয় উভচর (৯৪ ব্যাঙ/কুনোব্যাঙ + ২ সিসিলিয়ান, সালাম্যান্ডার নেই)। এটি প্রিপ্রিন্টের সংখ্যা — ৪৯-এর সঙ্গে মেশানো হয়নি।",src:"EcoEvoRxiv updated checklist (preprint)"},
 {n:"17 cm",en:"body length the bullfrog (kolabab) can reach — the largest frog of Bangladesh; legs up to 22 cm",bn:"কোলাব্যাঙের দেহের দৈর্ঘ্য — বাংলাদেশের সবচেয়ে বড় ব্যাঙ; পা ২২ সেমি পর্যন্ত",src:"Banglapedia, Bullfrog"},
 {n:"3,500–12,500",en:"eggs per female bullfrog (fecundity range)",bn:"প্রতি স্ত্রী কোলাব্যাঙের ডিমের সংখ্যা (প্রজননক্ষমতার পরিসর)",src:"Banglapedia, Bullfrog"},
];
const SPECIES=[
 {id:"bullfrog",en:"Indian Bullfrog",bn:"কোলাব্যাঙ",sci:"Hoplobatrachus tigerinus",fam:"Dicroglossidae",habitat:"pond",size:"large",status:"LC",
  id_en:"Largest frog in Bangladesh; olive-brown with dark blotches, pale mid-back stripe, barred lips; males turn bright yellow in breeding season; deep repeated croak.",
  id_bn:"বাংলাদেশের সবচেয়ে বড় ব্যাঙ; জলপাই-বাদামি গায়ে গাঢ় ছোপ, পিঠে হালকা ডোরা, ঠোঁটে ডোরা; প্রজনন মৌসুমে পুরুষ উজ্জ্বল হলুদ হয়; গভীর বারবার ডাক।"},
 {id:"common-toad",en:"Asian Common Toad",bn:"কুনোব্যাঙ",sci:"Duttaphrynus melanostictus",fam:"Bufonidae",habitat:"garden",size:"medium",status:"LC",
  id_en:"Dry warty skin, prominent glands behind the eyes, dark-tipped warts; the familiar night visitor around houses and lights.",
  id_bn:"শুষ্ক আঁচিলযুক্ত ত্বক, চোখের পেছনে স্পষ্ট গ্রন্থি, আঁচিলের মাথা গাঢ়; বাড়ি ও আলোর আশপাশের পরিচিত রাতের অতিথি।"},
 {id:"marbled-toad",en:"Marbled Toad",bn:"মার্বেল কুনোব্যাঙ",sci:"Duttaphrynus stomaticus",fam:"Bufonidae",habitat:"garden",size:"medium",status:"LC",
  id_en:"Paler, marbled pattern and less prominent head ridges than the common toad; recorded in the Bandarban Milonchari survey.",
  id_bn:"সাধারণ কুনোব্যাঙের চেয়ে ফ্যাকাশে মার্বেল নকশা ও মাথার খাঁজ কম স্পষ্ট; বান্দরবানের মিলনছড়ি জরিপে নথিভুক্ত।"},
 {id:"skipper",en:"Skipper Frog",bn:"লাফানো ব্যাঙ",sci:"Euphlyctis cyanophlyctis",fam:"Dicroglossidae",habitat:"pond",size:"medium",status:"LC",
  id_en:"Sits at the water's edge and skips across the surface when startled; pointed snout, strong hind legs.",
  id_bn:"পানির ধারে বসে থাকে, ভয় পেলে পানির উপর দিয়ে লাফিয়ে যায়; সূচালো মুখ, শক্তিশালী পেছনের পা।"},
 {id:"cricket",en:"Cricket Frog",bn:"ঝিঁঝি ব্যাঙ",sci:"Minervarya / Fejervarya spp.",fam:"Dicroglossidae",habitat:"paddy",size:"small",status:"LC",
  id_en:"Small paddy-field frogs with a cricket-like call. Species in this group are cryptic — even researchers need genetics to separate some, so this guide keeps them as a group.",
  id_bn:"ধানক্ষেতের ছোট ব্যাঙ, ঝিঁঝির মতো ডাক। এই দলের প্রজাতি আলাদা করা কঠিন — গবেষকদেরও জিন পরীক্ষা লাগে, তাই এখানে দল হিসেবেই রাখা হয়েছে।"},
 {id:"banded-bullfrog",en:"Banded Bullfrog",bn:"ডোরাকাটা ব্যাঙ",sci:"Kaloula pulchra",fam:"Microhylidae",habitat:"garden",size:"medium",status:"LC",
  id_en:"Round body, smooth skin, two broad coppery bands from eyes down the back; inflates itself when threatened.",
  id_bn:"গোলগাল দেহ, মসৃণ ত্বক, চোখ থেকে পিঠ পর্যন্ত দুটি চওড়া তামাটে ডোরা; বিপদে নিজেকে ফুলিয়ে তোলে।"},
 {id:"ornate",en:"Ornate Narrow-mouth Frog",bn:"সরু-মুখ ব্যাঙ",sci:"Microhyla ornata",fam:"Microhylidae",habitat:"paddy",size:"small",status:"LC",
  id_en:"Tiny pointed-snout frog of wet grass and paddy edges; dark arrow-like mark on the back.",
  id_bn:"ভেজা ঘাস ও ধানক্ষেতের ধারের ক্ষুদে সূচালো-মুখ ব্যাঙ; পিঠে গাঢ় তীরের মতো দাগ।"},
 {id:"treefrog",en:"Common Tree Frog",bn:"গেছো ব্যাঙ",sci:"Polypedates leucomystax",fam:"Rhacophoridae",habitat:"tree",size:"medium",status:"LC",
  id_en:"Climbs walls and trees with toe discs; lays foam nests above water so tadpoles drop in when they hatch.",
  id_bn:"পায়ের আঙুলের চাকতি দিয়ে দেয়াল ও গাছে ওঠে; পানির উপরে ফেনার বাসায় ডিম পাড়ে, বাচ্চা ফুটে পানিতে পড়ে।"},
 {id:"twin-spotted",en:"Twin-spotted Tree Frog",bn:"জোড়া-ছোপ গেছো ব্যাঙ",sci:"Rhacophorus bipunctatus",fam:"Rhacophoridae",habitat:"tree",size:"medium",status:"LC",
  id_en:"Forest tree frog of the northeast and southeast hills; recorded at Milonchari, Bandarban.",
  id_bn:"উত্তর-পূর্ব ও দক্ষিণ-পূর্ব পাহাড়ের বনের গেছো ব্যাঙ; বান্দরবানের মিলনছড়িতে নথিভুক্ত।"},
 {id:"pond-frog",en:"Long-legged Frog",bn:"লম্বা-পা ব্যাঙ",sci:"Hylarana leptoglossa",fam:"Ranidae",habitat:"stream",size:"medium",status:"LC",
  id_en:"Slender frog of forest pools and slow streams; long hind legs, pale lip stripe.",
  id_bn:"বনের জলাশয় ও ধীর স্রোতের সরু ব্যাঙ; লম্বা পেছনের পা, ঠোঁটে হালকা ডোরা।"},
 {id:"khare",en:"Khare's Stream Frog",bn:"খারের ঝরনা ব্যাঙ",sci:"Pterorana khare",fam:"Ranidae",habitat:"stream",status:"CR",size:"medium",
  id_en:"Critically Endangered and restricted to particular forests — one of only two CR amphibians in the national list. Look, photograph, never collect.",
  id_bn:"মহাবিপন্ন এবং নির্দিষ্ট বনেই সীমাবদ্ধ — জাতীয় তালিকার মাত্র দুটি মহাবিপন্ন উভচরের একটি। দেখুন, ছবি তুলুন, কখনো ধরবেন না।"},
 {id:"cascade",en:"Cascade Frog",bn:"ঝরনার ব্যাঙ",sci:"Amolops marmoratus",fam:"Ranidae",habitat:"stream",status:"VU",size:"medium",
  id_en:"Vulnerable frog of particular hill streams; flattened body and large toe discs for gripping wet rock.",
  id_bn:"নির্দিষ্ট পাহাড়ি ঝরনার সংকটাপন্ন ব্যাঙ; চ্যাপ্টা দেহ ও বড় আঙুল-চাকতি ভেজা পাথর আঁকড়ে ধরতে সাহায্য করে।"},
];
const QUIZ=[
 {q_en:"How many amphibian species did the IUCN Red List of Bangladesh (2015) assess?",q_bn:"বাংলাদেশের IUCN লাল তালিকা (২০১৫) কয়টি উভচর প্রজাতি মূল্যায়ন করেছে?",opts:["19","49","96"],a:1,why_en:"49 assessed in 2015; 19 was Khan's 1982 list and 96 is a recent preprint synthesis.",why_bn:"২০১৫-তে ৪৯টি; ১৯ ছিল খানের ১৯৮২ তালিকা, ৯৬ সাম্প্রতিক প্রিপ্রিন্টের সংখ্যা।"},
 {q_en:"Which is the largest frog of Bangladesh?",q_bn:"বাংলাদেশের সবচেয়ে বড় ব্যাঙ কোনটি?",opts:["Common toad","Bullfrog (kolabab)","Ornate narrow-mouth frog"],a:1,why_en:"Banglapedia: bullfrog body up to 17 cm, legs to 22 cm.",why_bn:"বাংলাপিডিয়া: কোলাব্যাঙের দেহ ১৭ সেমি, পা ২২ সেমি পর্যন্ত।"},
 {q_en:"A male bullfrog in breeding season turns…",q_bn:"প্রজনন মৌসুমে পুরুষ কোলাব্যাঙ হয়…",opts:["Bright yellow","Bright blue","Striped red"],a:0,why_en:"Bellies and bodies are bright yellow during breeding season (Banglapedia).",why_bn:"প্রজনন মৌসুমে পেট ও দেহ উজ্জ্বল হলুদ হয় (বাংলাপিডিয়া)।"},
 {q_en:"How many of the 49 assessed amphibians were Least Concern?",q_bn:"মূল্যায়িত ৪৯টির মধ্যে কয়টি কম উদ্বেগের (Least Concern)?",opts:["6","27","40"],a:1,why_en:"27 LC, with 2 CR, 3 EN, 5 VU, 6 NT and 6 DD.",why_bn:"২৭টি LC; সঙ্গে ২ CR, ৩ EN, ৫ VU, ৬ NT, ৬ DD।"},
 {q_en:"The common tree frog lays its eggs…",q_bn:"গেছো ব্যাঙ ডিম পাড়ে…",opts:["In a foam nest above water","Buried in dry sand","Inside a tree hole only"],a:0,why_en:"Foam nests hang over water; hatchlings drop in.",why_bn:"ফেনার বাসা পানির উপরে ঝোলে; বাচ্চা ফুটে পানিতে পড়ে।"},
 {q_en:"Why does this guide list cricket frogs as a group?",q_bn:"ঝিঁঝি ব্যাঙকে এখানে দল হিসেবে রাখা হয়েছে কেন?",opts:["They are extinct","Species are cryptic and may need genetics to separate","They only live abroad"],a:1,why_en:"Milonchari survey: Fejervarya are cryptic and require genetic analyses.",why_bn:"মিলনছড়ি জরিপ: এই দলের প্রজাতি আলাদা করতে জিন বিশ্লেষণ লাগতে পারে।"},
 {q_en:"Khare's stream frog is nationally listed as…",q_bn:"খারের ঝরনা ব্যাঙ জাতীয়ভাবে…",opts:["Least Concern","Critically Endangered","Data Deficient"],a:1,why_en:"One of two CR amphibians, restricted to particular forests.",why_bn:"দুটি মহাবিপন্ন উভচরের একটি, নির্দিষ্ট বনে সীমাবদ্ধ।"},
 {q_en:"Bullfrog fecundity is about…",q_bn:"কোলাব্যাঙের ডিমের সংখ্যা প্রায়…",opts:["35–125","350–1,250","3,500–12,500"],a:2,why_en:"3,500–12,500 ova per female (Banglapedia).",why_bn:"প্রতি স্ত্রী ব্যাঙে ৩,৫০০–১২,৫০০ ডিম (বাংলাপিডিয়া)।"},
 {q_en:"Frog choruses in Bangladesh are loudest when?",q_bn:"বাংলাদেশে ব্যাঙের ডাক সবচেয়ে জোরালো কখন?",opts:["Dry winter noon","Monsoon nights after rain","Only at sunrise"],a:1,why_en:"Most species breed with the rains; bullfrogs breed in monsoon rain pools.",why_bn:"বেশিরভাগ প্রজাতি বর্ষায় প্রজনন করে; কোলাব্যাঙ বর্ষার বৃষ্টির জলাশয়ে ডিম পাড়ে।"},
 {q_en:"The 96-species figure in this app is…",q_bn:"এই অ্যাপের ৯৬ প্রজাতির সংখ্যাটি…",opts:["The 2015 Red List total","A recent preprint checklist synthesis, shown separately","A guess"],a:1,why_en:"94 anurans + 2 caecilians in the updated checklist preprint — not merged with 49.",why_bn:"হালনাগাদ তালিকার প্রিপ্রিন্টে ৯৪ ব্যাঙ + ২ সিসিলিয়ান — ৪৯-এর সঙ্গে মেশানো নয়।"},
];
const T={
 en:{sub:"Offline field guide to the frogs & toads of Bangladesh — ব্যাঙ",tabs:["Guide","Species","Identify","Chorus Night","Sightings","Quiz"],
  guide:"Why frogs matter",guideP:"Frogs eat insects in paddy fields and gardens, feed snakes, birds and fish, and — because their skin breathes — warn us early when water is polluted. Counts below are source-labelled; different lists are never merged.",
  timeline:"How the count grew",search:"Search name / বাংলা / scientific…",allHab:"All habitats",allStatus:"All statuses",fav:"★ Favourite",favsOnly:"Favourites only",
  identify:"Identify helper",identifyP:"Pick what you saw. This ranks the 12 profiled species — a shortlist, not a certain ID. Cryptic groups stay groups.",
  habitat:"Where was it?",size:"Size",skin:"Skin / look",rank:"Rank matches",score:"match",
  chorus:"Chorus-night planner",chorusP:"A simple heuristic, not a prediction: monsoon months, recent rain, warm humid air and a dark evening make choruses likelier. Score your night 0–100.",
  month:"Month",rain:"Rain in last 24 h",temp:"Evening temperature °C",hum:"Humidity %",calc:"Score my night",
  sight:"My sightings (private, this device only)",sp:"Species",date:"Date",place:"Place (general area)",note:"Note",add:"Add sighting",
  exp:"Export JSON",imp:"Import JSON",erase:"Erase all",total:"sightings",quiz:"Quiz",best:"Best score",check:"Check answers",again:"Try again",
  foot:"Sources: IUCN Bangladesh Red List 2015 · Banglapedia (Bullfrog) · Milonchari rapid assessment, IRCF 2020 · updated amphibian checklist synthesis (EcoEvoRxiv preprint). No prices, no exact locations of rare species, no network requests. Run #632, MUSE Project Factory Ω."},
 bn:{sub:"বাংলাদেশের ব্যাঙ ও কুনোব্যাঙের অফলাইন ফিল্ড গাইড",tabs:["গাইড","প্রজাতি","শনাক্ত","ডাকের রাত","দেখা","কুইজ"],
  guide:"ব্যাঙ কেন গুরুত্বপূর্ণ",guideP:"ব্যাঙ ধানক্ষেত ও বাগানের পোকা খায়, সাপ-পাখি-মাছের খাদ্য হয়, আর ত্বক দিয়ে শ্বাস নেয় বলে পানি দূষিত হলে আগেভাগে সতর্ক করে। নিচের সংখ্যাগুলো উৎসসহ দেওয়া; ভিন্ন তালিকা মেশানো হয়নি।",
  timeline:"সংখ্যা কীভাবে বেড়েছে",search:"নাম / English / বৈজ্ঞানিক নাম খুঁজুন…",allHab:"সব আবাস",allStatus:"সব অবস্থা",fav:"★ প্রিয়",favsOnly:"শুধু প্রিয়",
  identify:"শনাক্তকরণ সহায়ক",identifyP:"যা দেখেছেন বেছে নিন। এখানে ১২টি প্রজাতির ক্রম সাজানো হয় — এটি সংক্ষিপ্ত তালিকা, নিশ্চিত শনাক্ত নয়। কঠিন দল দল হিসেবেই থাকে।",
  habitat:"কোথায় ছিল?",size:"আকার",skin:"ত্বক / চেহারা",rank:"মিল সাজান",score:"মিল",
  chorus:"ডাকের রাতের পরিকল্পনা",chorusP:"সহজ হিসাব, ভবিষ্যদ্বাণী নয়: বর্ষার মাস, সাম্প্রতিক বৃষ্টি, গরম আর্দ্র বাতাস ও অন্ধকার সন্ধ্যায় ডাকের সম্ভাবনা বাড়ে। আপনার রাতকে ০–১০০ নম্বর দিন।",
  month:"মাস",rain:"গত ২৪ ঘণ্টায় বৃষ্টি",temp:"সন্ধ্যার তাপমাত্রা °C",hum:"আর্দ্রতা %",calc:"আমার রাতের নম্বর",
  sight:"আমার দেখা (ব্যক্তিগত, শুধু এই ডিভাইসে)",sp:"প্রজাতি",date:"তারিখ",place:"জায়গা (সাধারণ এলাকা)",note:"নোট",add:"দেখা যোগ করুন",
  exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",total:"টি দেখা",quiz:"কুইজ",best:"সেরা নম্বর",check:"উত্তর দেখুন",again:"আবার চেষ্টা",
  foot:"উৎস: IUCN বাংলাদেশ লাল তালিকা ২০১৫ · বাংলাপিডিয়া (কোলাব্যাঙ) · মিলনছড়ি জরিপ, IRCF ২০২০ · হালনাগাদ উভচর তালিকা (EcoEvoRxiv প্রিপ্রিন্ট)। কোনো দাম নেই, বিরল প্রজাতির সঠিক অবস্থান নেই, নেটওয়ার্ক অনুরোধ নেই। রান #৬৩২, MUSE Project Factory Ω।"}
};
const HAB={pond:["Pond / wetland","পুকুর / জলাভূমি"],paddy:["Paddy / wet grass","ধানক্ষেত / ভেজা ঘাস"],garden:["Garden / house","বাগান / বাড়ি"],tree:["Tree / wall","গাছ / দেয়াল"],stream:["Hill stream","পাহাড়ি ঝরনা"]};
const SKIN={smooth:["Smooth","মসৃণ"],warty:["Warty / dry","আঁচিলযুক্ত / শুষ্ক"],banded:["Banded / striped","ডোরাকাটা"]};
const SKIN_OF={bullfrog:"banded","common-toad":"warty","marbled-toad":"warty",skipper:"smooth",cricket:"smooth","banded-bullfrog":"banded",ornate:"smooth",treefrog:"smooth","twin-spotted":"smooth","pond-frog":"smooth",khare:"smooth",cascade:"smooth"};
function bnDigits(s){return String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function filterSpecies(list,q,hab,status,favs,favsOnly){
 q=(q||"").trim().toLowerCase();
 return list.filter(s=>(!hab||s.habitat===hab)&&(!status||s.status===status)&&(!favsOnly||favs.includes(s.id))&&
  (!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));
}
function rankIdentify(hab,size,skin){
 return SPECIES.map(s=>{let sc=0;if(s.habitat===hab)sc+=4;if(s.size===size)sc+=3;if(SKIN_OF[s.id]===skin)sc+=3;return{id:s.id,score:sc};})
  .sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
}
function chorusScore(month,rainMm,tempC,hum){
 if(!(month>=1&&month<=12))throw new Error("month");
 if(!(rainMm>=0&&rainMm<=500))throw new Error("rain");
 if(!(tempC>=-5&&tempC<=50))throw new Error("temp");
 if(!(hum>=0&&hum<=100))throw new Error("humidity");
 let sc=0;
 sc+=[2,4,10,18,28,35,35,32,26,16,7,3][month-1];           // season, peak Jun–Jul
 sc+=Math.min(30,rainMm*1.2);                                // recent rain
 sc+=tempC>=24&&tempC<=33?20:tempC>=20?12:tempC>=15?5:0;    // warmth
 sc+=hum>=80?15:hum>=65?10:hum>=50?5:0;                     // humidity
 return Math.round(Math.min(100,sc));
}
function validDateStr(v,today){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(v||""))return false;
 const[y,m,d]=v.split("-").map(Number);
 const dt=new Date(Date.UTC(y,m-1,d));
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)return false;
 return v<=today;
}
function validateSighting(o,today){
 if(!o||typeof o!=="object")return "object";
 if(!SPECIES.some(s=>s.id===o.species))return "species";
 if(!validDateStr(o.date,today))return "date";
 if(typeof o.place!=="string"||!o.place.trim()||o.place.length>120)return "place";
 if(o.note!=null&&(typeof o.note!=="string"||o.note.length>300))return "note";
 return null;
}
function parseImport(text,today){
 let data;try{data=JSON.parse(text);}catch(e){throw new Error("json");}
 if(!Array.isArray(data)||data.length>1000)throw new Error("array");
 for(const o of data){const e=validateSighting(o,today);if(e)throw new Error(e);}
 return data.map(o=>({species:o.species,date:o.date,place:o.place.trim(),note:(o.note||"").trim()}));
}
function gradeQuiz(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;}
if(typeof module!=="undefined"&&module.exports){
 module.exports={FACTS,SPECIES,QUIZ,filterSpecies,rankIdentify,chorusScore,validDateStr,validateSighting,parseImport,gradeQuiz,bnDigits};
}
if(typeof document!=="undefined"){
 let lang=localStorage.getItem("frog-lang")||"en";
 let favs=JSON.parse(localStorage.getItem("frog-favs")||"[]");
 let sightings=JSON.parse(localStorage.getItem("frog-sightings")||"[]");
 const $=id=>document.getElementById(id);
 const t=()=>T[lang], num=v=>lang==="bn"?bnDigits(v):String(v);
 const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
 function render(){
  $("subtitle").textContent=t().sub;$("foot").textContent=t().foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=t().tabs.map((x,i)=>`<button role="tab" data-tab="${i}" aria-selected="${i===0}">${x}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
   document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected","false"));
   b.setAttribute("aria-selected","true");
   ["guide","species","identify","chorus","sightings","quiz"].forEach((k,i)=>$("tab-"+k).hidden=i!==+b.dataset.tab);
  });
  renderGuide();renderSpecies();renderIdentify();renderChorus();renderSightings();renderQuiz();
 }
 function renderGuide(){
  $("tab-guide").innerHTML=`<h2>${t().guide}</h2><p>${t().guideP}</p><div class="grid">`+
   FACTS.map(f=>`<div class="card"><div class="big">${num(f.n)}</div><p>${lang==="bn"?f.bn:f.en}</p><p class="muted">${f.src}</p></div>`).join("")+
   `</div><h3>${t().timeline}</h3><div class="card"><p>1982 · ${num(19)} → 2010 · ${num(42)} → 2015 · ${num(49)} → 2021 · ${num(62)} → ${lang==="bn"?"প্রিপ্রিন্ট":"preprint"} · ${num(96)}</p>
   <div class="bar"><i style="width:${19/96*100}%"></i></div><p class="muted">${lang==="bn"?"বারটি ৯৬-এর তুলনায় ১৯৮২-র ১৯টি দেখায়। প্রতিটি সংখ্যা আলাদা তালিকার।":"Bar shows 1982's 19 against 96. Each number is a different list."}</p></div>`;
 }
 function speciesCards(list){
  if(!list.length)return `<p class="muted">${lang==="bn"?"কোনো প্রজাতি মেলেনি।":"No species match."}</p>`;
  return `<div class="grid">`+list.map(s=>`<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3>
   <p class="muted"><i>${s.sci}</i> · ${s.fam}</p>
   <span class="tag ${s.status==="CR"?"danger":s.status==="VU"?"warn":""}">${s.status}</span>
   <span class="tag">${HAB[s.habitat][lang==="bn"?1:0]}</span><span class="tag">${s.size}</span>
   <p>${lang==="bn"?s.id_bn:s.id_en}</p>
   <button class="ghost" data-fav="${s.id}">${favs.includes(s.id)?"★":"☆"} ${t().fav}</button></div>`).join("")+`</div>`;
 }
 function renderSpecies(){
  $("tab-species").innerHTML=`<h2>${t().tabs[1]} (${num(SPECIES.length)})</h2>
   <input id="q" type="search" placeholder="${t().search}" aria-label="search">
   <div class="grid"><div><label>${t().habitat}</label><select id="habF"><option value="">${t().allHab}</option>${Object.keys(HAB).map(k=>`<option value="${k}">${HAB[k][lang==="bn"?1:0]}</option>`).join("")}</select></div>
   <div><label>${t().allStatus}</label><select id="stF"><option value="">${t().allStatus}</option><option>LC</option><option>VU</option><option>CR</option></select></div>
   <div><label><input type="checkbox" id="favF" style="width:auto"> ${t().favsOnly}</label></div></div><div id="spList"></div>`;
  const upd=()=>{const list=filterSpecies(SPECIES,$("q").value,$("habF").value,$("stF").value,favs,$("favF").checked);
   $("spList").innerHTML=speciesCards(list);
   document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    favs=favs.includes(b.dataset.fav)?favs.filter(x=>x!==b.dataset.fav):[...favs,b.dataset.fav];
    localStorage.setItem("frog-favs",JSON.stringify(favs));upd();});};
  ["q","habF","stF","favF"].forEach(id=>$(id).addEventListener("input",upd));upd();
 }
 function renderIdentify(){
  $("tab-identify").innerHTML=`<h2>${t().identify}</h2><p>${t().identifyP}</p>
   <label>${t().habitat}</label><select id="iHab">${Object.keys(HAB).map(k=>`<option value="${k}">${HAB[k][lang==="bn"?1:0]}</option>`).join("")}</select>
   <label>${t().size}</label><select id="iSize"><option value="small">small</option><option value="medium">medium</option><option value="large">large</option></select>
   <label>${t().skin}</label><select id="iSkin">${Object.keys(SKIN).map(k=>`<option value="${k}">${SKIN[k][lang==="bn"?1:0]}</option>`).join("")}</select>
   <button class="act" id="iBtn">${t().rank}</button><div id="iOut"></div>`;
  $("iBtn").onclick=()=>{
   const top=rankIdentify($("iHab").value,$("iSize").value,$("iSkin").value).slice(0,4);
   $("iOut").innerHTML=top.map(r=>{const s=SPECIES.find(x=>x.id===r.id);
    return `<div class="card"><h3>${lang==="bn"?s.bn:s.en} — ${num(r.score)}/${num(10)} ${t().score}</h3><p>${lang==="bn"?s.id_bn:s.id_en}</p></div>`;}).join("");
  };
 }
 function renderChorus(){
  const months=lang==="bn"?["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"]
   :["January","February","March","April","May","June","July","August","September","October","November","December"];
  $("tab-chorus").innerHTML=`<h2>${t().chorus}</h2><p>${t().chorusP}</p>
   <label>${t().month}</label><select id="cMonth">${months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}</select>
   <label>${t().rain} (mm)</label><input id="cRain" type="number" min="0" max="500" value="10">
   <label>${t().temp}</label><input id="cTemp" type="number" min="-5" max="50" value="29">
   <label>${t().hum}</label><input id="cHum" type="number" min="0" max="100" value="85">
   <button class="act" id="cBtn">${t().calc}</button><div id="cOut"></div>`;
  $("cBtn").onclick=()=>{
   try{const sc=chorusScore(+$("cMonth").value,+$("cRain").value,+$("cTemp").value,+$("cHum").value);
    const band=sc>=70?(lang==="bn"?"জোরালো ডাকের ভালো সুযোগ":"Great chance of a loud chorus"):sc>=45?(lang==="bn"?"মাঝারি সুযোগ":"Fair chance"):(lang==="bn"?"কম সুযোগ — বর্ষার রাতের অপেক্ষা করুন":"Low chance — wait for a monsoon night");
    $("cOut").innerHTML=`<div class="card"><div class="big">${num(sc)}/100</div><div class="bar"><i style="width:${sc}%"></i></div><p>${band}</p></div>`;
   }catch(e){$("cOut").innerHTML=`<p class="err">${lang==="bn"?"মানগুলো পরীক্ষা করুন।":"Please check the values."} (${esc(e.message)})</p>`;}
  };
 }
 function renderSightings(){
  $("tab-sightings").innerHTML=`<h2>${t().sight}</h2>
   <label>${t().sp}</label><select id="sSp">${SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")}</select>
   <label>${t().date}</label><input id="sDate" type="date" value="${todayStr()}">
   <label>${t().place}</label><input id="sPlace" maxlength="120">
   <label>${t().note}</label><textarea id="sNote" maxlength="300"></textarea>
   <button class="act" id="sAdd">${t().add}</button><p id="sMsg"></p>
   <p><b>${num(sightings.length)}</b> ${t().total}</p><div id="sList"></div>
   <button class="ghost" id="sExp">${t().exp}</button>
   <label>${t().imp}<input id="sImp" type="file" accept=".json,application/json"></label>
   <button class="ghost" id="sErase">${t().erase}</button>`;
  const list=()=>{$("sList").innerHTML=sightings.length?sightings.map((o,i)=>{const s=SPECIES.find(x=>x.id===o.species);
    return `<div class="card"><b>${lang==="bn"?s.bn:s.en}</b> · ${num(o.date)} · ${esc(o.place)}<p>${esc(o.note||"")}</p><button class="ghost" data-del="${i}">✕</button></div>`;}).join("")
    :`<p class="muted">${lang==="bn"?"এখনো কোনো দেখা নেই।":"No sightings yet."}</p>`;
   document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();renderSightings();});};
  const save=()=>localStorage.setItem("frog-sightings",JSON.stringify(sightings));
  list();
  $("sAdd").onclick=()=>{
   const o={species:$("sSp").value,date:$("sDate").value,place:$("sPlace").value.trim(),note:$("sNote").value.trim()};
   const e=validateSighting(o,todayStr());
   if(e){$("sMsg").innerHTML=`<span class="err">${lang==="bn"?"ভুল:":"Invalid:"} ${e}</span>`;return;}
   sightings.push(o);save();renderSightings();
  };
  $("sExp").onclick=()=>{
   const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));
   a.download="frog-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);
  };
  $("sImp").onchange=async ev=>{
   try{const text=await ev.target.files[0].text();sightings=parseImport(text,todayStr());save();renderSightings();}
   catch(e){$("sMsg").innerHTML=`<span class="err">Import: ${esc(e.message)}</span>`;}
  };
  $("sErase").onclick=()=>{
   const v=prompt(lang==="bn"?"সব মুছতে DELETE লিখুন":"Type DELETE to erase all");
   if(v==="DELETE"){sightings=[];save();renderSightings();}
  };
 }
 function renderQuiz(){
  const best=+localStorage.getItem("frog-quiz-best")||0;
  $("tab-quiz").innerHTML=`<h2>${t().quiz}</h2><p>${t().best}: <b>${num(best)}/${num(QUIZ.length)}</b></p>`+
   QUIZ.map((q,i)=>`<div class="card"><p><b>${num(i+1)}.</b> ${lang==="bn"?q.q_bn:q.q_en}</p>`+
    q.opts.map((o,j)=>`<label style="display:block;font-weight:400"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${o}</label>`).join("")+
    `<p class="muted" id="why${i}"></p></div>`).join("")+
   `<button class="act" id="qBtn">${t().check}</button><p id="qOut"></p>`;
  $("qBtn").onclick=()=>{
   const ans=QUIZ.map((_,i)=>{const r=document.querySelector(`input[name=q${i}]:checked`);return r?+r.value:-1;});
   const sc=gradeQuiz(ans);
   QUIZ.forEach((q,i)=>{$("why"+i).innerHTML=(ans[i]===q.a?"✓ ":"✗ ")+(lang==="bn"?q.why_bn:q.why_en);});
   if(sc>best)localStorage.setItem("frog-quiz-best",String(sc));
   $("qOut").innerHTML=`<b>${num(sc)}/${num(QUIZ.length)}</b>`;
  };
 }
 $("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("frog-lang",lang);render();};
 render();
}
