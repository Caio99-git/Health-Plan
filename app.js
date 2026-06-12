/* ============================================================
   app.js — rendering + light interactivity. Read-only dashboard.
   Depends on data.js (loaded first). Classic script, works offline.
   ============================================================ */
"use strict";

/* ---------- safe localStorage ---------- */
var DB = (function(){
  var KEY="caiofit_v2", mem={};
  function load(){ try{ mem=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ mem={}; } if(!mem.v)mem.v=2; }
  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(mem)); }catch(e){} }
  load();
  return { get:function(k,d){ return (k in mem)?mem[k]:d; }, set:function(k,v){ mem[k]=v; save(); },
    replace:function(o){ mem=o||{}; if(!mem.v)mem.v=2; save(); }, raw:function(){ return JSON.stringify(mem,null,2); } };
})();
var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- helpers ---------- */
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function intensityClass(i){ return i==="Heavy"?"b-heavy":i==="Mod"?"b-mod":i==="Superset"?"b-super":"b-light"; }
function srcClass(s){ return s==="Nutri"?"b-nutri":s==="Yours"?"b-yours":s==="Rec"?"b-rec":""; }
function srcLabel(s){ return s==="Nutri"?"Nutritionist":s==="Yours"?"Yours":s==="Rec"?"Recommended":""; }
function DAY_LONG(i){ return ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][i]; }
function curWeek(){ return DB.get("week",3); }
function setWeek(w){ w=Math.max(1,Math.min(12,w)); DB.set("week",w); renderAll(); }
function isDeload(w){ return w===4||w===8||w===12; }
function nextDeload(w){ for(var i=0;i<3;i++){ var x=[4,8,12][i]; if(x>w) return x; } return null; }
function todayIdx(){ var d=new Date().getDay(); return d===0?6:d-1; }
function statBox(v,l,d){ return '<div class="stat"><div class="v num">'+v+'</div><div class="l">'+l+'</div>'+(d?'<div class="note muted" style="font-size:11px;margin-top:2px">'+d+'</div>':'')+'</div>'; }

/* layout helper: lay out a list of {cls,html} cards so rows fill cleanly.
   On wide screens odd middle cards get promoted to full width. */
function layoutPaired(cards){
  if(cards.length%2===1){ cards[0].cls="c12"; for(var i=1;i<cards.length;i++) cards[i].cls="c6"; }
  else { cards.forEach(function(c){ c.cls="c6"; }); }
  return cards.map(function(c){ return c.html.replace('{{C}}',c.cls); }).join('');
}

/* ============ HOME ============ */
var homeDay=null; /* null = today; otherwise selected weekday index (Mon=0..Sun=6) */
function selIdx(){ return homeDay==null?todayIdx():homeDay; }

