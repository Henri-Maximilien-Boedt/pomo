"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const SVG={
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5v14l9-7zM17 5h2v14h-2z"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM19 5v14l-9-7z"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M19.4 13a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.6 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  zen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  min:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  max:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/></svg>',
  restore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4v3a1 1 0 0 1-1 1H4M16 4v3a1 1 0 0 0 1 1h3M8 20v-3a1 1 0 0 0-1-1H4M16 20v-3a1 1 0 0 1 1-1h3"/></svg>'
};

$("#reset").innerHTML=SVG.reset; $("#skip").innerHTML=SVG.next; $("#mprev").innerHTML=SVG.prev; $("#mnext").innerHTML=SVG.next; $("#mplay").innerHTML=SVG.play;
$("#mt-play").innerHTML=SVG.play;
$("#gear").innerHTML=SVG.gear; $("#zen").innerHTML=SVG.zen; $("#sclose").innerHTML=SVG.close; $("#eback").innerHTML=SVG.back; $("#io-close").innerHTML=SVG.close;

const PALETTES={
  lofi:{surface:"#e8d9b8",accent:"#c1662f",accent2:"#e6a352",text:"#5a4526",dim:"#a08a63",bg1:"#f6ead0",bg2:"#d7ba86"},
  pastel:{surface:"#edecdb",accent:"#4fa39e",accent2:"#e6748e",text:"#3a5651",dim:"#8a9a97",bg1:"#e2f1ec",bg2:"#f2c3d0"},
  coucher:{surface:"#f1cbab",accent:"#c04a72",accent2:"#ff9e5e",text:"#5a2b3a",dim:"#a97686",bg1:"#f9d2af",bg2:"#dd88a4"},
  blue:{surface:"#33426a",accent:"#8fb4ff",accent2:"#c59cff",text:"#e8edfb",dim:"#8595c0",bg1:"#3e5182",bg2:"#171f3a"},
  minuit:{surface:"#272730",accent:"#f2a65a",accent2:"#ff7e6b",text:"#ececf2",dim:"#8a8a96",bg1:"#30303a",bg2:"#111116"},
  foret:{surface:"#c9dec0",accent:"#2f7d4f",accent2:"#e0b45a",text:"#274a30",dim:"#7a9a80",bg1:"#d6ead0",bg2:"#7aa583"},
  lavande:{surface:"#d6cbec",accent:"#7a4fd0",accent2:"#e79ac0",text:"#3a2c60",dim:"#8a7ab0",bg1:"#e2d7f4",bg2:"#a892d6"},
  menthe:{surface:"#cbeadc",accent:"#2f9f76",accent2:"#ffb27a",text:"#204a3a",dim:"#6a9a88",bg1:"#daf3e8",bg2:"#8fceb2"},
  rose:{surface:"#f4d6dc",accent:"#c04061",accent2:"#ffb27a",text:"#5a2634",dim:"#b47d8a",bg1:"#fbdde3",bg2:"#ef9fb0"},
  ocean:{surface:"#1e5f6c",accent:"#5fd6d6",accent2:"#ffce8a",text:"#e6f6f6",dim:"#8ec2c6",bg1:"#2b7a89",bg2:"#0c343d"}
};
const NAMES={lofi:"Lofi",pastel:"Pastel",coucher:"Coucher",blue:"Blue hour",minuit:"Minuit",foret:"Forêt",lavande:"Lavande",menthe:"Menthe",rose:"Rose",ocean:"Océan"};
const THEMES=Object.keys(PALETTES);
const LIM={focus:[1,90],short:[1,30],long:[1,60],reps:[1,8],goal:[1,20]};
const DEF={focus:25,short:5,long:15,reps:4,goal:8,sound:true,clicks:true,volume:0.6,pack:"cloche",tick:false,autostart:true,strict:false,awake:false,hifi:false,telemetry:false,ambient:true,coverTheme:false,daynight:false,translucent:false,ontop:false,ledpanel:false,winop:1,theme:"lofi",win:null,session:null};
let cfg=Object.assign({},DEF,JSON.parse(localStorage.getItem("pomo2")||"{}"));
let customThemes=JSON.parse(localStorage.getItem("pomoThemes")||"[]");
let stats=JSON.parse(localStorage.getItem("pomoStats")||"{}");
let hist=JSON.parse(localStorage.getItem("pomoHist")||"{}");
const save=()=>localStorage.setItem("pomo2",JSON.stringify(cfg));
const saveThemes=()=>{ try{ localStorage.setItem("pomoThemes",JSON.stringify(customThemes)); return true; }catch(e){ toast("Stockage plein (image trop lourde)"); return false; } };
const getCustom=id=>customThemes.find(c=>c.id===id);
const py=()=> (window.pywebview&&window.pywebview.api)?window.pywebview.api:null;

const st={phase:"focus",running:false,remaining:cfg.focus*60,end:null,series:0,total:0};
const PLABEL={focus:"FOCUS",short:"PETITE PAUSE",long:"GRANDE PAUSE"};
const NEXTMSG={focus:"🎯 Focus",short:"☕ Petite pause",long:"🛋️ Grande pause"};
const dur=p=>(p==="focus"?cfg.focus:p==="short"?cfg.short:cfg.long)*60;

class Flip{ constructor(){ this.el=document.createElement("div"); this.el.className="unit";
  this.el.innerHTML='<div class="half top"><span>0</span></div><div class="half bottom"><span>0</span></div><div class="half flap top"><span>0</span></div><div class="half flap bottom"><span>0</span></div><div class="seamline"></div>';
  const d=this.el.querySelectorAll(".half"); this.top=d[0];this.bottom=d[1];this.ftop=d[2];this.fbottom=d[3]; this.cur=""; }
  set(v){ v=String(v).padStart(2,"0"); if(v===this.cur)return; const old=this.cur||v; this.cur=v;
    this.top.querySelector("span").textContent=v; this.bottom.querySelector("span").textContent=old;
    this.ftop.querySelector("span").textContent=old; this.fbottom.querySelector("span").textContent=v;
    this.ftop.classList.remove("go"); this.fbottom.classList.remove("go"); void this.el.offsetWidth;
    this.ftop.classList.add("go"); this.fbottom.classList.add("go");
    clearTimeout(this._t); this._t=setTimeout(()=>{this.bottom.querySelector("span").textContent=v;},570); } }
function buildClock(sel){ const units=[new Flip(),new Flip()], w=$(sel);
  w.appendChild(units[0].el);
  const c=document.createElement("div"); c.className="colon"; c.innerHTML="<i></i><i></i>"; w.appendChild(c);
  w.appendChild(units[1].el); return units; }
const fu=buildClock("#flip");      // grand réveil

function fmt(sec){ sec=Math.max(0,Math.round(sec)); return [Math.floor(sec/60),sec%60]; }
function dkey(d){ d=d||new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function statText(){ const c=(stats.date===dkey())?stats.count:0; const sec=(stats.date===dkey())?stats.sec:0;
  const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60); const t=h?`${h}h${String(m).padStart(2,"0")}`:`${m} min`;
  const st_=streak(); return `${c}/${cfg.goal} focus · ${t}${c>=cfg.goal?" 🎉":""}${st_>=2?` · 🔥${st_} j`:""}`; }
