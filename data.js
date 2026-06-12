/* ============================================================
   data.js — all app content (Profile = evolucao_fisica PDF;
   workout/nutrition = fitness-app-prompt spec). Global vars,
   loaded before app.js (classic script, works offline).
   ============================================================ */

/* ---------- inline SVG icons (no emoji) ---------- */
var IC = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8M5 10v10h14V10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" stroke-linecap="round"/></svg>',
  food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3v8a2 2 0 002 2v8M11 3v18M16 3c-1.5 1-2 3-2 5s.5 3 2 4v9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l2-4 3 9 2.5-6L19 9h2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6" stroke-linecap="round"/></svg>',
  chev:'<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  weight:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M7 7h10v2H7zM5 9h14l-1 11H6z"/></svg>',
  sprint:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 20l2-5 3 2v3M7 11l4-2 3 2 3-1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13" cy="5" r="1.6" fill="currentColor"/></svg>',
  cf:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8v8M3 10v4M19 8v8M21 10v4M5 12h14" stroke-linecap="round"/></svg>',
  sweet:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="14" r="5"/><path d="M12 9V4" stroke="currentColor" stroke-width="2"/></svg>',
  sun:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1" stroke-linecap="round"/></svg>'
};

/* ---------- body composition (source: PDF) ---------- */
var BODYCOMP = [
  {date:"31/10/2024",label:"Oct 24",weight:52.65,muscle:28.25,fat:3.40,fatpct:6.46},
  {date:"14/12/2024",label:"Dec 24",weight:51.95,muscle:25.79,fat:5.16,fatpct:9.93},
  {date:"17/04/2025",label:"Apr 25",weight:53.95,muscle:27.54,fat:4.41,fatpct:8.18},
  {date:"31/07/2025",label:"Jul 25",weight:55.80,muscle:28.26,fat:5.54,fatpct:9.93},
  {date:"11/12/2025",label:"Dec 25",weight:57.45,muscle:29.19,fat:6.26,fatpct:10.90},
  {date:"04/04/2026",label:"Apr 26",weight:60.80,muscle:31.26,fat:6.54,fatpct:10.76}
];
var CIRC = [
  {name:"Chest",start:84.7,cur:91.3},
  {name:"Arm (relaxed)",start:25.8,cur:30.4},
  {name:"Hips / glutes",start:86.8,cur:94.7},
  {name:"Thigh (proximal)",start:53.4,cur:58.5}
];