function renderHome(){
  var w=curWeek(),ti=todayIdx(),si=selIdx(),sel=WEEK[si],hr=new Date().getHours();
  var greet=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening";
  var training=!sel.rest, sweetDay=sel.icons.indexOf("sweet")>=0, viewingToday=(si===ti);
  var P=130,C=training?260:220,CAL=training?2475:2115;
  var dl=viewingToday?"Today's ":(DAY_LONG(si)+" "); /* card title prefix */

  var h='<div class="page-head"><h1>'+greet+', Caio</h1><div class="sub">'
    +(viewingToday?DAY_LONG(ti):'Viewing '+DAY_LONG(si))+' &middot; Week '+w+' of 12'
    +(isDeload(w)?' <span class="badge b-deload">Deload</span>':'')
    +(viewingToday?'':' <span class="chip hot" data-cal="'+ti+'" style="cursor:pointer">&larr; Back to today</span>')+'</div></div>';
  h+='<div class="wrap"><div class="grid">';

  /* calendar — full width, every day tappable */
  var cal='<div class="card c12"><div class="card-title">This week &middot; tap a day to preview</div><div class="calstrip">';
  WEEK.forEach(function(d,i){ cal+='<div class="calday'+(i===si?' today':'')+(i===ti&&i!==si?' now':'')+'" data-cal="'+i+'"><div class="cd-name">'+d.d+'</div><div class="cd-icons">'+d.icons.map(function(k){return IC[k]||'';}).join('')+'</div></div>'; });
  cal+='</div></div>';
  h+=cal;

  /* middle cards — reflect the selected day, auto-paired */
  var mids=[];
  if(sel.workout){ var wd=WORKOUTS[sel.workout];
    mids.push({html:'<div class="card accent-l tappable {{C}}" data-go="workout" data-day="'+sel.workout+'"><div class="card-title">'+dl+'workout</div><div style="font-size:17px;font-weight:800">'+esc(wd.name)+'</div><div class="ex-meta" style="margin-top:6px">'+wd.ex.length+' exercises <span class="dot">&bull;</span> '+wd.time+(isDeload(w)?' <span class="dot">&bull;</span> <span class="badge b-deload">Deload</span>':'')+'</div></div>'});
  }
  if(sel.cardio){ mids.push({html:'<div class="card orange-l {{C}}"><div class="card-title">'+dl+'cardio</div><div class="note">'+esc(sel.cardio)+'</div></div>'}); }
  if(sel.rest){ mids.push({html:'<div class="card {{C}}"><div class="card-title">Rest day</div><div style="font-size:17px;font-weight:800">Recovery &amp; growth</div><div class="note" style="margin-top:4px">Muscle is built on rest days. Hit your protein and sleep.</div></div>'}); }
  mids.push({html:'<div class="card green-l {{C}}"><div class="row-between"><div class="card-title">'+dl+'nutrition target</div>'+(sweetDay?'<span class="badge b-sweet">Sweet day</span>':'')+'</div><div class="stat-grid sg3">'+statBox(P+"g","Protein","")+statBox(C+"g","Carbs","")+statBox(CAL.toLocaleString(),"Calories","")+'</div><div class="note muted" style="margin-top:10px;font-size:12px">'+(training?'Training day':'Rest day')+(sweetDay?' &middot; planned sweet post-workout':'')+'</div></div>'});
  mids.push({html:'<div class="card {{C}}"><div class="card-title">Daily reminders</div><div class="note"><b>Water:</b> 2.5-3L across the day<br><b>Creatine:</b> 5g with breakfast<br><b>Protein:</b> ~32g per meal, every meal</div></div>'});
  h+=layoutPaired(mids);

  /* program progress — full width */
  var pct=Math.round(w/12*100),nd=nextDeload(w);
  h+='<div class="card c12"><div class="row-between"><div class="card-title">Program progress</div><div class="stepper"><button data-week="-1">&minus;</button><span>Week '+w+'/12</span><button data-week="1">+</button></div></div><div class="pbar"><i data-w="'+pct+'%"></i></div><div class="note muted" style="font-size:12px">'+(nd?'Next deload: week '+nd:'Final stretch — no more deloads')+'</div></div>';

  h+='</div></div>'; return h;
}

/* ============ WORKOUT ============ */
function renderWorkout(){
  var w=curWeek(), sel=DB.get("wkday", WEEK[todayIdx()].workout||"mon"); if(!WORKOUTS[sel])sel="mon";
  var wd=WORKOUTS[sel];
  var h='<div class="page-head"><h1>Workout</h1></div><div class="subnav">';
  DAY_ORDER.forEach(function(k){ h+='<button class="pill'+(k===sel?' active':'')+'" data-wkday="'+k+'">'+DAY_FULL[k]+'</button>'; });
  h+='</div><div class="wrap"><div class="grid start">';
  h+='<div class="card c12"><div style="font-size:17px;font-weight:800">'+esc(wd.name)+'</div><div class="ex-meta" style="margin-top:6px">'+wd.ex.length+' exercises <span class="dot">&bull;</span> '+wd.time+'</div>'+(isDeload(w)?'<div class="badge b-deload" style="margin-top:10px">Deload: 50-60% weight, -1 set</div>':'')+'</div>';
  if(wd.feeder) h+='<div class="card c12" style="border-style:dashed;border-width:1.5px"><div class="card-title">Pre-activation feeder set</div><div class="note">1×15 (light) &middot; Cable crossover or pec deck &middot; 30s rest</div></div>';
  wd.ex.forEach(function(ex,idx){
    h+='<div class="ex c6" data-ex="'+(sel+"_"+idx)+'"><div class="ex-head" data-toggle><div class="ex-info"><div class="ex-name">'+esc(ex.n)+'</div><div class="ex-meta"><span>'+esc(ex.s)+'</span><span class="dot">&bull;</span><span>'+esc(ex.m)+'</span> <span class="badge '+intensityClass(ex.i)+'">'+ex.i+'</span><span class="badge b-rest">'+esc(ex.rest)+'</span></div></div>'+IC.chev+'</div><div class="ex-body">';
    if(ex.note) h+='<div class="drow"><div class="dlabel">Execution</div><div class="cue">'+esc(ex.note)+'</div></div>';
    h+='<div class="drow"><div class="dlabel">Alternatives</div><div class="subs">'+ex.alt.map(function(a){return '<div class="sub"><b>&rarr;</b><span>'+esc(a)+'</span></div>';}).join('')+'</div></div></div></div>';
  });
  if(wd.sprint) h+='<div class="card orange-l c12"><div class="card-title">Sprint intervals (after workout)</div><div class="note">8 min &middot; 6 rounds &middot; 20-30s sprint &rarr; 60s walk &rarr; repeat</div></div>';
  h+='</div></div>'; return h;
}