function streak(){ let n=0; const d=new Date();
  if(stats.date===dkey()&&stats.count>0){ n++; }
  d.setDate(d.getDate()-1);
  while(hist[dkey(d)]>0){ n++; d.setDate(d.getDate()-1); } return n; }
function confetti(){ const EM=["🎉","✨","🍅","⭐"];
  for(let i=0;i<18;i++){ const sp=document.createElement("span"); sp.className="confetti"; sp.textContent=EM[i%EM.length];
    sp.style.setProperty("--cx",(Math.random()*380-190)+"px"); sp.style.setProperty("--cy",(Math.random()*280-30)+"px");
    sp.style.setProperty("--cr",(Math.random()*720-360)+"deg"); sp.style.animationDelay=(Math.random()*0.25)+"s";
    document.body.appendChild(sp); setTimeout(()=>sp.remove(),2000); } }
function bumpStat(){ const k=dkey(); if(stats.date!==k)stats={date:k,count:0,sec:0}; stats.count++; stats.sec+=cfg.focus*60;
  localStorage.setItem("pomoStats",JSON.stringify(stats)); hist[k]=(hist[k]||0)+cfg.focus*60; localStorage.setItem("pomoHist",JSON.stringify(hist));
  if(stats.count===cfg.goal){ confetti(); setTimeout(()=>toast("Objectif du jour atteint 🎉"),400); } }
function renderDots(){ const b=$("#dots"); b.innerHTML=""; for(let i=0;i<cfg.reps;i++){const d=document.createElement("i"); if(i<st.series)d.classList.add("on"); b.appendChild(d);} }
function render(){ const [m,s]=fmt(st.remaining); fu[0].set(m); fu[1].set(s);
  const clock=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  const frac=100*st.remaining/dur(st.phase);
  $("#phase").textContent=PLABEL[st.phase];
  $("#round").textContent=st.phase==="focus"?`Série ${Math.min(st.series+1,cfg.reps)} / ${cfg.reps}`:PLABEL[st.phase].charAt(0)+PLABEL[st.phase].slice(1).toLowerCase();
  $("#bar").style.width=frac+"%"; $("#play").innerHTML=st.running?SVG.pause:SVG.play;
  // pilule minuteur du mode lecteur
  $("#mt-time").textContent=clock; $("#mt-phase").textContent=PLABEL[st.phase];
  $("#mt-fill").style.width=frac+"%"; $("#mt-play").innerHTML=st.running?SVG.pause:SVG.play;
  // estimation de fin + stats
  let tot=statText();
  if(st.running){ const e=new Date(Date.now()+st.remaining*1000);
    tot+=` · fin ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`; }
  $("#total").textContent=tot; renderDots();
  document.body.classList.toggle("ph-short",st.phase==="short");
  document.body.classList.toggle("ph-long",st.phase==="long");
  document.body.classList.toggle("paused-mid",!st.running&&st.remaining>0&&st.remaining<dur(st.phase)-1);
  document.title=`${clock} — Pomodoro`;
  document.body.classList.toggle("running",st.running); updateStatus(); }
let loopId=null,lastSec=-1;
function loop(){ if(!st.running)return; st.remaining=(st.end-Date.now())/1000;
  const sec=Math.ceil(st.remaining); if(sec!==lastSec){ lastSec=sec; if(cfg.tick&&st.phase==="focus")playTick(); }
  if(st.remaining<=0){ st.remaining=0; render(); complete(); return; } render(); loopId=setTimeout(loop,200); }
function updateAwake(){ const a=py(); if(a)a.keep_awake(st.running&&cfg.awake); }
function start(){ if(st.running)return; st.running=true; st.end=Date.now()+st.remaining*1000; updateAwake(); render(); loop(); }
function pause(){ st.running=false; clearTimeout(loopId); st.remaining=Math.max(0,(st.end-Date.now())/1000); updateAwake(); render(); }
function toggle(){ if(cfg.strict&&st.running&&st.phase==="focus"){ toast("Mode strict 🔒"); return; } st.running?pause():start(); }
function reset(){ if(cfg.strict&&st.running&&st.phase==="focus"){ toast("Mode strict 🔒"); return; } st.running=false; st.remaining=dur(st.phase); updateAwake(); render(); }
function goTo(p,auto){ st.phase=p; st.remaining=dur(p); st.running=false; render(); if(auto&&cfg.autostart)start(); else updateAwake(); }
function complete(){ st.running=false; let next;
  if(st.phase==="focus"){ st.series++; st.total++; bumpStat(); next=(st.series>=cfg.reps)?"long":"short"; }
  else { if(st.phase==="long")st.series=0; next="focus"; }
  chime(next); notify(next); goTo(next,true); }
function skip(){ if(cfg.strict&&st.running&&st.phase==="focus"){ toast("Mode strict 🔒"); return; } st.remaining=0; complete(); }
function extend(){ st.remaining+=300; if(st.running)st.end+=300000; render(); toast("+5 min"); }
$("#play").onclick=toggle; $("#reset").onclick=reset; $("#skip").onclick=skip; $("#ext").onclick=extend;

/* 2 modes distincts : zen (mono-carte) et plein écran (fenêtre plein écran, 2 cartes) */
$("#maxi").innerHTML=SVG.max; $("#min").innerHTML=SVG.min; $("#close").innerHTML=SVG.close;
let fs=false;
$("#mzen").innerHTML=SVG.zen;
/* transition morphée entre modes (View Transitions : le vinyle glisse, l'horloge se compacte) */
function withVT(fn){ try{ if(document.startViewTransition){ document.startViewTransition(fn); return; } }catch(e){} fn(); }
function toggleZen(){ withVT(()=>{ document.body.classList.remove("mzen"); document.body.classList.toggle("zen"); }); pokeIdle(); }
function toggleMzen(){ withVT(()=>{ document.body.classList.remove("zen"); document.body.classList.toggle("mzen"); }); pokeIdle(); }
/* plein écran : la fenêtre déborde hors écran pour cacher les coins arrondis (côté Python),
   les cartes gardent leur taille. En sortie, on rétablit la préférence « au 1er plan ». */
function toggleFS(){ fs=!fs; const a=py(); if(a){ if(a.set_fullscreen)a.set_fullscreen(fs); else a.toggle_fullscreen();
    if(!fs&&a.set_on_top)setTimeout(()=>a.set_on_top(!!cfg.ontop),120); }
  document.body.classList.toggle("fs",fs); $("#maxi").innerHTML=fs?SVG.restore:SVG.max; pokeIdle(); }
