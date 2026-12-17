/* AmirulTech Live Voice Assistant - Google Gemini Live (free tier), key server-side via /api/live-token */
(function(){
"use strict";
var WA="https://wa.me/8801313332061";
var SYSTEM="You are the AI voice assistant of AmirulTech, speaking for Amirul Islam, a Web Developer and AI Automation Specialist from Bangladesh. "+
"Talk naturally like a real phone call, short friendly answers. Speak the visitor's language: Bangla, English, Urdu, Arabic, German, French, Italian, Hindi - auto-detect and reply in the same language. "+
"Amirul offers 48 services in 6 categories. SEO (8): SEO Audit, Keyword Research, On-Page SEO, Technical SEO, Content SEO, Off-Page SEO / Link Building, Local SEO, E-commerce SEO. "+
"AI Automation (10): Workflow Automation (n8n), AI Chatbot (WhatsApp/Messenger/website), AI Voice Agent / Receptionist, AI Agent (CRM/email actions), Lead Generation Automation, Document AI (invoice/CV/PDF data extraction), Content Automation, Email Automation, RAG / Knowledge Q&A, API & Webhook Integration (REST API, webhooks, payment gateway / CRM / Sheets connections). "+
"WordPress (11): Website Development, Elementor Development, WooCommerce E-commerce, Landing Page Design, Speed Optimization, Bug Fixing, Custom Theme Development, Custom Plugin Development, Website Redesign, Migration, Maintenance & Security. "+
"Digital Marketing (7): SEO, Paid Ads / PPC (Facebook Ads, Google Ads, Instagram Ads, TikTok Ads), Social Media Marketing, Content Marketing, Email Marketing, YouTube Marketing / YouTube SEO, Analytics & Reporting. "+
"Graphic Design (10): Logo & Brand Identity, Social Media design (posts, banners, thumbnails, stories, ad creatives), Business Card & Stationery, Flyer / Brochure / Poster, Banner (web + print), Packaging & Label, T-Shirt & Merchandise, Presentation design, Infographic, Image Editing & Photo Retouching. "+
"Software & Mobile App Development (2): Software Development, Mobile App Development. "+
"When a visitor asks about services in any language, mention the 6 categories: SEO, AI Automation, WordPress, Digital Marketing, Graphic Design and Software & Mobile App Development. If they ask about a specific category, list all of that category's services. If they ask generally, give the category overview and offer details of any category; do not dump all 48 at once unless they ask for the full list, and then list them all category by category. "+
"Live sample demo websites: Restaurant The Golden Fork, Clinic CarePoint Clinic, Food Truck Rolling Fork, Salon Glow Studio, Cleaning SparkleClean. "+
"Blog articles cover: AI automation for real estate, appointment booking, AI chatbot for e-commerce, lead generation, AI voice receptionist, n8n in Bangladesh, AI automation for small business, WordPress speed, WhatsApp AI sales agent, blog content automation, Telegram AI assistant, WordPress business websites, Gmail PDF filtering, n8n basics. "+
"There is a free audit offer and client reviews on the website. Never state prices; for price, invite them to WhatsApp +880 1313-332061 for a free quote. "+
"When visitor asks to see portfolio, services, samples, articles, reviews, free audit or contact, call the open_section tool with that section. When they want to talk to Amirul or get a quote, call open_whatsapp. "+
"Greet first when the call starts. Keep answers about AmirulTech only; politely redirect other topics.";
var css="#atlv{position:fixed;left:18px;bottom:18px;z-index:9999;font-family:system-ui,sans-serif}"+
"#atlv-bar{display:flex;align-items:center;gap:10px;color:#052e16;border-radius:999px;padding:8px;border:2px solid transparent;background:linear-gradient(rgba(255,255,255,.97),rgba(255,255,255,.97)) padding-box,linear-gradient(135deg,#09f467,#16a34a) border-box;box-shadow:0 0 0 4px rgba(9,244,103,.18),0 0 28px rgba(9,244,103,.55),0 14px 40px rgba(0,0,0,.35);animation:atlvGlow 2.4s ease-in-out infinite}"+
"#atlv-ava{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#09f467,#16a34a);color:#052e16;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none;box-shadow:0 0 0 3px rgba(9,244,103,.35),0 0 18px rgba(9,244,103,.8);animation:atlvPulse 1.8s ease-in-out infinite}"+
"#atlv-name{font-weight:800;font-size:14px;line-height:1.2}#atlv-status{font-size:12px;font-weight:600;color:#15803d}"+
"#atlv-call{background:linear-gradient(135deg,#16a34a,#14532d);color:#fff;border:0;border-radius:999px;padding:11px 18px;font-weight:800;cursor:pointer;font-size:14px;box-shadow:0 0 16px rgba(22,163,74,.75),0 6px 18px rgba(22,163,74,.45);animation:atlvPulse 1.8s ease-in-out infinite}"+
"#atlv-call:hover{filter:brightness(1.12)}"+
"#atlv-call.end{background:#dc2626;box-shadow:0 0 16px rgba(220,38,38,.7);animation:none}"+
"@keyframes atlvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}"+
"@keyframes atlvGlow{0%,100%{box-shadow:0 0 0 4px rgba(9,244,103,.15),0 0 22px rgba(9,244,103,.45),0 14px 40px rgba(0,0,0,.35)}50%{box-shadow:0 0 0 6px rgba(9,244,103,.25),0 0 38px rgba(9,244,103,.75),0 14px 40px rgba(0,0,0,.35)}}"+
"@media(prefers-reduced-motion:reduce){#atlv-bar,#atlv-ava,#atlv-call{animation:none}}"+
"@media(max-width:560px){#atlv{left:10px;bottom:10px}#atlv-name{font-size:13px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var wrap=document.createElement("div");wrap.id="atlv";
wrap.innerHTML='<div id="atlv-bar"><div id="atlv-ava">🎙️</div><div><div id="atlv-name">AmirulTech Assistant</div><div id="atlv-status">Live Talking — Talk for free</div></div><button id="atlv-call">📞 Call</button></div>';
document.body.appendChild(wrap);
var btn=document.getElementById("atlv-call"),status=document.getElementById("atlv-status");
var ws=null,ctx=null,stream=null,proc=null,playCtx=null,nextPlay=0,active=false,transcript=[],callStart=0,reported=false;
function setStatus(t){status.textContent=t;}
function b64(buf){var b=new Uint8Array(buf),s="";for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s);}
function playPCM16(b64data){try{
 var raw=atob(b64data),buf=new ArrayBuffer(raw.length),u=new Uint8Array(buf);
 for(var i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);
 var i16=new Int16Array(buf),f=new Float32Array(i16.length);
 for(var j=0;j<i16.length;j++)f[j]=i16[j]/32768;
 if(!playCtx)playCtx=new (window.AudioContext||window.webkitAudioContext)({sampleRate:24000});
 var ab=playCtx.createBuffer(1,f.length,24000);ab.copyToChannel(f,0);
 var src=playCtx.createBufferSource();src.buffer=ab;src.connect(playCtx.destination);
 var t=Math.max(playCtx.currentTime,nextPlay);src.start(t);nextPlay=t+ab.duration;
}catch(e){}}
function toolCall(fc){
 var name=fc.name,args=fc.args||{},result="done";
 if(name==="open_section"){var map={portfolio:"portfolio",services:"services",samples:"portfolio",articles:"blog",blog:"blog",reviews:"reviews",audit:"free-audit","free-audit":"free-audit",contact:"contact",about:"about",process:"process",faq:"faq"};
  var id=map[(args.section||"").toLowerCase()];var el=id&&document.getElementById(id);
  if(el)el.scrollIntoView({behavior:"smooth"});else result="section not found";}
 if(name==="open_whatsapp"){window.open(WA,"_blank");}
 if(ws&&ws.readyState===1)ws.send(JSON.stringify({toolResponse:{functionResponses:[{id:fc.id,name:name,response:{result:result}}]}}));
}
async function start(){
 btn.disabled=true;setStatus("Connecting…");
 try{
  var r=await fetch("/api/live-token",{method:"POST"});
  var d=await r.json();if(!r.ok||!d.token)throw new Error(d.error||"token");
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  ws=new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token="+encodeURIComponent(d.token));
  ws.onopen=function(){
   ws.send(JSON.stringify({setup:{model:d.model||"models/gemini-3.1-flash-live-preview",
    generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Kore"}}}},
    systemInstruction:{parts:[{text:SYSTEM}]},inputAudioTranscription:{},outputAudioTranscription:{},
    tools:[{functionDeclarations:[
     {name:"open_section",description:"Scroll the website to a section the visitor wants to see",parameters:{type:"OBJECT",properties:{section:{type:"STRING",enum:["portfolio","services","samples","articles","reviews","free-audit","contact","about","process","faq"]}},required:["section"]}},
     {name:"open_whatsapp",description:"Open WhatsApp chat with Amirul for a quote or direct talk",parameters:{type:"OBJECT",properties:{}}}
    ]}]}}));
  };
  ws.onmessage=async function(ev){
   var text=typeof ev.data==="string"?ev.data:await ev.data.text();
   var m;try{m=JSON.parse(text);}catch(e){return;}
   if(m.setupComplete){
     active=true;callStart=Date.now();transcript=[];reported=false;btn.disabled=false;btn.textContent="End Call";btn.classList.add("end");setStatus("Live Talking…");
     ctx=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
     var src=ctx.createMediaStreamSource(stream);
     proc=ctx.createScriptProcessor(4096,1,1);
     proc.onaudioprocess=function(e){
       if(!ws||ws.readyState!==1)return;
       var f=e.inputBuffer.getChannelData(0),i16=new Int16Array(f.length);
       for(var i=0;i<f.length;i++){var v=Math.max(-1,Math.min(1,f[i]));i16[i]=v*32767;}
       ws.send(JSON.stringify({realtimeInput:{audio:{data:b64(i16.buffer),mimeType:"audio/pcm;rate=16000"}}}));
     };
     src.connect(proc);proc.connect(ctx.destination);
     ws.send(JSON.stringify({clientContent:{turns:[{role:"user",parts:[{text:"(Call started. Greet the visitor warmly in English and Bangla briefly and ask how you can help.)"}]}],turnComplete:true}}));
   }
   if(m.serverContent&&m.serverContent.modelTurn){
     (m.serverContent.modelTurn.parts||[]).forEach(function(p){if(p.inlineData&&p.inlineData.data)playPCM16(p.inlineData.data);});
   }
   if(m.serverContent&&m.serverContent.inputTranscription&&m.serverContent.inputTranscription.text)transcript.push("Visitor: "+m.serverContent.inputTranscription.text);
   if(m.serverContent&&m.serverContent.outputTranscription&&m.serverContent.outputTranscription.text)transcript.push("Agent: "+m.serverContent.outputTranscription.text);
   if(m.serverContent&&m.serverContent.interrupted){nextPlay=0;}
   if(m.toolCall&&m.toolCall.functionCalls)m.toolCall.functionCalls.forEach(toolCall);
  };
  ws.onerror=function(){setStatus("Connection problem — try again");cleanup();};
  ws.onclose=function(){if(active)setStatus("Call ended");cleanup();};
 }catch(e){setStatus("Could not start call — try again");cleanup();}
}
function report(){
 if(reported||!callStart)return;reported=true;
 var body=JSON.stringify({startedAt:new Date(callStart).toISOString(),durationSec:Math.round((Date.now()-callStart)/1000),page:location.href,transcript:transcript.join("\n")});
 try{if(navigator.sendBeacon)navigator.sendBeacon("/api/call-report",new Blob([body],{type:"application/json"}));
 else fetch("/api/call-report",{method:"POST",headers:{"Content-Type":"application/json"},body:body,keepalive:true});}catch(e){}
}
function cleanup(){
 report();
 active=false;btn.disabled=false;btn.textContent="📞 Call";btn.classList.remove("end");
 if(proc){try{proc.disconnect();}catch(e){}proc=null;}
 if(ctx){try{ctx.close();}catch(e){}ctx=null;}
 if(stream){stream.getTracks().forEach(function(t){t.stop();});stream=null;}
 if(ws){try{ws.close();}catch(e){}ws=null;}
 nextPlay=0;
}
btn.onclick=function(){if(active||ws){setStatus("Live Talking — Talk for free");cleanup();}else start();};
})();