/* ---------- workouts ---------- */
var WORKOUTS = {
  mon:{name:"Pure lower body + abs",time:"~58 min",sprint:true,ex:[
    {n:"Leg press",s:"4×6-8",m:"Quads / Glutes",i:"Heavy",rest:"2-3 min",note:"High & wide feet + heels = glute bias. Low & narrow + midfoot = quad bias.",alt:["Hack squat","Smith machine squat","Goblet squat"]},
    {n:"Hip thrust",s:"4×8-10",m:"Glutes",i:"Heavy",rest:"2-3 min",alt:["Barbell glute bridge","Smith machine hip thrust","Cable pull-through"]},
    {n:"Leg extension",s:"3×12-15",m:"Quads",i:"Light",rest:"60-90s",alt:["Sissy squat","Single-leg extension","Wall sit"]},
    {n:"Lying leg curl",s:"3×10-12",m:"Hamstrings",i:"Light",rest:"60-90s",alt:["Nordic curl","Swiss ball curl","Slider hamstring curl"]},
    {n:"Standing calf raise",s:"4×12-20",m:"Calves",i:"Light",rest:"60-90s",alt:["Seated calf raise","Donkey calf raise","Smith machine calf raise"]},
    {n:"Hanging leg raise",s:"3×10-15",m:"Abs",i:"Light",rest:"60-90s",alt:["Captain's chair leg raise","Lying leg raise","Decline sit-up"]}
  ]},
  tue:{name:"Chest heavy + back + arms + side delts",time:"~60 min",feeder:true,ex:[
    {n:"Incline DB press",s:"4×6-8",m:"Chest (upper)",i:"Heavy",rest:"2-3 min",note:"Retract & depress scapulae. Slight arch. Drive through chest, not shoulders.",alt:["Incline barbell press","Incline Smith machine press","Low-to-high cable fly"]},
    {n:"Cable crossover (high→low)",s:"3×12-15",m:"Chest (lower/inner)",i:"Light",rest:"60-90s",note:"Step forward, lean slightly, cross hands at bottom for peak contraction.",alt:["Decline DB fly","High-to-low cable fly","Dip (chest-focused)"]},
    {n:"Wide-grip lat pulldown",s:"3×8-10",m:"Back (width)",i:"Mod",rest:"90-120s",alt:["Pull-ups","Behind-neck pulldown","Straight-arm pulldown"]},
    {n:"Machine row",s:"3×8-10",m:"Back (thickness)",i:"Mod",rest:"90-120s",alt:["Seated cable row","T-bar row","Chest-supported row"]},
    {n:"Scott machine curl",s:"3×8-10",m:"Biceps",i:"Superset",rest:"60-90s after pair",note:"Superset with cable pushdown. No rest between exercises, 60-90s after the pair.",alt:["Preacher curl (DB)","Spider curl","Concentration curl"]},
    {n:"Cable pushdown",s:"3×10-12",m:"Triceps",i:"Superset",rest:"—",alt:["Close-grip pushdown","Tricep dips","Band pushdown"]},
    {n:"Lateral raise",s:"3×12-15",m:"Side delts",i:"Light",rest:"60-90s",alt:["Cable lateral raise","Machine lateral raise","DB Y-raise"]}
  ]},
  thu:{name:"Chest pump + glutes + accessories + abs",time:"~58 min",sprint:true,ex:[
    {n:"Flat DB press",s:"3×10-12",m:"Chest (mid)",i:"Mod",rest:"90-120s",note:"Pump focus. Controlled tempo. Squeeze at top.",alt:["Flat barbell press","Machine chest press","Floor press"]},
    {n:"Pec deck (2s squeeze)",s:"3×12-15",m:"Chest (inner/mid)",i:"Light",rest:"60-90s",note:"Hold peak contraction for 2 full seconds each rep.",alt:["Cable fly (mid height)","Machine chest press (slow eccentric)","Svend press"]},
    {n:"Bulgarian split squat",s:"3×8-10/side",m:"Glutes / Quads",i:"Mod",rest:"90-120s",alt:["Walking lunge","Reverse lunge","Single-leg press"]},
    {n:"Hip abduction machine",s:"3×12-15",m:"Glutes (med/min)",i:"Light",rest:"60-90s",alt:["Banded clamshell","Cable hip abduction","Side-lying leg raise"]},
    {n:"Face pull",s:"3×12-15",m:"Back / Rear delts",i:"Light",rest:"60-90s",alt:["Band pull-apart","Reverse cable fly","Prone Y-raise"]},
    {n:"Overhead triceps ext.",s:"3×10-12",m:"Triceps (long head)",i:"Light",rest:"60-90s",alt:["Skull crushers","French press (cable)","Single-arm overhead ext."]},
    {n:"Cable crunch",s:"3×12-15",m:"Abs",i:"Light",rest:"60-90s",alt:["Weighted decline sit-up","Pallof press","Medicine ball slam"]}
  ]},
  sat:{name:"Chest + back + detail work",time:"~58 min",ex:[
    {n:"Decline press machine",s:"3×8-12",m:"Chest (lower)",i:"Mod",rest:"90-120s",alt:["Decline DB press","Dip (chest-focused)","High-to-low cable press"]},
    {n:"Flat DB fly",s:"3×12-15",m:"Chest (mid, stretch)",i:"Light",rest:"60-90s",note:"FLAT angle only. Keeps mid/lower chest bias.",alt:["Cable fly (low-to-mid)","Pec deck (flat setting)","Floor fly"]},
    {n:"Neutral-grip pulldown",s:"3×10-12",m:"Back (lower lats)",i:"Mod",rest:"90-120s",alt:["V-bar pulldown","Close-grip pull-up","Single-arm pulldown"]},
    {n:"Incline cable curl",s:"3×10-12",m:"Biceps (long head)",i:"Light",rest:"60-90s",alt:["Incline DB curl","Behind-back cable curl","Bayesian curl"]},
    {n:"Lateral raise (lean-away)",s:"4×12-15",m:"Side delts",i:"Light",rest:"60-90s",alt:["Cable lateral raise (single arm)","W-raise","Plate lateral raise"]},
    {n:"Seated leg curl",s:"3×10-12",m:"Hamstrings (long head)",i:"Light",rest:"60-90s",alt:["Nordic curl","Slider hamstring curl","Single-leg curl"]},
    {n:"Ab wheel",s:"3×8-12",m:"Abs (anti-extension)",i:"Light",rest:"60-90s",alt:["Plank to pike","TRX fallout","Dead bug"]}
  ]}
};
var DAY_ORDER = ["mon","tue","thu","sat"];
var DAY_FULL = {mon:"Monday",tue:"Tuesday",thu:"Thursday",sat:"Saturday"};