function pokeIdle(){}  /* mode cinéma retiré : rien ne disparaît */
document.querySelector(".titlebar").addEventListener("dblclick",e=>{ if(!e.target.closest(".wb"))toggleFS(); });
$("#zen").onclick=toggleZen; $("#mzen").onclick=toggleMzen; $("#maxi").onclick=toggleFS;
document.addEventListener("keydown",e=>{ const t=e.target;
  if(t.tagName==="INPUT"||t.tagName==="TEXTAREA")return;
  // ne pas capter Espace/flèches quand un contrôle custom focalisé les gère lui-même
  if(e.key!=="Escape"&&t.matches&&t.matches(".toggle,.sw,.pill,.basepick .b,.knob .dial,[role=button],[role=switch],[role=slider]"))return;
  if(e.key==="Escape"){ if(fs)toggleFS(); document.body.classList.remove("zen","mzen","settings-open","editor-open","io-open"); return; }
  if(e.code==="Space"){e.preventDefault();toggle();}
  else if(e.key==="ArrowUp"){ st.remaining+=60; if(st.running)st.end+=60000; render(); }
  else if(e.key==="ArrowDown"){ st.remaining=Math.max(0,st.remaining-60); if(st.running)st.end-=60000; render(); }
  else if(e.key.toLowerCase()==="r")reset(); else if(e.key.toLowerCase()==="s")skip();
  else if(e.key.toLowerCase()==="z")toggleZen(); else if(e.key.toLowerCase()==="m")toggleMzen();
  else if(e.key.toLowerCase()==="f"||e.key==="F11"){ e.preventDefault(); toggleFS(); }
  else if(e.key.toLowerCase()==="n")mediaQuick("next"); else if(e.key.toLowerCase()==="p")mediaQuick("prev"); });

/* sons */
let actx=null;
function ac(){ return actx=actx||new (window.AudioContext||window.webkitAudioContext)(); }
function tone(f,t0,dur,type,vol){ const o=ac().createOscillator(),g=ac().createGain(); o.type=type; o.frequency.value=f;
  g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g).connect(ac().destination); o.start(t0); o.stop(t0+dur+0.02); }
const PACKS={ cloche:{type:"sine",seq:{focus:[523.25,659.25,783.99],short:[659.25,493.88],long:[523.25,659.25,783.99,1046.5]}},
  bip:{type:"square",seq:{focus:[880,880],short:[660,440],long:[880,660,880,660]}},
  carillon:{type:"triangle",seq:{focus:[523,659,784,1046],short:[784,523],long:[523,659,784,1046,784]}} };
function chime(kind){ if(!cfg.sound)return; try{ const p=PACKS[cfg.pack]||PACKS.cloche; const seq=p.seq[kind]||p.seq.focus;
  seq.forEach((f,i)=>tone(f, ac().currentTime+i*0.16, 0.5, p.type, cfg.volume*0.9)); }catch(e){} }
function playTick(){ if(!cfg.sound)return; try{ tone(1500, ac().currentTime, 0.03, "square", cfg.volume*0.18); }catch(e){} }
function notify(next){ const mins=next==="focus"?cfg.focus:next==="short"?cfg.short:cfg.long; toast(`${NEXTMSG[next]} · ${mins} min`); const a=py(); if(a)a.flash(); }
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show"); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove("show"),3400); }
function clickSound(){ if(!cfg.sound||!cfg.clicks)return; try{ tone(1100, ac().currentTime, 0.016, "square", cfg.volume*0.12); tone(520, ac().currentTime, 0.02, "square", cfg.volume*0.09); }catch(e){} }
document.addEventListener("pointerdown",e=>{ if(e.target.closest(".btn,.pill,.toggle,.sw,.wb,.abtn,.linkbtn,.basepick .b"))clickSound(); },true);
function anim(sel,cls){ const s=$(sel); if(!s)return; s.classList.remove(cls); void s.offsetWidth; s.classList.add(cls); }
$("#reset").addEventListener("click",()=>anim("#reset svg","spin"));
$("#skip").addEventListener("click",()=>anim("#skip svg","nudge"));
$("#play").addEventListener("click",()=>requestAnimationFrame(()=>anim("#play svg","tap")));

/* thèmes */
function clearVars(){ ["surface","accent","accent2","text","dim","bg1","bg2"].forEach(k=>document.body.style.removeProperty("--"+k)); }
function setVars(p){ ["surface","accent","accent2","text","dim","bg1","bg2"].forEach(k=>{ if(p[k])document.body.style.setProperty("--"+k,p[k]); }); }
function applyThemeRef(ref){
  clearVars(); document.body.classList.remove("glass"); $("#bgimg").style.backgroundImage="none"; $("#bgmask").style.background="transparent";
  document.body.style.removeProperty("--cardop");
  if(ref==="cover"){ document.body.dataset.theme="minuit";
    if(lastCoverImg){ const p=coverPalette(lastCoverImg); if(p)setVars(p); } }
  else if(ref&&ref.startsWith("custom:")){ const c=getCustom(ref.slice(7)); if(!c){ applyThemeRef("lofi"); return; }
    const base=PALETTES[c.base]||PALETTES.lofi; const pal=Object.assign({},base);
    if(c.accent)pal.accent=c.accent; if(c.accent2)pal.accent2=c.accent2; if(c.surface)pal.surface=c.surface; if(c.text)pal.text=c.text;
    setVars(pal); document.body.dataset.theme=c.base;
    if(c.bgImage){ document.body.classList.add("glass"); $("#bgimg").style.backgroundImage=`url(${c.bgImage})`;
      $("#bgmask").style.background=c.maskColor||base.bg2; document.body.style.setProperty("--maskop",(c.maskOpacity??0.3));
      document.body.style.setProperty("--frost",(c.frost??12)+"px"); document.body.style.setProperty("--cardop",((c.cardOpacity??0.5)*100)+"%"); }
  } else { document.body.dataset.theme=ref||"lofi"; }
  cfg.theme=ref; save(); markActive();
  const stg=$(".stage"); stg.classList.remove("themeflash"); void stg.offsetWidth; stg.classList.add("themeflash");
}
function gradFor(pal){ return `linear-gradient(135deg,${pal.surface},${pal.accent})`; }
function markActive(){ $$(".sw").forEach(el=>el.classList.toggle("on",el.dataset.ref===cfg.theme)); }
function mkSw(name){ const el=document.createElement("div"); el.className="sw"; el.setAttribute("role","button"); el.setAttribute("tabindex","0"); el.setAttribute("aria-label","Thème "+name); el.innerHTML=`<div class="dot"></div><div class="nm">${name}</div>`; return el; }
function buildSwatches(){ const box=$("#swatches"); box.innerHTML="";
  THEMES.forEach(t=>{ const el=mkSw(NAMES[t]); el.dataset.ref=t; el.querySelector(".dot").style.background=gradFor(PALETTES[t]); el.onclick=()=>applyThemeRef(t); box.appendChild(el); });
  { const el=mkSw("Pochette"); el.dataset.ref="cover"; const dot=el.querySelector(".dot");
    dot.style.background="conic-gradient(from 40deg,#e6748e,#e6a352,#8fd17a,#5fd6d6,#8fb4ff,#c59cff,#e6748e)";
    dot.style.display="grid"; dot.style.placeItems="center"; dot.textContent="♪"; dot.style.color="#fff"; dot.style.textShadow="0 1px 3px rgba(0,0,0,.5)"; dot.style.fontSize="18px";
    el.onclick=()=>applyThemeRef("cover"); box.appendChild(el); }
  customThemes.forEach(c=>{ const el=mkSw(c.name); el.dataset.ref="custom:"+c.id; const dot=el.querySelector(".dot");
    if(c.bgImage)dot.style.backgroundImage=`url(${c.bgImage})`; else dot.style.background=gradFor(Object.assign({},PALETTES[c.base],{accent:c.accent||PALETTES[c.base].accent,surface:c.surface||PALETTES[c.base].surface}));
    const ed=document.createElement("div"); ed.className="edit"; ed.textContent="✎"; ed.onclick=e=>{e.stopPropagation();openEditor(c.id);}; el.appendChild(ed);
    el.onclick=()=>applyThemeRef("custom:"+c.id); box.appendChild(el); });
  const add=document.createElement("div"); add.className="sw"; add.setAttribute("role","button"); add.setAttribute("tabindex","0"); add.setAttribute("aria-label","Créer un thème"); add.innerHTML='<div class="dot addp">＋</div><div class="nm">Créer</div>'; add.onclick=()=>openEditor(null); box.appendChild(add); markActive();
}