/* ============ NUTRITION ============ */
function renderNutrition(){
  var tab=DB.get("ntab","daily");
  var h='<div class="page-head"><h1>Nutrition</h1></div><div class="subnav">'
    +tabBtn("daily","Daily Plan",tab)+tabBtn("weekly","Weekly",tab)+tabBtn("library","Food Library",tab)+tabBtn("targets","Targets",tab)+'</div><div class="wrap">';
  h+= tab==="daily"?nutritionDaily():tab==="weekly"?nutritionWeekly():tab==="library"?nutritionLibrary():nutritionTargets();
  h+='</div>'; return h;
}
function tabBtn(id,l,c){ return '<button class="pill'+(id===c?' active':'')+'" data-ntab="'+id+'">'+l+'</button>'; }
function nutritionDaily(){
  var h='<div class="grid start">';
  MEALS.forEach(function(meal){
    var col=meal.highlight?'c12':'c6';
    h+='<div class="ex '+col+'" data-meal="'+meal.id+'" style="'+(meal.highlight?'box-shadow:var(--shadow),inset 3px 0 0 var(--blue);background:linear-gradient(180deg,var(--blue-soft),var(--card))':'')+'"><div class="ex-head" data-toggle><div class="ex-info"><div class="ex-name">'+esc(meal.name)+(meal.sweet?' <span class="badge b-sweet">Sweet</span>':'')+(meal.highlight?' <span class="badge b-nutri">Key meal</span>':'')+'</div><div class="ex-meta"><span>'+esc(meal.time)+'</span><span class="dot">&bull;</span><span>'+esc(meal.tgt)+'</span></div></div>'+IC.chev+'</div><div class="ex-body"><div class="drow"><div class="cue">'+esc(meal.rule)+'</div></div><div class="drow"><div class="dlabel">Options</div><div class="subs">';
    meal.opt.forEach(function(o){ h+='<div class="sub" style="flex-direction:column;gap:5px;align-items:stretch"><div class="row-between"><span style="font-weight:750;color:var(--text)">'+esc(o.n)+'</span>'+(o.src?'<span class="badge '+srcClass(o.src)+'">'+srcLabel(o.src)+'</span>':'')+'</div>'+(o.d?'<span style="font-size:12px">'+esc(o.d)+'</span>':'')+'<span style="font-size:12px;color:var(--green);font-weight:750">'+esc(o.m)+'</span></div>'; });
    h+='</div></div></div></div>';
  });
  h+='</div>'; return h;
}
function nutritionWeekly(){
  return '<div class="grid"><div class="card c12"><div class="card-title">Weekly macros</div><div class="wk-scroll">'
    +WEEK_NUTRITION.map(function(d){ return '<div class="wk-day"><div class="row-between"><span style="font-size:14px;font-weight:850">'+d.d+'</span>'+(d.sweet?'<span class="badge b-sweet">Sweet</span>':'')+'</div><div class="badge b-rest" style="margin-top:6px">'+d.type+'</div><div class="macro-line"><span>Protein</span><b>'+d.p+'g</b></div><div class="macro-line"><span>Carbs</span><b>'+d.c+'g</b></div><div class="macro-line"><span>Calories</span><b>'+d.cal+'</b></div></div>'; }).join('')
    +'</div></div><div class="card c12"><div class="note">Training days ~2,475 cal (surplus). Rest days ~2,115 cal (above maintenance for recovery). Saturday ~2,485 (highest activity day). Sweets on Tue/Thu/Sat post-workout.</div></div></div>';
}
function nutritionLibrary(){
  var h='<div class="grid start">';
  FOOD_LIB.forEach(function(g,gi){
    h+='<div class="ex c6" data-cat="'+gi+'"><div class="ex-head" data-toggle><div class="ex-info"><div class="ex-name">'+esc(g.cat)+'</div><div class="ex-meta">'+g.items.length+' items</div></div>'+IC.chev+'</div><div class="ex-body"><table class="tbl"><thead><tr><th>Food</th><th>Serving</th><th class="n">P</th><th class="n">C</th><th class="n">Cal</th></tr></thead><tbody>'
      +g.items.map(function(it){ return '<tr><td>'+esc(it[0])+'</td><td>'+esc(it[1])+'</td><td class="n">'+it[2]+'</td><td class="n">'+it[3]+'</td><td class="n">'+it[4]+'</td></tr>'; }).join('')
      +'</tbody></table></div></div>';
  });
  h+='</div>'; return h;
}
function nutritionTargets(){
  return '<div class="grid"><div class="card green-l c12"><div class="card-title">Daily targets</div><div class="stat-grid sg3">'
    +statBox("130g","Protein","32g × 4 meals")+statBox("260 / 220g","Carbs","train / rest")+statBox("2,400 / 2,100","Calories","train / rest")
    +statBox("2.5-3L","Water","")+statBox("5g","Creatine","with breakfast")+statBox("3x/wk","Sweets","post-workout")+'</div></div>'
    +'<div class="card c6"><div class="card-title">Phase plan</div>'
    +phase("Weeks 1-2","Track everything with app. Collect data.")+phase("Week 3","Take data to Marco Tulio. Set exact surplus.")+phase("Weeks 3-12","Follow plan. Pre-WO as meal. Weekly weigh-ins.")+phase("Monthly","Body comp check. Adjust if needed.")+phase("At 63-65kg","Switch to definition protocol. 4-6 week cut to 9%.")+'</div>'
    +'<div class="card c6"><div class="card-title">Rest guidelines</div><div class="note">Heavy 2-3 min<br>Moderate 90-120s<br>Light 60-90s<br>Supersets: no rest within pair<br>Between exercises 2-3 min</div></div></div>';
}
function phase(t,d){ return '<div style="display:flex;gap:12px;padding:9px 0;border-bottom:1px solid var(--border)"><div style="min-width:88px;font-weight:850;font-size:13px;color:var(--blue)">'+t+'</div><div class="note" style="font-size:13px">'+d+'</div></div>'; }