/* ---------- weekly schedule ---------- */
var WEEK = [
  {d:"Mon",icons:["weight","sprint"],workout:"mon",cardio:"Sprint intervals (8 min, 6 rounds)",rest:false},
  {d:"Tue",icons:["weight","sweet"],workout:"tue",cardio:null,rest:false},
  {d:"Wed",icons:["cf"],workout:null,cardio:"CrossFit (full effort — you're rested)",rest:false},
  {d:"Thu",icons:["weight","sprint","sweet"],workout:"thu",cardio:"Sprint intervals (8 min, 6 rounds)",rest:false},
  {d:"Fri",icons:["sun"],workout:null,cardio:null,rest:true},
  {d:"Sat",icons:["cf","weight","sweet"],workout:"sat",cardio:"CrossFit (light, 70-80% — save for weights)",rest:false},
  {d:"Sun",icons:["sun"],workout:null,cardio:null,rest:true}
];

/* ---------- nutrition ---------- */
var MEALS = [
  {id:"breakfast",name:"Breakfast",time:"9-11am",tgt:"~33g P · ~88g C · ~615 cal",rule:"Protein + carb + fruit. Always. Creatine here.",opt:[
    {n:"Smoothie + rolls (training)",src:"Yours",d:"Apple + banana + 6 strawberries + 200ml plant milk + whey + oat bran + 2 milk rolls + Minas cheese",m:"~33g P · ~88g C · ~615 cal"},
    {n:"Smoothie + rolls (rest days too)",src:"Rec",d:"Same. Recovery needs fuel.",m:"~33g P · ~88g C · ~615 cal"},
    {n:"Smoothie + eggs",src:"Yours",d:"Smoothie + 2 scrambled eggs instead of rolls",m:"~38g P · ~60g C · ~510 cal"},
    {n:"Egg pancake + fruit",src:"Yours",d:"2 eggs + banana + oat flour + honey + cinnamon. Side strawberries + whey",m:"~30g P · ~62g C · ~500 cal"},
    {n:"Apple pie pancake",src:"Yours",d:"2 eggs + apple + oat flour + honey + cinnamon. Whey on side",m:"~28g P · ~55g C · ~470 cal"},
    {n:"Couscous + eggs + cheese",src:"Yours",d:"Couscous + mozzarella + 2 eggs + 1 banana on side",m:"~27g P · ~58g C · ~460 cal"},
    {n:"Nutri vitamina",src:"Nutri",d:"200ml plant milk + skim milk powder + 2 scoops whey + chia + 2 fruits",m:"~38g P · ~50g C · ~450 cal"}
  ]},
  {id:"lunch",name:"Lunch",time:"2-3pm",tgt:"~45g P · ~65g C · ~700 cal",rule:"Carb + 100-130g protein + 2 eggs + salad. Add carb side (banana/juice).",opt:[
    {n:"Potato plate + banana",src:"Yours",d:"200g potato + 120g chicken/beef + 2 eggs + salad + olive oil + banana",m:"~48g P · ~65g C · ~720 cal"},
    {n:"Pasta + ground beef + banana",src:"Yours",d:"150g pasta + 100g ground beef + banana + salad",m:"~40g P · ~75g C · ~700 cal"},
    {n:"Filet sandwich + juice",src:"Yours",d:"Bread + filet mignon + lettuce + tomato + cheese + Pergola grape juice",m:"~42g P · ~62g C · ~660 cal"},
    {n:"Crispy pasta salad",src:"Yours",d:"Air-fried pasta + mixed greens + yogurt dressing + chicken + banana",m:"~35g P · ~68g C · ~600 cal"},
    {n:"Sweet potato + chicken",src:"Nutri",d:"200g sweet potato + 120g chicken + 3 eggs + veg + salad + olive oil",m:"~52g P · ~55g C · ~720 cal"},
    {n:"Rice + beans + meat",src:"Nutri",d:"125g rice + 150g beans + 120g chicken/beef + 3 eggs + veg + salad",m:"~55g P · ~70g C · ~800 cal"}
  ]},
  {id:"preworkout",name:"Pre-workout meal",time:"~1.5h before training",tgt:"~30g P · ~62g C · ~540 cal",rule:"Full MEAL, not a snack. Non-negotiable on training days.",highlight:true,opt:[
    {n:"Bread + chicken + cheese + banana",src:"Nutri",d:"2 slices bread + shredded chicken + cheese + requeijao + banana",m:"~30g P · ~55g C · ~530 cal"},
    {n:"Banana + PB + whey + bread",src:"Nutri",d:"2 bananas + 1.5 tbsp PB + whey + 1 slice bread",m:"~30g P · ~65g C · ~540 cal"},
    {n:"Yogurt power bowl",src:"Rec",d:"200ml yogurt + 30g granola + whey + 2 bananas",m:"~33g P · ~70g C · ~550 cal"},
    {n:"Couscous + 2 eggs + cheese + banana",src:"Yours",d:"120g couscous + 2 eggs + mozzarella + banana",m:"~28g P · ~58g C · ~510 cal"},
    {n:"Big egg pancake",src:"Yours",d:"3 eggs + banana + oat flour + honey + PB",m:"~28g P · ~55g C · ~520 cal"},
    {n:"Full sandwich + banana",src:"Rec",d:"2 slices bread + chicken + cheese + lettuce + tomato + banana",m:"~32g P · ~58g C · ~530 cal"},
    {n:"Rap10 + meat + yogurt + banana",src:"Yours",d:"Rap10 with leftover chicken + cheese + yogurt + banana",m:"~30g P · ~60g C · ~500 cal"},
    {n:"Quick rice bowl",src:"Rec",d:"80g rice + 80g chicken + salad + banana",m:"~28g P · ~55g C · ~480 cal"},
    {n:"College: sandwich + whey + banana",src:"Rec",d:"Buy sandwich + bring whey shaker + banana",m:"~35g P · ~55g C · ~520 cal"},
    {n:"College: fruit salad + granola + whey",src:"Rec",d:"Buy fruit salad + bring granola + whey + PB",m:"~28g P · ~60g C · ~480 cal"},
    {n:"Minimum: bananas + PB + whey + rolls",src:"Rec",d:"2 bananas + PB + whey + 2 milk rolls",m:"~28g P · ~72g C · ~530 cal"}
  ]},
  {id:"dinner",name:"Dinner / post-workout",time:"after training",tgt:"~32g P · ~42g C · ~470 cal",rule:"30g protein minimum. Carbs welcome post-workout. Keep flexibility.",opt:[
    {n:"Poke bowl",src:"Yours",d:"Protein + rice + vegetables",m:"~30g P · ~55g C · ~500 cal"},
    {n:"Rap10 + meat + salad",src:"Yours",d:"Rap10 + chicken/beef + cheese + salad + ketchup",m:"~32g P · ~35g C · ~430 cal"},
    {n:"Homemade sandwich + side",src:"Yours",d:"Bread + chicken + cheese + lettuce + tomato + yogurt",m:"~35g P · ~40g C · ~480 cal"},
    {n:"Bread + eggs + cheese + salad",src:"Nutri",d:"2 slices + 3 eggs + cheese + salad",m:"~30g P · ~28g C · ~420 cal"},
    {n:"Bread + tuna/chicken pate",src:"Nutri",d:"2 slices + 5 tbsp pate + 2 slices cheese + salad",m:"~32g P · ~30g C · ~450 cal"},
    {n:"Pizza night + whey",src:"Rec",d:"2 slices protein-topped pizza + whey shake",m:"~38g P · ~45g C · ~550 cal"},
    {n:"Ordered sandwich",src:"Yours",d:"Delivery chicken/meat sandwich + side salad",m:"~28g P · ~40g C · ~500 cal"},
    {n:"Grandma's plate",src:"Yours",d:"Pork ribs/meatballs + rice + kale/salad",m:"~35g P · ~55g C · ~600 cal"}
  ]},
  {id:"sweets",name:"Planned sweets",time:"Tue/Thu/Sat post-workout",tgt:"~120-200 cal",sweet:true,rule:"3x/week on training days. Post-workout only. Planned = part of the diet.",opt:[
    {n:"Brigadeiro (2 units)",src:"",d:"",m:"~2g P · ~20g C · ~120 cal"},
    {n:"Brownie (1 small)",src:"",d:"",m:"~3g P · ~25g C · ~200 cal"},
    {n:"Chocolate cake (thin slice)",src:"",d:"",m:"~4g P · ~35g C · ~280 cal"},
    {n:"Light alfajor",src:"",d:"",m:"~3g P · ~18g C · ~100 cal"},
    {n:"Nutella + bread",src:"",d:"",m:"~4g P · ~22g C · ~160 cal"},
    {n:"Zero-sugar muffin",src:"",d:"",m:"~5g P · ~15g C · ~130 cal"}
  ]}
];
var WEEK_NUTRITION = [
  {d:"Mon",type:"Training",sweet:false,p:140,c:257,cal:2325},
  {d:"Tue",type:"Training",sweet:true,p:143,c:277,cal:2475},
  {d:"Wed",type:"Rest",sweet:false,p:133,c:228,cal:2115},
  {d:"Thu",type:"Training",sweet:true,p:143,c:277,cal:2475},
  {d:"Fri",type:"Rest",sweet:false,p:133,c:228,cal:2115},
  {d:"Sat",type:"CF+Train",sweet:true,p:133,c:273,cal:2485},
  {d:"Sun",type:"Rest",sweet:false,p:128,c:215,cal:2040}
];
var FOOD_LIB = [
  {cat:"Proteins",items:[["Chicken breast (cooked)","120g",37,0,200],["Shredded chicken","100g",27,0,180],["Filet mignon (cooked)","100g",32,0,200],["Ground beef (cooked)","100g",26,0,250],["Pork ribs (cooked)","100g",20,0,280],["Egg (1 medium)","50g",6.5,0.5,72],["Whey (Dark Lab)","1 scoop",20,3,120],["Tuna/chicken pate","5 tbsp",15,3,150],["Meatballs","2 large",20,5,220]]},
  {cat:"Carbs & grains",items:[["Mashed potato","200g",4,34,160],["Roasted potato","100g",2,20,95],["Sweet potato","200g",3,40,180],["Pasta (cooked)","150g",7,38,195],["Rice (cooked)","125g",3,35,163],["Couscous (cooked)","120g",5,28,132],["Rap10 wrap","1 unit",4,23,110],["Bread (sliced)","2 slices",5,26,140],["Milk rolls","2 small",5,30,200],["Oat bran","10g",1.5,6,35],["Oat flour","30g",4,20,115],["Granola","30g",3,20,130]]},
  {cat:"Fruits",items:[["Apple","1 medium",0.5,17,70],["Banana","1 medium",1,23,90],["Strawberries","6 units",0.7,6,30],["Pineapple","1 slice",0.5,10,40],["Fruit salad","300ml",2,35,150],["Grape juice (Pergola)","200ml",0.5,30,120]]},
  {cat:"Vegetables",items:[["Lettuce","portion",0.5,1,8],["Tomato","1 medium",1,5,25],["Cabbage","portion",1,4,20],["Carrots","portion",0.5,5,25],["Kale","portion",2,4,30],["Mixed salad","plate",1.5,5,25]]},
  {cat:"Dairy",items:[["Minas cheese","15g",3,0.5,40],["Mozzarella","1 slice",4,0.5,55],["Light cream cheese","1 tbsp",2,1,40],["Ricotta cream","1 tbsp",3,1,35],["Natural yogurt","200ml",8,9,100],["Plant milk","200ml",1,3,30],["Requeijao","1 tbsp",2,1,55]]},
  {cat:"Snacks & sweets",items:[["Light alfajor","1 unit",3,18,100],["Chocolate cake","1 slice",4,35,280],["Brigadeiro","2 units",2,20,120],["Nutella","1 tbsp",1,8,80],["Brownie","1 small",3,25,200],["Zero-sugar muffin","1 unit",5,15,130],["Honey","1 tbsp",0,17,64]]},
  {cat:"Fast food",items:[["Jeronimo sandwich","1 unit",35,45,650],["Whopper","1 unit",28,50,660],["Poke bowl","standard",30,55,500],["Pizza (protein)","2 slices",18,40,400],["Salad w/ egg","1 portion",20,10,250]]},
  {cat:"Extras",items:[["Peanut butter","1 tbsp",4,3,95],["Olive oil","1 tbsp",0,0,120],["Ketchup","1 tbsp",0,4,15],["Cinnamon","1 tsp",0,2,6],["Creatine","5g",0,0,0]]}
];

var VIEWS = [
  {id:"home",label:"Home",icon:"home"},
  {id:"workout",label:"Workout",icon:"dumbbell"},
  {id:"nutrition",label:"Nutrition",icon:"food"},
  {id:"cardio",label:"Cardio",icon:"heart"},
  {id:"profile",label:"Profile",icon:"user"}
];