/* éditeur */
let ed={};
function openEditor(id){ const c=id?getCustom(id):null; const base=c?c.base:(cfg.theme.startsWith("custom:")?(getCustom(cfg.theme.slice(7))||{}).base:cfg.theme)||"blue"; const bp=PALETTES[base]||PALETTES.blue;
  ed={ id:c?c.id:null, name:c?c.name:"", base, accent:c&&c.accent||bp.accent, accent2:c&&c.accent2||bp.accent2, surface:c&&c.surface||bp.surface, text:c&&c.text||bp.text,
       bgImage:c?c.bgImage||null:null, frost:c&&c.frost!=null?c.frost:12, cardOpacity:c&&c.cardOpacity!=null?c.cardOpacity:0.5, maskColor:c&&c.maskColor||bp.bg2, maskOpacity:c&&c.maskOpacity!=null?c.maskOpacity:0.3 };
  $("#e-name").value=ed.name; $("#e-accent").value=ed.accent; $("#e-accent2").value=ed.accent2; $("#e-surface").value=ed.surface; $("#e-text").value=ed.text;
  $("#e-mask").value=ed.maskColor; $("#e-frost").value=ed.frost; $("#e-frost-v").textContent=ed.frost;
  $("#e-op").value=Math.round(ed.cardOpacity*100); $("#e-op-v").textContent=Math.round(ed.cardOpacity*100);
  $("#e-mo").value=Math.round(ed.maskOpacity*100); $("#e-mo-v").textContent=Math.round(ed.maskOpacity*100);
  $("#e-del").style.display=ed.id?"block":"none"; buildBasePick(); updateThumb(); updatePreview();
  document.body.classList.remove("settings-open"); document.body.classList.add("editor-open"); }
function closeEditor(){ document.body.classList.remove("editor-open"); document.body.classList.add("settings-open"); }
function buildBasePick(){ const box=$("#e-bases"); box.innerHTML="";
  THEMES.forEach(t=>{ const b=document.createElement("div"); b.className="b"+(t===ed.base?" on":""); b.title=NAMES[t]; b.style.background=gradFor(PALETTES[t]);
    b.onclick=()=>{ ed.base=t; const bp=PALETTES[t]; ed.accent=bp.accent; ed.accent2=bp.accent2; ed.surface=bp.surface; ed.text=bp.text; ed.maskColor=bp.bg2;
      $("#e-accent").value=ed.accent; $("#e-accent2").value=ed.accent2; $("#e-surface").value=ed.surface; $("#e-text").value=ed.text; $("#e-mask").value=ed.maskColor; buildBasePick(); updatePreview(); };
    box.appendChild(b); }); }
function updateThumb(){ $("#e-thumb").style.backgroundImage=ed.bgImage?`url(${ed.bgImage})`:"none"; }
function updatePreview(){ const p=$("#eprev"), bp=PALETTES[ed.base];
  p.querySelector(".pv-bg").style.cssText=ed.bgImage?`background-image:url(${ed.bgImage})`:`background:linear-gradient(150deg,${bp.bg1},${bp.bg2})`;
  const mask=p.querySelector(".pv-mask"); mask.style.background=ed.maskColor; mask.style.opacity=ed.bgImage?ed.maskOpacity:0;
  const card=p.querySelector(".pv-card"); card.style.background=ed.bgImage?`color-mix(in srgb, ${ed.surface} ${Math.round(ed.cardOpacity*100)}%, transparent)`:ed.surface;
  card.style.backdropFilter=ed.bgImage?`blur(${ed.frost}px)`:"none"; card.style.boxShadow="0 6px 18px rgba(0,0,0,.25)";
  card.querySelector(".pv-btn").style.background=`linear-gradient(150deg,${ed.accent},${ed.accent2})`; }
$("#e-name").oninput=e=>ed.name=e.target.value;
$("#e-accent").oninput=e=>{ed.accent=e.target.value;updatePreview();};
$("#e-accent2").oninput=e=>{ed.accent2=e.target.value;updatePreview();};
$("#e-surface").oninput=e=>{ed.surface=e.target.value;updatePreview();};
$("#e-text").oninput=e=>{ed.text=e.target.value;updatePreview();};
$("#e-mask").oninput=e=>{ed.maskColor=e.target.value;updatePreview();};
$("#e-frost").oninput=e=>{ed.frost=+e.target.value;$("#e-frost-v").textContent=ed.frost;updatePreview();};
$("#e-op").oninput=e=>{ed.cardOpacity=+e.target.value/100;$("#e-op-v").textContent=e.target.value;updatePreview();};
$("#e-mo").oninput=e=>{ed.maskOpacity=+e.target.value/100;$("#e-mo-v").textContent=e.target.value;updatePreview();};
$("#e-pick").onclick=()=>$("#e-file").click();
$("#e-rm").onclick=()=>{ ed.bgImage=null; updateThumb(); updatePreview(); };
$("#e-file").onchange=e=>{ const f=e.target.files[0]; if(!f)return; const r=new FileReader();
  r.onload=()=>{ const img=new Image(); img.onload=()=>{ const max=1280,sc=Math.min(1,max/Math.max(img.width,img.height)); const cv=document.createElement("canvas"); cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc); cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height); ed.bgImage=cv.toDataURL("image/jpeg",0.82); updateThumb(); updatePreview(); }; img.src=r.result; }; r.readAsDataURL(f); };