/* ============ CARDIO ============ */
function renderCardio(){
  return '<div class="page-head"><h1>Cardio</h1></div><div class="wrap"><div class="grid">'
    +'<div class="card orange-l c6"><div class="card-title">Sprint intervals</div><div class="note"><b>Schedule:</b> Monday &amp; Thursday, after weights, flexible days<br><b>Protocol:</b> 8 min total — 20-30s sprint, 60s walk, repeat ×6 rounds<br><b>Note:</b> Can shift to adjacent days. Avoid right before heavy weights.</div></div>'
    +'<div class="card orange-l c6"><div class="card-title">CrossFit</div><div class="note"><b>Schedule:</b> Wednesday &amp; Saturday<br><b>Wednesday:</b> Full effort. You\'re fully rested and Thursday is your lightest weight session.<br><b>Saturday:</b> 70-80% effort. Save energy for weights after.<br><b>Saturday tip:</b> Hydrate. Eat before. Between CrossFit and weights: banana + whey.</div></div>'
    +'<div class="card c6"><div class="card-title">Weekly schedule</div><div class="note">Mon: Weights + sprints<br>Tue: Weights only<br>Wed: CrossFit (full effort)<br>Thu: Weights + sprints<br>Fri: Full rest<br>Sat: CrossFit (light) + weights<br>Sun: Rest</div></div>'
    +'<div class="card amber-l c6"><div class="card-title">Deload weeks (4, 8, 12)</div><div class="note">Same exercises, same order. 50-60% weight. Drop 1 set per exercise. Focus on form. CrossFit: attend but scale down. Sprints: light walk or skip. Nutrition stays the same.</div></div>'
    +'</div></div>';
}

