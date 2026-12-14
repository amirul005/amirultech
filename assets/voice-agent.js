/* AmirulTech AI Voice Agent - free, no API. Browser Web Speech only. */
(function(){
"use strict";
var WA="https://wa.me/8801313332061";
var LANGS=[["en-US","English"],["bn-BD","বাংলা"],["ur-PK","اردو"],["ar-SA","العربية"],["de-DE","Deutsch"],["fr-FR","Français"],["it-IT","Italiano"],["en-CA","English (Canada)"],["fr-CA","Français (Canada)"]];
var L={
"en":{greet:"Hello, welcome to AmirulTech. I am Amirul Islam's AI voice assistant. Ask me about services, portfolio, live samples, articles, reviews, or contact.",fallback:"I can help with services, portfolio, live samples, articles, reviews, free audit and contact. Please ask about one of those, or tap a button below.",portfolio:"Here is the portfolio. You can see AI automation and website projects. Say samples to open live demo websites.",services:"Amirul offers WordPress and WooCommerce websites, n8n automation, AI agents, AI chatbots, AI voice receptionist, lead generation, appointment booking, document AI, email automation, SEO audit and API integration. Here are all the services.",samples:"Here are live sample websites: restaurant, clinic, food truck, salon and cleaning. Tap any demo to open it.",articles:"Here are the articles. Topics include AI automation for real estate, appointment booking, AI chatbot for e-commerce, lead generation, WhatsApp AI sales agent and n8n. Tap any article to read it.",reviews:"Here are client reviews. You can also leave your own review here.",audit:"You can request a free audit here. Choose email or WhatsApp and send your website details.",contact:"You can contact Amirul on WhatsApp at plus eight eight zero, one three one three, three three two zero six one, or use the contact form here.",price:"Prices depend on your project. Please contact Amirul on WhatsApp for a free quote. No price is fixed without understanding your needs.",about:"Amirul Islam is a Web Developer and AI Automation Specialist. He builds WordPress websites and AI automation with n8n, AI agents and API integration.",process:"The process is simple: free audit, plan, build, test, launch and support. Here is the process.",faq:"Here are frequently asked questions. You can also ask me about services, samples or contact.",chatbot:"Amirul builds AI chatbots for websites, WhatsApp and Messenger that answer customers day and night and help turn visitors into buyers.",voice:"Amirul builds AI voice receptionists that answer calls, book appointments and never miss a customer.",lead:"Lead generation automation captures every lead, replies instantly and sends it to your CRM or sheet so no lead is lost.",booking:"Appointment booking automation fills your calendar automatically with reminders, so customers book even while you sleep.",wordpress:"Amirul builds fast WordPress and WooCommerce websites with Elementor, online shops, landing pages and speed optimization.",n8n:"With n8n automation, Amirul connects your apps, automates daily work, emails, leads, content and reports.",seo:"Amirul offers SEO audit and ranking reports, keyword research, on-page, technical and local SEO.",realestate:"For real estate, AI automation answers every buyer instantly and books property viewings automatically. There is a full article about it in the blog.",restaurant:"There is a live restaurant demo called The Golden Fork in the portfolio samples. Say samples to see it.",clinic:"There is a live clinic demo called CarePoint Clinic with doctor profiles and appointment booking. Say samples to see it.",whatsapp:"WhatsApp AI sales agent answers customers on WhatsApp while you sleep and helps close sales.",start:"To start, request a free audit or message Amirul on WhatsApp. He will reply with a plan for your project.",time:"Delivery time depends on the project size. Small websites and automations are faster. Contact Amirul for an exact timeline.",support:"After launch, Amirul provides support, maintenance and security help for websites and automations.",thanks:"You are welcome. Anything else about services, portfolio or samples?",bye:"Thank you for visiting AmirulTech. Message Amirul on WhatsApp anytime."},
"bn":{greet:"আসসালামু আলাইকুম, আমিরুলটেকে স্বাগতম। আমি আমিরুল ইসলামের এআই ভয়েস সহকারী। সার্ভিস, পোর্টফোলিও, লাইভ স্যাম্পল, আর্টিকেল, রিভিউ বা যোগাযোগ নিয়ে জিজ্ঞেস করুন।",fallback:"আমি সার্ভিস, পোর্টফোলিও, লাইভ স্যাম্পল, আর্টিকেল, রিভিউ, ফ্রি অডিট আর যোগাযোগ নিয়ে সাহায্য করতে পারি। এর একটা নিয়ে জিজ্ঞেস করুন, অথবা নিচের বাটনে চাপ দিন।",portfolio:"এই যে পোর্টফোলিও। এখানে এআই অটোমেশন আর ওয়েবসাইটের কাজ দেখতে পারবেন। লাইভ ডেমো দেখতে বলুন স্যাম্পল।",services:"আমিরুল ওয়ার্ডপ্রেস ও উকমার্স ওয়েবসাইট, এন এইট এন অটোমেশন, এআই এজেন্ট, এআই চ্যাটবট, এআই ভয়েস রিসেপশনিস্ট, লিড জেনারেশন, অ্যাপয়েন্টমেন্ট বুকিং, ডকুমেন্ট এআই, ইমেইল অটোমেশন, এসইও অডিট আর এপিআই ইন্টিগ্রেশন করেন। এই যে সব সার্ভিস।",samples:"এই যে লাইভ স্যাম্পল ওয়েবসাইট: রেস্টুরেন্ট, ক্লিনিক, ফুড ট্রাক, সেলুন আর ক্লিনিং। যেকোনো ডেমোতে চাপ দিলে খুলবে।",articles:"এই যে আর্টিকেলগুলো। বিষয়: রিয়েল এস্টেটে এআই অটোমেশন, অ্যাপয়েন্টমেন্ট বুকিং, ই-কমার্সে এআই চ্যাটবট, লিড জেনারেশন, হোয়াটসঅ্যাপ এআই সেলস এজেন্ট আর এন এইট এন। যেকোনোটায় চাপ দিয়ে পড়ুন।",reviews:"এই যে ক্লায়েন্ট রিভিউ। আপনিও এখানে নিজের রিভিউ দিতে পারবেন।",audit:"এখানে ফ্রি অডিটের জন্য আবেদন করতে পারবেন। ইমেইল বা হোয়াটসঅ্যাপ বেছে আপনার ওয়েবসাইটের তথ্য পাঠান।",contact:"আমিরুলের সাথে হোয়াটসঅ্যাপে যোগাযোগ করুন: প্লাস আট আট শূন্য, এক তিন এক তিন, তিন তিন দুই শূন্য ছয় এক। অথবা এখানে কন্টাক্ট ফর্ম ব্যবহার করুন।",price:"দাম আপনার প্রজেক্টের উপর নির্ভর করে। ফ্রি কোটের জন্য হোয়াটসঅ্যাপে আমিরুলকে মেসেজ করুন।",about:"আমিরুল ইসলাম একজন ওয়েব ডেভেলপার ও এআই অটোমেশন স্পেশালিস্ট। তিনি ওয়ার্ডপ্রেস ওয়েবসাইট আর এন এইট এন, এআই এজেন্ট ও এপিআই দিয়ে অটোমেশন বানান।",process:"কাজের ধাপ সহজ: ফ্রি অডিট, পরিকল্পনা, তৈরি, টেস্ট, লঞ্চ আর সাপোর্ট। এই যে প্রসেস।",faq:"এই যে সাধারণ প্রশ্নের উত্তর। সার্ভিস, স্যাম্পল বা যোগাযোগ নিয়েও জিজ্ঞেস করতে পারেন।",chatbot:"আমিরুল ওয়েবসাইট, হোয়াটসঅ্যাপ আর মেসেঞ্জারের জন্য এআই চ্যাটবট বানান, যা দিনরাত কাস্টমারকে উত্তর দেয়।",voice:"আমিরুল এআই ভয়েস রিসেপশনিস্ট বানান, যা কল ধরে, অ্যাপয়েন্টমেন্ট বুক করে, কোনো কাস্টমার মিস হয় না।",lead:"লিড জেনারেশন অটোমেশন প্রতিটি লিড ধরে, সঙ্গে সঙ্গে উত্তর দেয় আর সিআরএম বা শিটে পাঠায়।",booking:"অ্যাপয়েন্টমেন্ট বুকিং অটোমেশন রিমাইন্ডারসহ নিজে নিজে আপনার ক্যালেন্ডার ভরে দেয়।",wordpress:"আমিরুল এলিমেন্টর দিয়ে দ্রুত ওয়ার্ডপ্রেস ও উকমার্স ওয়েবসাইট, অনলাইন শপ, ল্যান্ডিং পেজ আর স্পিড অপটিমাইজেশন করেন।",n8n:"এন এইট এন অটোমেশন দিয়ে আমিরুল আপনার অ্যাপগুলো যুক্ত করে দৈনন্দিন কাজ, ইমেইল, লিড, কনটেন্ট আর রিপোর্ট অটোমেট করেন।",seo:"আমিরুল এসইও অডিট ও র‍্যাংকিং রিপোর্ট, কিওয়ার্ড রিসার্চ, অন-পেজ, টেকনিক্যাল আর লোকাল এসইও করেন।",realestate:"রিয়েল এস্টেটের জন্য এআই অটোমেশন প্রতিটি ক্রেতাকে সঙ্গে সঙ্গে উত্তর দেয় আর প্রপার্টি দেখার বুকিং নিজে করে। ব্লগে এ নিয়ে পুরো আর্টিকেল আছে।",restaurant:"পোর্টফোলিও স্যাম্পলে দ্য গোল্ডেন ফোর্ক নামে লাইভ রেস্টুরেন্ট ডেমো আছে। দেখতে বলুন স্যাম্পল।",clinic:"কেয়ারপয়েন্ট ক্লিনিক নামে লাইভ ক্লিনিক ডেমো আছে, ডাক্তারের প্রোফাইল আর অ্যাপয়েন্টমেন্ট বুকিংসহ। দেখতে বলুন স্যাম্পল।",whatsapp:"হোয়াটসঅ্যাপ এআই সেলস এজেন্ট আপনি ঘুমানোর সময়ও কাস্টমারকে উত্তর দিয়ে বিক্রিতে সাহায্য করে।",start:"শুরু করতে ফ্রি অডিটের আবেদন করুন অথবা হোয়াটসঅ্যাপে আমিরুলকে মেসেজ করুন।",time:"সময় প্রজেক্টের আকারের উপর নির্ভর করে। সঠিক সময় জানতে আমিরুলের সাথে যোগাযোগ করুন।",support:"লঞ্চের পর আমিরুল ওয়েবসাইট ও অটোমেশনের সাপোর্ট, মেইনটেন্যান্স আর সিকিউরিটি সাহায্য দেন।",thanks:"আপনাকে স্বাগতম। সার্ভিস, পোর্টফোলিও বা স্যাম্পল নিয়ে আর কিছু জানতে চান?",bye:"আমিরুলটেকে আসার জন্য ধন্যবাদ। যেকোনো সময় হোয়াটসঅ্যাপে মেসেজ করুন।"}
};
["ur","ar","de","fr","it"].forEach(function(k){L[k]=L.en;});
L.ur=Object.assign({},L.en,{greet:"السلام علیکم، امیرل ٹیک میں خوش آمدید۔ میں امیرل اسلام کا اے آئی وائس اسسٹنٹ ہوں۔ سروسز، پورٹ فولیو، لائیو سیمپل، آرٹیکل یا رابطے کے بارے میں پوچھیں۔"});
L.ar=Object.assign({},L.en,{greet:"مرحباً بكم في أميرل تك. أنا المساعد الصوتي بالذكاء الاصطناعي لأميرل إسلام. اسألني عن الخدمات أو الأعمال أو النماذج أو المقالات أو التواصل."});
L.de=Object.assign({},L.en,{greet:"Hallo, willkommen bei AmirulTech. Ich bin der KI-Sprachassistent von Amirul Islam. Fragen Sie mich zu Leistungen, Portfolio, Live-Beispielen, Artikeln oder Kontakt."});
L.fr=Object.assign({},L.en,{greet:"Bonjour, bienvenue chez AmirulTech. Je suis l'assistant vocal IA d'Amirul Islam. Demandez-moi les services, le portfolio, les exemples, les articles ou le contact."});
L.it=Object.assign({},L.en,{greet:"Ciao, benvenuto su AmirulTech. Sono l'assistente vocale IA di Amirul Islam. Chiedimi servizi, portfolio, esempi live, articoli o contatto."});
var KEYS=[
["portfolio",["portfolio","পোর্টফোলিও","پورٹ فولیو","الأعمال","arbeiten","réalisations","lavori","কাজ দেখ"]],
["services",["service","সার্ভিস","সেবা","خدمات","الخدمات","leistung","dienst","prestations","servizi","সার্ভিস দেখ"]],
["samples",["sample","demo","স্যাম্পল","ডেমো","نمونہ","النماذج","beispiel","exemple","esempio","লাইভ দেখ"]],
["articles",["article","blog","আর্টিকেল","ব্লগ","পোস্ট","آرٹیکل","المقالات","artikel","articles","articoli"]],
["reviews",["review","রিভিউ","جائزہ","التقييمات","bewertung","avis","recensioni"]],
["audit",["audit","অডিট","آڈٹ","تدقيق","prüfung"]],
["contact",["contact","যোগাযোগ","whatsapp","হোয়াটসঅ্যাপ","رابطہ","تواصل","kontakt","contatto","নম্বর","number","phone","কল কর"]],
["price",["price","cost","দাম","খরচ","قیمت","السعر","preis","kosten","prix","prezzo","কত টাকা"]],
["about",["about","কে আমিরুল","amirul islam","امیرل","أميرل","über","qui est","chi è"]],
["process",["process","প্রসেস","কীভাবে কাজ","طریقہ","العملية","ablauf","processus","processo"]],
["faq",["faq","question","প্রশ্ন","سوال","أسئلة","frage","domande"]],
["chatbot",["chatbot","চ্যাটবট","چیٹ بوٹ","روبوت محادثة"]],
["voice",["voice receptionist","ভয়েস রিসেপশনিস্ট","receptionist","রিসেপশনিস্ট"]],
["lead",["lead generation","লিড","لیڈ","العملاء المحتملين"]],
["booking",["booking","appointment","বুকিং","অ্যাপয়েন্টমেন্ট","اپائنٹمنٹ","الحجز","termin","rendez","appuntamento"]],
["wordpress",["wordpress","ওয়ার্ডপ্রেস","woocommerce","উকমার্স","elementor","website বান","ওয়েবসাইট বান","shop","দোকান"]],
["n8n",["n8n","automation","অটোমেশন","آٹومیشن","الأتمتة","automatisierung","automatisation","automazione"]],
["seo",["seo","এসইও","ranking","র‍্যাংকিং"]],
["realestate",["real estate","রিয়েল এস্টেট","property","প্রপার্টি","immobilien","immobilier","immobiliare"]],
["restaurant",["restaurant","রেস্টুরেন্ট","খাবার"]],
["clinic",["clinic","ক্লিনিক","doctor","ডাক্তার","dentist"]],
["whatsapp",["whatsapp agent","whatsapp ai","হোয়াটসঅ্যাপ এজেন্ট"]],
["start",["start","শুরু","hire","কাজ দিতে","شروع","ابدأ","anfangen","commencer","iniziare"]],
["time",["how long","কতদিন","সময় লাগ","کتنا وقت","كم يستغرق","wie lange","combien de temps","quanto tempo","delivery"]],
["support",["support","সাপোর্ট","maintenance","মেইনটেন্যান্স","دعم","الدعم"]],
["thanks",["thank","ধন্যবাদ","شکریہ","شكرا","danke","merci","grazie"]],
["bye",["bye","বিদায়","الوداع","tschüss","au revoir","arrivederci"]]
];
var NAV={portfolio:"portfolio",services:"services",samples:"portfolio",articles:"blog",reviews:"reviews",audit:"free-audit",contact:"contact",about:"about",process:"process",faq:"faq",chatbot:"services",voice:"services",lead:"services",booking:"services",wordpress:"services",n8n:"services",seo:"services",realestate:"blog",restaurant:"portfolio",clinic:"portfolio",whatsapp:"services",start:"free-audit",price:"contact"};
var cur="en-US",recog=null,listening=false,speaker=true;
function pack(){var k=cur.slice(0,2);return L[k]||L.en;}
function el(id){return document.getElementById(id);}
var css="#atva{position:fixed;left:18px;bottom:18px;z-index:9999;font-family:system-ui,sans-serif}"+
"#atva-panel{display:none;width:min(350px,calc(100vw - 36px));background:#0b1f14;color:#fff;border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,.45);overflow:hidden;margin-bottom:12px}"+
"#atva-panel.small{width:min(300px,calc(100vw - 36px))}#atva-head{padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px}"+
"#atva-log{max-height:190px;overflow:auto;padding:0 16px;font-size:14px;line-height:1.45}#atva-log p{margin:6px 0}#atva-log .me{color:#9be7b1}"+
"#atva-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 16px}#atva-chips button{background:#14532d;color:#fff;border:0;border-radius:999px;padding:7px 11px;cursor:pointer;font-size:13px}"+
"#atva-row{display:flex;gap:8px;padding:0 16px 14px}#atva-row select,#atva-row input{flex:1;min-width:0;border-radius:10px;border:1px solid #2f6b45;background:#102a1a;color:#fff;padding:9px}"+
"#atva-open{display:flex;align-items:center;gap:8px;background:#1A7A28;color:#fff;border:0;border-radius:999px;padding:14px 20px;font-weight:700;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.35);font-size:15px}"+
"#atva-mic{background:#22c55e;color:#fff;border:0;border-radius:999px;width:44px;height:44px;cursor:pointer;font-size:18px}#atva-close{background:none;border:0;color:#fff;font-size:24px;cursor:pointer;line-height:1}"+
"@media(max-width:640px){#atva{left:12px;bottom:12px}#atva-log{max-height:130px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var wrap=document.createElement("div");wrap.id="atva";
wrap.innerHTML='<div id="atva-panel"><div id="atva-head"><div><div style="font-weight:800">🎙️ AmirulTech AI Agent</div><div id="atva-status" style="font-size:13px;color:#cfe8d6">Tap mic and speak</div></div><button id="atva-close" aria-label="Close">×</button></div>'+
'<div id="atva-log"></div><div id="atva-chips"></div>'+
'<div id="atva-row"><select id="atva-lang" aria-label="Language"></select><button id="atva-mic" aria-label="Speak">🎤</button></div>'+
'<div id="atva-row2" style="display:flex;gap:8px;padding:0 16px 14px"><input id="atva-input" placeholder="Type here…" style="flex:1;min-width:0;border-radius:10px;border:1px solid #2f6b45;background:#102a1a;color:#fff;padding:9px"><a href="'+WA+'" target="_blank" rel="noopener" style="color:#4ade80;font-size:13px;align-self:center">WhatsApp</a></div></div>'+
'<button id="atva-open">🎙️ Talk to AI Agent</button>';
document.body.appendChild(wrap);
var sel=el("atva-lang");
LANGS.forEach(function(x){var o=document.createElement("option");o.value=x[0];o.textContent=x[1];sel.appendChild(o);});
try{var saved=localStorage.getItem("atva-lang");if(saved){cur=saved;sel.value=saved;}}catch(e){}
sel.onchange=function(){cur=sel.value;try{localStorage.setItem("atva-lang",cur);}catch(e){} say(pack().greet);};
var chips=[["Portfolio","portfolio"],["Services","services"],["Samples","samples"],["Articles","articles"],["Reviews","reviews"],["Free Audit","audit"],["Price?","price"],["Contact","contact"]];
chips.forEach(function(c){var b=document.createElement("button");b.textContent=c[0];b.onclick=function(){answer(c[1],c[0]);};el("atva-chips").appendChild(b);});
function log(text,me){var p=document.createElement("p");if(me)p.className="me";p.textContent=(me?"You: ":"Agent: ")+text;el("atva-log").appendChild(p);el("atva-log").scrollTop=99999;}
function speak(text){if(!speaker||!("speechSynthesis" in window))return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=cur;var vs=speechSynthesis.getVoices();for(var i=0;i<vs.length;i++){if(vs[i].lang&&vs[i].lang.toLowerCase().indexOf(cur.slice(0,2))===0){u.voice=vs[i];break;}}speechSynthesis.speak(u);}catch(e){}}
function say(text){log(text,false);el("atva-status").textContent="Agent is speaking…";speak(text);setTimeout(function(){el("atva-status").textContent="Tap mic and speak";},Math.min(12000,1200+text.length*45));}
function go(intent){var id=NAV[intent];if(!id)return;var t=document.getElementById(id);if(!t&&id==="reviews")t=document.querySelector("[id*=review]");if(t){el("atva-panel").classList.add("small");t.scrollIntoView({behavior:"smooth",block:"start"});}}
function answer(intent,shown){if(shown)log(shown,true);var text=pack()[intent]||pack().fallback;say(text);go(intent);}
function detect(text){var s=(text||"").toLowerCase();for(var i=0;i<KEYS.length;i++){var ks=KEYS[i][1];for(var j=0;j<ks.length;j++){if(s.indexOf(ks[j].toLowerCase())>-1)return KEYS[i][0];}}return null;}
function handle(text){log(text,true);var intent=detect(text);if(intent){var t=pack()[intent]||pack().fallback;say(t);go(intent);}else say(pack().fallback);}
el("atva-input").addEventListener("keydown",function(e){if(e.key==="Enter"&&this.value.trim()){handle(this.value.trim());this.value="";}});
el("atva-open").onclick=function(){el("atva-panel").style.display="block";this.style.display="none";if(!el("atva-log").children.length)say(pack().greet);};
el("atva-close").onclick=function(){el("atva-panel").style.display="none";el("atva-open").style.display="flex";if(recog)try{recog.stop();}catch(e){}if("speechSynthesis" in window)speechSynthesis.cancel();};
el("atva-mic").onclick=function(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){el("atva-status").textContent="Voice input is not available in this browser — tap a button or type instead.";return;}
 if(listening&&recog){try{recog.stop();}catch(e){}return;}
 recog=new SR();recog.lang=cur;recog.interimResults=false;recog.maxAlternatives=1;
 recog.onstart=function(){listening=true;el("atva-status").textContent="Listening… speak now";};
 recog.onresult=function(e){var text=e.results[0][0].transcript;handle(text);};
 recog.onerror=function(e){listening=false;el("atva-status").textContent=(e.error==="not-allowed"||e.error==="service-not-allowed")?"Microphone permission denied — allow mic, or tap a button / type.":"Could not hear — try again, or tap a button.";};
 recog.onend=function(){listening=false;};
 try{recog.start();}catch(e){el("atva-status").textContent="Could not start mic — tap a button or type.";}
};
})();