$("#eback").onclick=closeEditor;
$("#e-del").onclick=()=>{ if(!ed.id)return; customThemes=customThemes.filter(c=>c.id!==ed.id); saveThemes(); if(cfg.theme==="custom:"+ed.id)applyThemeRef(ed.base); buildSwatches(); closeEditor(); };
$("#e-save").onclick=()=>{ const id=ed.id||("t"+Date.now());
  const obj={id,name:ed.name||"Mon thème",base:ed.base,accent:ed.accent,accent2:ed.accent2,surface:ed.surface,text:ed.text,bgImage:ed.bgImage,frost:ed.frost,cardOpacity:ed.cardOpacity,maskColor:ed.maskColor,maskOpacity:ed.maskOpacity};
  const i=customThemes.findIndex(c=>c.id===id); if(i>=0)customThemes[i]=obj; else customThemes.push(obj);
  if(saveThemes()){ buildSwatches(); applyThemeRef("custom:"+id); closeEditor(); } };

/* import/export */
let ioMode="exp";
function openIO(mode){ ioMode=mode; $("#io-title").textContent=mode==="exp"?"EXPORTER LES THÈMES":"IMPORTER DES THÈMES";
  $("#io-copy").style.display=mode==="exp"?"block":"none"; $("#io-apply").style.display=mode==="imp"?"block":"none";
  $("#io-txt").value=mode==="exp"?JSON.stringify(customThemes):""; $("#io-txt").readOnly=(mode==="exp");
  document.body.classList.remove("settings-open"); document.body.classList.add("io-open"); if(mode==="imp")$("#io-txt").focus(); }
$("#io-exp").onclick=()=>openIO("exp"); $("#io-imp").onclick=()=>openIO("imp");
$("#io-close").onclick=()=>{ document.body.classList.remove("io-open"); document.body.classList.add("settings-open"); };
$("#io-copy").onclick=()=>{ const t=$("#io-txt"); t.select(); try{ navigator.clipboard.writeText(t.value); }catch(e){ document.execCommand("copy"); } toast("Copié ✔"); };
$("#io-apply").onclick=()=>{ try{ const arr=JSON.parse($("#io-txt").value); if(!Array.isArray(arr))throw 0;
  arr.forEach(c=>{ if(!c.id)c.id="t"+Date.now()+Math.random().toString(36).slice(2,6); const i=customThemes.findIndex(x=>x.id===c.id); if(i>=0)customThemes[i]=c; else customThemes.push(c); });
  if(saveThemes()){ buildSwatches(); toast("Importé ✔"); $("#io-close").onclick(); } }catch(e){ toast("JSON invalide"); } };

/* réglages */
function refreshVals(){ ["focus","short","long","reps","goal"].forEach(k=>$("#v-"+k).textContent=cfg[k]); }
$$(".sbtn").forEach(b=>b.onclick=()=>{ const k=b.dataset.k,d=+b.dataset.d,[mn,mx]=LIM[k]; cfg[k]=Math.min(mx,Math.max(mn,cfg[k]+d)); save(); refreshVals();
  if(!st.running&&st.phase===k)st.remaining=dur(st.phase); if(k==="reps")renderDots(); render(); });
const PRESETS=[["Classique","25 / 5",{focus:25,short:5,long:15,reps:4}],["Long","50 / 10",{focus:50,short:10,long:20,reps:3}],["Deep work","90 / 20",{focus:90,short:20,long:30,reps:2}]];
function buildPresets(){ const box=$("#presets"); box.innerHTML=""; PRESETS.forEach(([n,s,v])=>{ const el=document.createElement("div"); el.className="pill"; el.setAttribute("role","button"); el.setAttribute("tabindex","0"); el.innerHTML=`${n} · <b>${s}</b>`;
  el.onclick=()=>{ Object.assign(cfg,v); save(); refreshVals(); if(!st.running)st.remaining=dur(st.phase); render(); toast("Preset "+n); }; box.appendChild(el); }); }
function buildPacks(){ const box=$("#packs"); box.innerHTML=""; ["cloche","bip","carillon"].forEach(p=>{ const el=document.createElement("div"); el.className="pill"+(cfg.pack===p?" on":""); el.setAttribute("role","button"); el.setAttribute("tabindex","0"); el.textContent=p[0].toUpperCase()+p.slice(1);
  el.onclick=()=>{ cfg.pack=p; save(); buildPacks(); chime("focus"); }; box.appendChild(el); }); }
function buildHist(){ const box=$("#hist"); box.innerHTML=""; const days=[]; for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); days.push(d); }
  const vals=days.map(d=>hist[dkey(d)]||0); const max=Math.max(1,...vals);
  const DN=["D","L","M","M","J","V","S"];
  days.forEach((d,i)=>{ const col=document.createElement("div"); col.className="col"+(i===6?" today":""); const bar=document.createElement("div"); bar.className="bar"; bar.style.height=Math.round(vals[i]/max*56)+"px"; bar.title=Math.round(vals[i]/60)+" min";
    const dy=document.createElement("div"); dy.className="dy"; dy.textContent=DN[d.getDay()]; col.appendChild(bar); col.appendChild(dy); box.appendChild(col); }); }
$("#gear").onclick=()=>{ buildHist(); document.body.classList.add("settings-open"); };
$("#sclose").onclick=()=>document.body.classList.remove("settings-open");
$$(".overlay").forEach(o=>o.onclick=e=>{ if(e.target===o){ document.body.classList.remove("settings-open","editor-open","io-open"); if(o.id==="editor")document.body.classList.add("settings-open"); } });
function bindToggle(id,key,after){ const el=$(id); el.setAttribute("aria-checked",!!cfg[key]);
  el.onclick=()=>{ cfg[key]=!cfg[key]; el.classList.toggle("on",cfg[key]); el.setAttribute("aria-checked",cfg[key]); save(); after&&after(); }; }
/* clavier : Entrée/Espace activent les contrôles custom (toggles, swatches, pastilles) */
document.addEventListener("keydown",e=>{ const t=e.target;
  if((e.key==="Enter"||e.key===" ")&&t&&t.matches&&t.matches(".toggle,.sw,.pill,.basepick .b")){ e.preventDefault(); t.click(); } });
bindToggle("#tg-sound","sound"); bindToggle("#tg-clicks","clicks"); bindToggle("#tg-tick","tick"); bindToggle("#tg-auto","autostart"); bindToggle("#tg-strict","strict");
bindToggle("#tg-awake","awake",updateAwake); bindToggle("#tg-daynight","daynight",()=>{ if(cfg.daynight)applyDayNight(); });
bindToggle("#tg-ambient","ambient",()=>document.body.classList.toggle("ambienton",cfg.ambient));
bindToggle("#tg-hifi","hifi",()=>document.body.classList.toggle("hifi",cfg.hifi));  // enceintes = visuel seul
bindToggle("#tg-audio","telemetry",()=>{ const a=py(); if(a&&a.set_hifi)a.set_hifi(cfg.telemetry && document.body.classList.contains("playing")); });
bindToggle("#tg-ledpanel","ledpanel",()=>{ document.body.classList.toggle("ledpanel",cfg.ledpanel); updateStatus(); });