/* ============ PROFILE ============ */
function renderProfile(){
  var w=curWeek(),data=bodycompData(),last=data[data.length-1],ffmi=computeFFMI(last.muscle,1.62);
  var h='<div class="page-head"><h1>Profile</h1></div><div class="wrap"><div class="grid">';
  h+='<div class="card c12"><div style="display:flex;gap:14px;align-items:center"><div class="avatar">CA</div><div><div style="font-size:19px;font-weight:850">Caio de Alcantara</div><div class="note muted">21 years &middot; 162cm &middot; Intermediate</div></div></div><div class="stat-grid sg4" style="margin-top:16px">'+statBox(last.weight.toFixed(1)+"kg","Weight","")+statBox(last.fatpct.toFixed(1)+"%","Body fat","")+statBox("63-65kg","Target","")+statBox(ffmi.toFixed(1),"FFMI","")+'</div></div>';
  h+='<div class="card c12"><div class="row-between"><div class="card-title">Body composition</div><button class="btn ghost" data-addmeas style="padding:8px 13px;font-size:12px;min-height:0">+ Add measurement</button></div><canvas id="bcChart" height="240" style="width:100%;display:block"></canvas><div id="chartLegend" style="display:flex;gap:16px;justify-content:center;margin-top:12px;flex-wrap:wrap"></div><div id="chartTip" class="note muted" style="text-align:center;font-size:12px;margin-top:6px">Tap a point for details.</div></div>';
  h+='<div class="card purple-l c6"><div class="card-title">Circumference progress</div>';
  CIRC.forEach(function(c){ var diff=(c.cur-c.start).toFixed(1); h+='<div class="row-between" style="padding:9px 0;border-bottom:1px solid var(--border)"><span style="font-weight:650;font-size:14px">'+c.name+'</span><span class="num">'+c.start+' &rarr; <b>'+c.cur+'cm</b> <span class="up" style="font-size:12px">+'+diff+'</span></span></div>'; });
  h+='</div>';
  h+='<div class="card c6"><div class="card-title">Program timeline</div><div class="timeline">';
  for(var i=1;i<=12;i++){ h+='<div class="tl-wk '+(i===w?'cur':isDeload(i)?'deload':'')+'">'+i+'</div>'; }
  h+='</div><div class="chiprow"><span class="chip hot">Current</span><span class="chip" style="color:var(--amber)">Deload</span></div></div>';
  h+='<div class="card green-l c6"><div class="card-title">Macro targets</div><div class="note">Protein: 130g/day (2.0g/kg, optimal to 65kg)<br>Carbs: ~260g training / ~220g rest<br>Calories: ~2,400 training / ~2,100 rest<br>Water: 2.5-3L &middot; Creatine: 5g with breakfast</div></div>';
  h+='<div class="card c6"><div class="card-title">Nutritionist</div><div class="note">Marco Tulio Rodrigues — this framework complements his plan.</div></div>';
  h+='<div class="card amber-l c12"><div class="card-title">Sleep &amp; recovery</div><div class="note">Current: 6-7h. Target: 7.5-8h. If sleep drops below 6h, reduce 1 set per exercise rather than skipping. Sleep is the highest-ROI change available.</div></div>';
  h+='<div class="card c12"><div class="card-title">Settings</div><div class="row-between" style="margin-bottom:14px"><span style="font-weight:650">Dark "tech" theme</span><div class="toggle '+(DB.get("theme","dark")==="dark"?"on":"")+'" id="themeToggle"></div></div><div style="display:flex;gap:9px;flex-wrap:wrap"><button class="btn ghost" data-export>Export backup</button><button class="btn ghost" data-import>Import backup</button><button class="btn ghost" data-resetweek>Reset week</button></div><div class="note muted" style="font-size:12px;margin-top:12px">Data is stored only on this device. Export regularly to keep a backup.</div><input type="file" id="importFile" accept="application/json" style="display:none"></div>';
  h+='</div></div>'; return h;
}
function bodycompData(){ return BODYCOMP.concat(DB.get("measurements",[])); }
function computeFFMI(mm,hM){ var lean=mm+9.20+DB.get("lastResidual",14.65); return lean/(hM*hM); }