/* synchronise l'UI des Réglages depuis cfg (init + réinitialisation) */
function syncSettingsUI(){ refreshVals();
  [["#tg-sound","sound"],["#tg-clicks","clicks"],["#tg-tick","tick"],["#tg-auto","autostart"],["#tg-strict","strict"],
   ["#tg-awake","awake"],["#tg-daynight","daynight"],["#tg-ambient","ambient"],["#tg-hifi","hifi"],["#tg-audio","telemetry"],
   ["#tg-top","ontop"],["#tg-trans","translucent"],["#tg-ledpanel","ledpanel"]].forEach(([id,k])=>{ const el=$(id); if(el){ el.classList.toggle("on",!!cfg[k]); el.setAttribute("aria-checked",!!cfg[k]); } });
  document.body.classList.toggle("ambienton",cfg.ambient); document.body.classList.toggle("hifi",cfg.hifi); document.body.classList.toggle("ledpanel",cfg.ledpanel); updateStatus();
  $("#vol").value=cfg.volume; const ws=$("#winop"); if(ws)ws.value=(cfg.winop==null?1:cfg.winop); buildPacks(); }
/* réinitialisation des réglages (thèmes personnalisés et session conservés) */
$("#reset-cfg").onclick=()=>{ const sess=cfg.session; cfg=Object.assign({},DEF); cfg.session=sess; save();
  syncSettingsUI(); transKnob.set(cfg.winop==null?1:cfg.winop);
  const a=py(); if(a){ if(a.set_opacity&&cfg.winop!=null)a.set_opacity(cfg.winop); if(a.set_translucent)a.set_translucent(cfg.translucent); if(a.set_on_top)a.set_on_top(cfg.ontop); }
  applyThemeRef(cfg.theme); if(!st.running)st.remaining=dur(st.phase); render(); layout(); updateAwake();
  toast("Réglages réinitialisés"); };

/* ===== spectre réel : 24 bandes poussées depuis Python (window.__spec) ===== */
const NB=24;
function buildBars(container,n){ container.innerHTML=""; const bars=[];
  for(let i=0;i<n;i++){ const b=document.createElement("div"); b.className="bar";
    b.innerHTML='<div class="fill"></div><div class="pk"></div>'; container.appendChild(b); bars.push(b); }
  return bars; }
const specBars=buildBars($("#spectrum"),NB);
$("#spectrum").insertAdjacentHTML("beforeend",'<div class="glass"></div>');
const _peaks=new Array(NB).fill(0);
let _sb=0,_sm=0,_sh=0,_vu=0,_vupk=0,_specT=null;
function downsample(arr,n){ const out=[],step=arr.length/n;
  for(let i=0;i<n;i++){ let s=0,c=0; for(let j=Math.floor(i*step);j<Math.floor((i+1)*step);j++){s+=arr[j];c++;} out.push(c?s/c:0);} return out; }
window.__spec=function(arr){ const bd=document.body; bd.classList.add("reactive");
  for(let i=0;i<NB;i++){ const v=arr[i]||0, b=specBars[i]; if(!b)continue;
    b.style.setProperty("--v",(3+v*97).toFixed(1)+"%");
    _peaks[i]=Math.max(v,_peaks[i]-0.02); b.style.setProperty("--p",(3+_peaks[i]*97).toFixed(1)+"%"); }
  // VU-mètre des enceintes : niveau global, balistique (montée vive, retour lent)
  let sum=0; for(let i=0;i<arr.length;i++)sum+=arr[i]||0; const lvl=Math.min(1,(sum/arr.length)*1.7);
  _vu = lvl>_vu ? _vu*0.45+lvl*0.55 : _vu*0.86+lvl*0.14;
  _vupk = Math.max(_vu, _vupk-0.012);   // maintien de crête qui redescend
  bd.style.setProperty("--vu",_vu.toFixed(3)); bd.style.setProperty("--vupk",_vupk.toFixed(3));
  const avg=(a,b)=>{ let s=0; for(let i=a;i<b;i++)s+=arr[i]||0; return s/(b-a); };
  const b=avg(0,4),m=avg(8,15),h=avg(18,24);
  _sb=b>_sb?b:_sb*0.8+b*0.2; _sm=m>_sm?m:_sm*0.8+m*0.2; _sh=h>_sh?h:_sh*0.82+h*0.18;
  bd.style.setProperty("--sub-amp",_sb.toFixed(3)); bd.style.setProperty("--woof-amp",_sm.toFixed(3)); bd.style.setProperty("--twt-amp",_sh.toFixed(3));
  clearTimeout(_specT); _specT=setTimeout(()=>{ bd.classList.remove("reactive");
    specBars.forEach(p=>{p.style.setProperty("--v","3%");p.style.setProperty("--p","0%");});
    bd.style.setProperty("--vu",0); bd.style.setProperty("--vupk",0); _vu=0; _vupk=0;
    bd.style.setProperty("--sub-amp",0); bd.style.setProperty("--woof-amp",0); bd.style.setProperty("--twt-amp",0);
    _sb=_sm=_sh=0; _peaks.fill(0); },700); };

/* ===== panneau d'état discret (voyants « now playing » + « focus ») ===== */
function setStat(k,on){ const el=$('#statuspanel .stat[data-k="'+k+'"]'); if(el)el.classList.toggle("on",!!on); }
function updateStatus(){ const bd=document.body;
  setStat("music", bd.classList.contains("playing")); }     // vert si un média joue

/* ===== boutons rotatifs (transparence / volume système) ===== */
function makeKnob(el,getInit,onSet){ const ind=el.querySelector(".ind"); let val=getInit();
  const render=()=>ind.style.setProperty("--ang",(-135+val*270)+"deg"); render();
  let drag=false,sy=0,sv=0; const dial=el.querySelector(".dial");
  dial.setAttribute("tabindex","0"); dial.setAttribute("role","slider"); dial.setAttribute("aria-label",el.querySelector("span")?el.querySelector("span").textContent:"Réglage");
  dial.addEventListener("pointerdown",e=>{ drag=true; sy=e.clientY; sv=val; dial.setPointerCapture(e.pointerId); e.preventDefault(); });
  window.addEventListener("pointermove",e=>{ if(!drag)return; val=Math.max(0,Math.min(1,sv+(sy-e.clientY)/180)); render(); onSet(val,false); });
  window.addEventListener("pointerup",()=>{ if(drag){ drag=false; onSet(val,true); } });
  el.addEventListener("wheel",e=>{ e.preventDefault(); val=Math.max(0,Math.min(1,val-Math.sign(e.deltaY)*0.05)); render(); onSet(val,true); },{passive:false});
  dial.addEventListener("keydown",e=>{ let d=0; if(e.key==="ArrowUp"||e.key==="ArrowRight")d=0.05; else if(e.key==="ArrowDown"||e.key==="ArrowLeft")d=-0.05; else return;
    e.preventDefault(); val=Math.max(0,Math.min(1,val+d)); render(); onSet(val,true); });
  return { set:v=>{ val=Math.max(0,Math.min(1,v)); render(); } }; }
const transKnob=makeKnob($("#knob-trans"),()=>(cfg.winop==null?1:cfg.winop),(v)=>{ cfg.winop=+v.toFixed(2); save(); const a=py(); if(a&&a.set_opacity)a.set_opacity(v); const s=$("#winop"); if(s)s.value=v; });
let _volT=0;
const volKnob=makeKnob($("#knob-vol"),()=>0.5,(v,final)=>{ const s=$("#sysvol"); if(s)s.value=v; const a=py(); if(!a||!a.set_volume)return;
  const now=Date.now(); if(final||now-_volT>70){ _volT=now; a.set_volume(v); } });
/* sliders équivalents dans les Réglages (accessibles même hors mode hi-fi) */
{ const s=$("#winop"); if(s){ s.value=(cfg.winop==null?1:cfg.winop);
    s.oninput=e=>{ const v=+e.target.value; cfg.winop=+v.toFixed(2); save(); const a=py(); if(a&&a.set_opacity)a.set_opacity(v); transKnob.set(v); }; } }
{ const s=$("#sysvol"); if(s){ let _svt=0;
    s.oninput=e=>{ const v=+e.target.value; volKnob.set(v); const a=py(); if(!a||!a.set_volume)return; const now=Date.now(); if(now-_svt>70){ _svt=now; a.set_volume(v); } };
    s.onchange=e=>{ const a=py(); if(a&&a.set_volume)a.set_volume(+e.target.value); }; } }
bindToggle("#tg-trans","translucent",()=>{ const a=py(); if(a)a.set_translucent(cfg.translucent); });
bindToggle("#tg-top","ontop",()=>{ const a=py(); if(a)a.set_on_top(cfg.ontop); });
$("#vol").oninput=e=>{ cfg.volume=+e.target.value; save(); };
$("#vol").addEventListener("change",()=>{ try{ tone(660,ac().currentTime,0.14,"sine",cfg.volume*0.5); }catch(e){} });
$("#mt-play").onclick=toggle;
$("#min").onclick=()=>{ const a=py(); if(a)a.minimize(); }; $("#close").onclick=()=>{ const a=py(); if(a)a.close(); };

/* thème auto jour/nuit */
function applyDayNight(){ if(!cfg.daynight)return; const h=new Date().getHours(); const day=(h>=7&&h<19); applyThemeRef(day?"lofi":"blue"); }

/* thème dynamique depuis la pochette */
function mix(a,b,t){ return a.map((v,i)=>v+(b[i]-v)*t); }
function to_hex(c){ return "#"+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join(""); }
function rgb2hsl(r,g,b){ r/=255;g/=255;b/=255; const mx=Math.max(r,g,b),mn=Math.min(r,g,b); let h=0,s=0,l=(mx+mn)/2;
  if(mx!==mn){ const d=mx-mn; s=l>0.5?d/(2-mx-mn):d/(mx+mn);
    h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h/=6; } return [h,s,l]; }
function hsl2rgb(h,s,l){ let r,g,b; if(s===0){r=g=b=l;} else { const q=l<0.5?l*(1+s):l+s-l*s, p=2*l-q;
  const f=t=>{ if(t<0)t+=1; if(t>1)t-=1; if(t<1/6)return p+(q-p)*6*t; if(t<1/2)return q; if(t<2/3)return p+(q-p)*(2/3-t)*6; return p; };
  r=f(h+1/3);g=f(h);b=f(h-1/3);} return [r*255,g*255,b*255]; }
function coverPalette(img){
  try{ const cv=document.createElement("canvas"),w=cv.width=48,h=cv.height=48,ctx=cv.getContext("2d");
    ctx.drawImage(img,0,0,w,h); const d=ctx.getImageData(0,0,w,h).data;
    let sr=0,sg=0,sb=0,n=0,bestVib=null,bestScore=-1;
    for(let i=0;i<d.length;i+=4){ const r=d[i],g=d[i+1],b=d[i+2],a=d[i+3]; if(a<128)continue; sr+=r;sg+=g;sb+=b;n++;
      const [hh,ss,ll]=rgb2hsl(r,g,b); const score=ss*(1-Math.abs(ll-0.55)*1.2);
      if(ss>0.32&&ll>0.18&&ll<0.86&&score>bestScore){ bestScore=score; bestVib=[r,g,b]; } }
    if(!n)return null; const avg=[sr/n,sg/n,sb/n];
    let acc=bestVib||avg; let [ah,as,al]=rgb2hsl(acc[0],acc[1],acc[2]); as=Math.max(as,0.55); al=Math.min(Math.max(al,0.52),0.68);
    const accent=hsl2rgb(ah,as,al), accent2=hsl2rgb((ah+0.07)%1,Math.min(1,as*0.92),Math.min(0.8,al+0.12));
    const surface=mix(avg,[22,22,28],0.72), bg1=mix(avg,[26,26,32],0.6), bg2=[14,14,20];
    const R=a=>a.map(Math.round);
    return { surface:to_hex(R(surface)), accent:to_hex(R(accent)), accent2:to_hex(R(accent2)),
             text:"#eef0f6", dim:"#9aa2b4", bg1:to_hex(R(bg1)), bg2:to_hex(R(bg2)) };
  }catch(e){ return null; } }
function applyCoverTheme(pal){ if(!pal)return; document.body.classList.remove("glass"); $("#bgimg").style.backgroundImage="none";
  $("#bgmask").style.background="transparent"; document.body.style.removeProperty("--cardop");
  document.body.dataset.theme="minuit"; setVars(pal); markActive(); }
let lastCoverImg=null;

/* média */
let lastId=null, tlState=null;
function setTitle(t){ const el=$("#mtitle"), sp=$("#mtitle-t"); sp.textContent=t; el.classList.remove("scroll");
  requestAnimationFrame(()=>{ if(sp.scrollWidth>el.clientWidth+4){
    el.style.setProperty("--marqd",Math.max(9,t.length*0.42)+"s");
    sp.textContent=t+"  •  "+t; el.classList.add("scroll"); } }); }