/* chart */
var chartPts=[];
function drawChart(){
  var cv=document.getElementById('bcChart'); if(!cv) return;
  var data=bodycompData(),dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=240;
  cv.width=W*dpr; cv.height=H*dpr; var ctx=cv.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
  var padL=36,padR=14,padT=16,padB=28,cs=getComputedStyle(document.documentElement);
  var cBlue=cs.getPropertyValue('--blue').trim(),cOrange=cs.getPropertyValue('--orange').trim(),cGreen=cs.getPropertyValue('--green').trim(),cText=cs.getPropertyValue('--text-muted').trim(),cBorder=cs.getPropertyValue('--border').trim();
  var all=[]; data.forEach(function(d){ all.push(d.weight,d.muscle,d.fat); });
  var min=Math.min.apply(null,all)-2,max=Math.max.apply(null,all)+2;
  function X(i){ return padL+(W-padL-padR)*(data.length>1?i/(data.length-1):0); }
  function Y(v){ return padT+(H-padT-padB)*(1-(v-min)/(max-min)); }
  ctx.strokeStyle=cBorder; ctx.lineWidth=1; ctx.font='10px system-ui'; ctx.fillStyle=cText;
  for(var g=0;g<=3;g++){ var yy=padT+(H-padT-padB)*g/3; ctx.beginPath(); ctx.moveTo(padL,yy); ctx.lineTo(W-padR,yy); ctx.stroke(); ctx.fillText(Math.round(max-(max-min)*g/3),4,yy+3); }
  ctx.textAlign='center'; data.forEach(function(d,i){ ctx.fillText(d.label||d.date,X(i),H-9); }); ctx.textAlign='start';
  function line(key,color,dash){ ctx.beginPath(); ctx.lineWidth=2.5; ctx.strokeStyle=color; ctx.shadowColor=color; ctx.shadowBlur=8; ctx.setLineDash(dash||[]);
    data.forEach(function(d,i){ var x=X(i),y=Y(d[key]); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur=0;
    data.forEach(function(d,i){ ctx.beginPath(); ctx.arc(X(i),Y(d[key]),3.5,0,7); ctx.fillStyle=color; ctx.fill(); }); }
  line('weight',cOrange); line('muscle',cBlue); line('fat',cGreen,[4,3]);
  chartPts=data.map(function(d,i){ return {x:X(i),y:Y(d.weight),d:d}; });
  var lg=document.getElementById('chartLegend'); if(lg) lg.innerHTML=legendItem('Weight',cOrange)+legendItem('Muscle',cBlue)+legendItem('Body fat',cGreen);
}
function legendItem(t,c){ return '<span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:750;color:var(--text-2)"><span style="width:10px;height:10px;border-radius:50%;background:'+c+';box-shadow:0 0 8px '+c+'"></span>'+t+'</span>'; }

/* ============ ROUTER ============ */
var RENDER={home:renderHome,workout:renderWorkout,nutrition:renderNutrition,cardio:renderCardio,profile:renderProfile};
var current="home";
function buildNav(){ var nav=document.getElementById('nav');
  VIEWS.forEach(function(v){ var b=document.createElement('button'); b.setAttribute('data-nav',v.id); b.innerHTML=IC[v.icon]+'<span>'+v.label+'</span>'; nav.appendChild(b); }); updateNav(); }
function updateNav(){ var bs=document.querySelectorAll('[data-nav]'); for(var i=0;i<bs.length;i++) bs[i].classList.toggle('active',bs[i].getAttribute('data-nav')===current); }
function go(id){ current=id;
  var views=document.querySelectorAll('.view'); for(var i=0;i<views.length;i++) views[i].classList.remove('active');
  var v=document.getElementById('v-'+id); v.innerHTML=RENDER[id](); v.classList.add('active'); updateNav(); window.scrollTo(0,0);
  animateProgress(); if(id==="profile") setTimeout(drawChart,40);
}
function renderAll(){ go(current); }
function animateProgress(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){
  var bs=document.querySelectorAll('.pbar>i[data-w]'); for(var i=0;i<bs.length;i++) bs[i].style.width=bs[i].getAttribute('data-w'); }); }); }