function fmtT(s){ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
async function pollNP(){ const a=py(); if(!a)return;
  try{ const d=await a.now_playing();
    if(!d||!d.ok||!d.title){ document.body.classList.remove("playing","hastl"); tlState=null;
      setTitle("Aucune lecture"); $("#martist").textContent=(d&&d.reason==="winsdk")?"winsdk indisponible":"Lance Spotify / un lecteur";
      $("#mplay").innerHTML=SVG.play; if(a.set_hifi)a.set_hifi(false);
      updateStatus();
      if(lastId!==null){lastId=null;setCover(null);} return; }
    document.body.classList.toggle("playing",!!d.playing); $("#mplay").innerHTML=d.playing?SVG.pause:SVG.play;
    updateStatus();
    // capture audio (télémétrie) UNIQUEMENT si activée ET lecture en cours.
    // Sinon aucun flux de capture -> pas de bascule mono/HFP sur un casque Bluetooth.
    if(a.set_hifi)a.set_hifi(cfg.telemetry && !!d.playing);
    tlState = d.tl ? {pos:d.tl.pos,dur:d.tl.dur,at:Date.now(),playing:!!d.playing} : null;
    document.body.classList.toggle("hastl",!!tlState);
    if(d.id!==lastId){ lastId=d.id; setTitle(d.title); $("#martist").textContent=d.artist||"—";
      ["#mtitle","#martist"].forEach(s=>{ const e=$(s); e.classList.remove("fadein"); void e.offsetWidth; e.classList.add("fadein"); });
      const c=await a.cover(); setCover(c&&c.uri); } }catch(e){} }
/* barre de piste : interpolation fluide + seek au clic */
setInterval(()=>{ if(!tlState)return;
  let p=tlState.pos+(tlState.playing?(Date.now()-tlState.at)/1000:0);
  p=Math.max(0,Math.min(tlState.dur,p));
  $("#tfill").style.width=(100*p/tlState.dur)+"%";
  $("#t-el").textContent=fmtT(p); $("#t-tot").textContent=fmtT(tlState.dur); },400);
$("#tprog").onclick=e=>{ if(!tlState)return; const r=e.currentTarget.getBoundingClientRect();
  const sec=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*tlState.dur;
  const a=py(); if(a)a.seek(sec); tlState.pos=sec; tlState.at=Date.now(); setTimeout(pollNP,900); };
function setCover(uri){ const img=$("#cover"),ph=$(".vinyl .ph"),dw=$(".discwrap"); dw.classList.remove("swap"); void dw.offsetWidth; dw.classList.add("swap");
  $("#ambient").style.backgroundImage=uri?`url(${uri})`:"none";
  document.body.classList.toggle("hascover",!!uri);
  if(uri){ img.classList.remove("show"); img.onload=()=>{ img.classList.add("show"); ph.style.display="none"; lastCoverImg=img; if(cfg.theme==="cover")applyCoverTheme(coverPalette(img)); }; img.src=uri; }
  else { img.classList.remove("show"); ph.style.display="block"; lastCoverImg=null; if(cfg.theme==="cover")applyThemeRef("cover"); } }
function mediaQuick(act){ const a=py(); if(!a)return; a.media(act); setTimeout(pollNP,450); setTimeout(pollNP,1100); }
$("#mprev").onclick=()=>mediaQuick("prev"); $("#mnext").onclick=()=>mediaQuick("next"); $("#mplay").onclick=()=>mediaQuick("toggle");
$("#turntable").ondblclick=()=>mediaQuick("toggle");

/* responsive */
function layout(){ const w=window.innerWidth,h=window.innerHeight; document.body.classList.toggle("solo", w<620||h<520); }
window.addEventListener("resize",layout);

/* redimensionnement + mémoire de taille */
(function(){ let mode=null,sx=0,sy=0,sw=0,sh=0,raf=null,tw=0,th=0; const MINW=560,MINH=470;
  function apply(){ raf=null; const a=py(); if(a)a.resize(tw,th); }
  $$(".rz").forEach(hd=>hd.addEventListener("pointerdown",e=>{ mode=hd.dataset.rz; sx=e.screenX; sy=e.screenY; sw=window.innerWidth; sh=window.innerHeight; hd.setPointerCapture(e.pointerId); e.preventDefault(); }));
  window.addEventListener("pointermove",e=>{ if(!mode)return; const dx=e.screenX-sx,dy=e.screenY-sy;
    tw=(mode==="r"||mode==="br")?Math.max(MINW,sw+dx):window.innerWidth; th=(mode==="b"||mode==="br")?Math.max(MINH,sh+dy):window.innerHeight; if(!raf)raf=requestAnimationFrame(apply); });
  window.addEventListener("pointerup",()=>{ if(mode&&!fs){ cfg.win={w:window.innerWidth,h:window.innerHeight}; save(); } mode=null; }); })();

/* sauvegarde/restauration de session (réglages + état du minuteur) */
function saveSession(){ if(st.running)st.remaining=Math.max(0,(st.end-Date.now())/1000);
  cfg.session={phase:st.phase,remaining:Math.round(st.remaining),series:st.series,total:st.total,ts:Date.now()}; save(); }
setInterval(saveSession,5000);
window.addEventListener("beforeunload",saveSession);
function restoreSession(){ const s=cfg.session; if(!s||Date.now()-(s.ts||0)>43200000){ st.remaining=dur("focus"); return; }
  st.phase=PLABEL[s.phase]?s.phase:"focus"; st.series=Math.min(s.series||0,cfg.reps); st.total=s.total||0;
  st.remaining=Math.min(Math.max(1,s.remaining??dur(st.phase)),dur(st.phase));
  if(st.remaining<dur(st.phase)-2)setTimeout(()=>toast("Session restaurée ⏱"),700); }

/* init */
function init(){ buildSwatches(); buildPresets(); buildPacks(); refreshVals();
  $("#tg-sound").classList.toggle("on",cfg.sound); $("#tg-clicks").classList.toggle("on",cfg.clicks); $("#tg-tick").classList.toggle("on",cfg.tick); $("#tg-auto").classList.toggle("on",cfg.autostart);
  $("#tg-strict").classList.toggle("on",cfg.strict); $("#tg-awake").classList.toggle("on",cfg.awake); $("#tg-daynight").classList.toggle("on",cfg.daynight);
  if(cfg.coverTheme){ cfg.theme="cover"; delete cfg.coverTheme; save(); }
  $("#tg-ambient").classList.toggle("on",cfg.ambient);
  document.body.classList.toggle("ambienton",cfg.ambient);
  $("#tg-hifi").classList.toggle("on",cfg.hifi);
  document.body.classList.toggle("hifi",cfg.hifi);
  $("#tg-audio").classList.toggle("on",cfg.telemetry);
  $("#tg-ledpanel").classList.toggle("on",cfg.ledpanel); document.body.classList.toggle("ledpanel",cfg.ledpanel);
  $("#tg-top").classList.toggle("on",cfg.ontop); $("#tg-trans").classList.toggle("on",cfg.translucent); $("#vol").value=cfg.volume;
  if(cfg.daynight)applyDayNight(); else applyThemeRef(cfg.theme); restoreSession(); render(); layout(); }
init();
window.addEventListener("pywebviewready",()=>{ const a=py(); if(a){
    a.set_on_top(cfg.ontop);
    if(a.set_opacity && cfg.winop!=null) a.set_opacity(cfg.winop);   // transparence sauvegardée
    else if(cfg.translucent) a.set_translucent(true);
    if(a.get_volume){ Promise.resolve(a.get_volume()).then(gv=>{ if(gv>=0){ volKnob.set(gv); const s=$("#sysvol"); if(s)s.value=gv; } }).catch(()=>{}); }
    if(cfg.win)a.resize(cfg.win.w,cfg.win.h);
  } pollNP(); setInterval(pollNP,2000); });