/* ============ EVENTS ============ */
document.addEventListener('click',function(e){
  var t=e.target; function C(s){ return t.closest(s); }
  var nav=C('[data-nav]'); if(nav){ var nid=nav.getAttribute('data-nav'); if(nid==='home') homeDay=null; go(nid); return; }
  var calDay=C('[data-cal]'); if(calDay){ var ci=parseInt(calDay.getAttribute('data-cal')); homeDay=(ci===todayIdx())?null:ci; go('home'); return; }
  var goCard=C('[data-go]'); if(goCard){ DB.set("wkday",goCard.getAttribute('data-day')); go(goCard.getAttribute('data-go')); return; }
  var wkb=C('[data-week]'); if(wkb){ setWeek(curWeek()+parseInt(wkb.getAttribute('data-week'))); return; }
  if(C('[data-resetweek]')){ setWeek(1); return; }
  var tg=C('[data-toggle]'); if(tg){ tg.parentElement.classList.toggle('open'); return; }
  var wd=C('[data-wkday]'); if(wd){ DB.set("wkday",wd.getAttribute('data-wkday')); go('workout'); return; }
  var nt=C('[data-ntab]'); if(nt){ DB.set("ntab",nt.getAttribute('data-ntab')); go('nutrition'); return; }
  if(C('[data-addmeas]')){ openAddMeas(); return; }
  if(C('[data-export]')){ doExport(); return; }
  if(C('[data-import]')){ document.getElementById('importFile').click(); return; }
  if(C('#themeToggle')){ var dark=DB.get("theme","dark")!=="dark"; DB.set("theme",dark?"dark":"light"); applyTheme(); go('profile'); return; }
  if(t.id==='bcChart'){ chartHit(e); return; }
});
document.addEventListener('change',function(e){ if(e.target.id==='importFile'){ doImport(e.target.files[0]); } });

function openAddMeas(){
  var v=document.getElementById('v-profile'); if(document.getElementById('measForm'))return;
  var grid=v.querySelector('.grid');
  var card=document.createElement('div'); card.className='card accent-l c12'; card.id='measForm';
  card.innerHTML='<div class="card-title">New measurement</div><div class="logform" style="gap:10px"><div class="field"><label>Date</label><input type="date" data-md></div><div class="field"><label>Weight kg</label><input type="number" inputmode="decimal" data-mw></div><div class="field"><label>Muscle kg</label><input type="number" inputmode="decimal" data-mm></div><div class="field"><label>Fat %</label><input type="number" inputmode="decimal" data-mf></div></div><div style="display:flex;gap:9px;margin-top:12px"><button class="btn green" data-savemeas>Save</button><button class="btn ghost" data-cancelmeas>Cancel</button></div>';
  grid.insertBefore(card,grid.children[2]); card.scrollIntoView({behavior:'smooth',block:'center'});
  card.querySelector('[data-savemeas]').onclick=function(){ var d=card.querySelector('[data-md]').value,wv=parseFloat(card.querySelector('[data-mw]').value),mv=parseFloat(card.querySelector('[data-mm]').value),fv=parseFloat(card.querySelector('[data-mf]').value); if(!d||!wv)return;
    var arr=DB.get("measurements",[]); arr.push({date:d,label:d.slice(5),weight:wv,muscle:mv||0,fat:(wv*(fv||0)/100),fatpct:fv||0}); DB.set("measurements",arr); go('profile'); };
  card.querySelector('[data-cancelmeas]').onclick=function(){ card.remove(); };
}
function chartHit(e){ var cv=document.getElementById('bcChart'),r=cv.getBoundingClientRect(),x=e.clientX-r.left,best=null,bd=1e9;
  chartPts.forEach(function(p){ var dx=Math.abs(p.x-x); if(dx<bd){ bd=dx; best=p; } });
  if(best&&bd<44){ var d=best.d; document.getElementById('chartTip').innerHTML='<b>'+(d.label||d.date)+'</b> &middot; '+d.weight.toFixed(1)+'kg &middot; muscle '+d.muscle.toFixed(1)+'kg &middot; fat '+d.fatpct.toFixed(1)+'%'; } }
function doExport(){ try{ var blob=new Blob([DB.raw()],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a'); a.href=url; a.download='caiofit-backup.json'; a.click(); URL.revokeObjectURL(url); }catch(e){ alert('Export not available on this device.'); } }
function doImport(file){ if(!file)return; var rd=new FileReader(); rd.onload=function(){ try{ DB.replace(JSON.parse(rd.result)); applyTheme(); renderAll(); }catch(e){ alert('Could not read that backup file.'); } }; rd.readAsText(file); }
function applyTheme(){ document.documentElement.setAttribute('data-theme',DB.get("theme","dark")); }

/* init */
(function init(){
  if(DB.get("theme",null)===null && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){ DB.set("theme","light"); }
  applyTheme(); buildNav(); go('home');
  var boot=document.getElementById('boot'); if(boot) boot.parentNode.removeChild(boot);
  window.addEventListener('resize',function(){ if(current==='profile') drawChart(); });
})();
