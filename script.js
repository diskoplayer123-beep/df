const hasFinder=!!document.getElementById("q"),hasCurtain=!!document.getElementById("curtain");
const stash=document.createElement("div");stash.hidden=true;document.body.append(stash);
stash.innerHTML=Object.entries({els:"datalist",q:'input value="Iron"',ion:"select",out:"div",mode:"select",zoom:'input value="100"',sp:'input value="1"',c:"canvas",t:"select",chart:"div",nm:"div",gal:"div",ln:"div",faqs:"div",pr:"div",qz:"div",score:"p"}).filter(([id])=>!document.getElementById(id)).map(([id,tag])=>{const n=tag.split(" ")[0];return `<${tag} id="${id}">${id=="ion"?'<option value="0"></option>':id=="mode"?'<option value="bohr"></option>':""}${n=="input"?"":`</${n}>`}`}).join("");
const $=i=>document.getElementById(i);
const N="Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson".split(" ");
const S="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
N.forEach(n=>$("els").append(new Option(n)));
const O="1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p".split(" "),L={s:0,p:1,d:2,f:3};
const X={24:"4s1 3d5",29:"4s1 3d10",41:"5s1 4d4",42:"5s1 4d5",44:"5s1 4d7",45:"5s1 4d8",46:"5s0 4d10",47:"5s1 4d10",57:"4f0 5d1",58:"4f1 5d1",64:"4f7 5d1",78:"6s1 5d9",79:"6s1 5d10",89:"5f0 6d1",90:"5f0 6d2",91:"5f2 6d1",92:"5f3 6d1",93:"5f4 6d1",96:"5f7 6d1",103:"6d0 7p1"};
let shells=[],yaw=.6,pitch=.5,sym="";
function config(z,q){let c={},r=z;for(const o of O){const k=Math.min(r,4*L[o[1]]+2);c[o]=k;r-=k}
(X[z]||"").split(" ").filter(Boolean).forEach(s=>c[s.slice(0,2)]=+s.slice(2));
const score=o=>+o[0]+Math.max(0,L[o[1]]-1);
while(q-->0){const o=O.filter(o=>c[o]).sort((a,b)=>score(b)-score(a)||L[a[1]]-L[b[1]])[0];if(o)c[o]--}return c}
const sup=n=>String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
function show(){const v=$("q").value.trim().toLowerCase();let i=N.findIndex((n,i)=>n.toLowerCase()==v||S[i].toLowerCase()==v||String(i+1)==v);
if(i<0){$("out").textContent="Element nahi mila. Poora naam, symbol ya atomic number (1–118) likho.";return}
sym=S[i];const z=i+1,q=Math.min(+$("ion").value,z),c=config(z,q),used=O.filter(o=>c[o]).sort((a,b)=>a[0]-b[0]||L[a[1]]-L[b[1]]);
const core=[86,54,36,18,10,2].find(g=>g<=z-q&&g<z&&Object.entries(config(g,0)).every(([o,n])=>!n||c[o]==n));
const cc=core?config(core,0):{};let u=0,boxes="";shells=[0,0,0,0,0,0,0];
used.forEach(o=>{shells[o[0]-1]+=c[o];const m=2*L[o[1]]+1,n=c[o];u+=Math.min(n,2*m-n);if(!cc[o]){boxes+=`<span class="orb">${o} `;for(let k=0;k<m;k++)boxes+=`<i>${k<n?"↑":""}${k<n-m?"↓":""}</i>`;boxes+="</span>"}});
shells=shells.filter(Boolean);
$("out").innerHTML=`<h3>${N[i]} (${S[i]}${q?sup(q)+"⁺":""}), Z = ${z}</h3><p><b>${core?"["+S[core-1]+"] ":""}${used.filter(o=>!cc[o]).map(o=>o+sup(c[o])).join(" ")}</b><br>Shells: ${shells.join(", ")||0}<br>Unpaired electrons: ${u}, spin-only μ = ${Math.sqrt(u*(u+2)).toFixed(2)} BM</p><div>${boxes}</div>${z>103?"<small>Superheavy elements ki config predicted hai.</small>":""}`}
$("q").oninput=$("ion").onchange=show;show();
const cv=$("c"),g=cv.getContext("2d");let drag,t=0;
cv.onpointerdown=e=>{drag=e;cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag.clientX)/100;pitch+=(e.clientY-drag.clientY)/100;drag=e}};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function draw(){const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight,k=$("zoom").value/100*Math.min(w,h)/340,css=getComputedStyle(document.documentElement),col=n=>css.getPropertyValue(n);
const P=(x,y,z)=>{const a=x*Math.cos(yaw)+z*Math.sin(yaw),b=z*Math.cos(yaw)-x*Math.sin(yaw);return[w/2+a*k,h/2-(y*Math.cos(pitch)-b*Math.sin(pitch))*k]};
const dot=(p,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(...p,r,0,7);g.fill()};
const m=$("mode").value;
if(m=="bohr")atom(g,w,h,shells,yaw,pitch,k,t,sym);
else{for(let i=0;i<1400;i++){const u=1-2*((i+.5)/1400),a=i*2.39996,q=Math.sqrt(1-u*u),x=q*Math.cos(a),y=q*Math.sin(a),z=u;
const f=[2*x*y,2*y*z,2*x*z,x*x-y*y,(3*z*z-1)/2][m],R=150*f*f;dot(P(x*R,z*R,y*R),1.8,f>0?"#7dd3fc":"#fb923c")}
g.fillStyle="#cbd5e1";g.fillText("Do rang = wave function ke do phase (+ / −)",8,h-8)}
if(!still)t+=.02*$("sp").value;requestAnimationFrame(draw)}draw();
const sy=S.slice(20,30),T={"Atomic radius (pm)":[164,147,135,129,137,126,125,125,128,137],"1st ionisation enthalpy (kJ/mol)":[631,656,650,653,717,762,758,736,745,906],"Melting point (K)":[1814,1941,2183,2180,1519,1811,1768,1728,1358,693]};
const bars=(k,v)=>k.map((s,i)=>`<div class="bar"><b>${s}</b><span style="width:${(v[i]-(Math.min(...v)*.8))/(Math.max(...v)-Math.min(...v)*.8)*65}%"></span>${v[i]}</div>`).join("");
Object.keys(T).forEach(k=>$("t").append(new Option(k)));($("t").onchange=()=>$("chart").innerHTML=bars(sy,T[$("t").value]))();
$("ln").innerHTML="<p>Ln³⁺ ionic radius (pm), axis zero se shuru nahi hota:</p>"+bars(S.slice(56,71),[103,102,99,98,97,96,95,94,92,91,90,89,88,87,86]);
[["Zn, Cd, Hg ko transition element kyun nahi maante?","Atom aur common +2 ion dono mein d¹⁰ (fully filled) hota hai."],
["Transition metals variable oxidation states kyun dikhate hain?","(n−1)d aur ns ki energy lagbhag barabar hai, isliye dono ke electrons bonding mein aate hain."],
["Cr²⁺ reducing aur Mn³⁺ oxidising kyun hai, jab dono d⁴ hain?","Cr²⁺ electron dekar d³ (stable half-filled t₂g) banta hai. Mn³⁺ electron lekar d⁵ (stable half-filled) banta hai."],
["E°(Cu²⁺/Cu) positive (+0.34 V) kyun hai?","Cu ki high atomisation aur ionisation enthalpy ko uski hydration enthalpy poora compensate nahi kar paati."],
["Mn ki highest oxidation state fluoride se zyada oxide mein kyun?","Oxygen metal ke saath multiple bond bana sakta hai: Mn₂O₇ (+7) milta hai, fluoride mein sirf MnF₄."],
["Sc³⁺ colourless lekin Ti³⁺ coloured kyun?","Sc³⁺ d⁰ hai. Ti³⁺ d¹ hai, isliye d–d transition hota hai."],
["M²⁺ (Z = 25) ka magnetic moment nikaalo.","Mn²⁺ = 3d⁵, n = 5. μ = √35 = 5.92 BM."],
["Lanthanoid contraction kya hai? Ek consequence likho.","La se Lu tak size ka lagataar ghatna (4f ki kamzor shielding). Isse Zr aur Hf ka radius lagbhag same hai."],
["Actinoids zyada oxidation states kyun dikhate hain?","5f, 6d aur 7s ki energies bahut paas hoti hain."],
["Transition metals ke enthalpy of atomisation high kyun hote hain?","Zyada unpaired electrons se strong interatomic metallic bonding hoti hai."],
["Cu⁺ aqueous solution mein stable kyun nahi?","Disproportionation: 2Cu⁺ → Cu²⁺ + Cu. Cu²⁺ ki hydration enthalpy bahut zyada negative hai."]
].forEach(([a,b])=>{const d=document.createElement("details");d.innerHTML=`<summary>${a}</summary><p>${b}</p>`;$("faqs").append(d)});
function atom(g,w,h,sh,yw,pt,k,time,label){const C=["#22d3ee","#4ade80","#c084fc","#fb923c","#f472b6","#facc15","#f87171"];
sh.forEach((n,s)=>{const R=(s+1)*155/sh.length,tl=s*.9+.3,at=a=>{const x=R*Math.cos(a),y=R*Math.sin(a)*Math.sin(tl),z=R*Math.sin(a)*Math.cos(tl),u=x*Math.cos(yw)+z*Math.sin(yw),b=z*Math.cos(yw)-x*Math.sin(yw);return[w/2+u*k,h/2-(y*Math.cos(pt)-b*Math.sin(pt))*k]};
g.strokeStyle=g.fillStyle=C[s];g.globalAlpha=.35;g.beginPath();for(let a=0;a<6.4;a+=.1)g.lineTo(...at(a));g.stroke();
for(let j=0;j<n;j++)for(let q=6;q>=0;q--){g.globalAlpha=1-q*.14;g.beginPath();g.arc(...at(j*6.283/n+time*2/(s+1)-q*.05),Math.max(1,(4-q*.4)*Math.min(1,k+.3)),0,7);g.fill()}});
g.globalAlpha=1;g.shadowColor="#fde047";g.shadowBlur=18;g.fillStyle="#fde047";g.beginPath();g.arc(w/2,h/2,11,0,7);g.fill();g.shadowBlur=0;g.fillStyle="#111827";g.textAlign="center";g.textBaseline="middle";g.font="bold 11px system-ui";g.fillText(label,w/2,h/2)}
const cards=N.slice(20,30).map((name,i)=>{const z=21+i,c=config(z,0),el=document.createElement("div"),box=(o,m)=>`<span class="orb">${o} ${Array.from({length:m},(_,j)=>`<i>${j<c[o]?"↑":""}${j<c[o]-m?"↓":""}</i>`).join("")}</span>`;
el.className="card";el.innerHTML=`<h3>${z}. ${name} (${S[z-1]})</h3><canvas></canvas><b>[Ar] 3d${sup(c["3d"])} 4s${sup(c["4s"])}</b><br><small>Shells: 2, 8, ${8+c["3d"]}, ${c["4s"]}</small><div>${box("3d",5)}${box("4s",1)}</div><button>Bade view mein dekho</button>`;$("gal").append(el);
const o={cv:el.querySelector("canvas"),sh:[2,8,8+c["3d"],c["4s"]],s:S[z-1],y:.6,p:.5,d:null};o.cv.style.touchAction="pan-y";
o.cv.onpointerdown=e=>{o.d=e;o.cv.setPointerCapture(e.pointerId)};o.cv.onpointerup=o.cv.onpointercancel=()=>o.d=null;o.cv.onpointermove=e=>{if(o.d){o.y+=(e.clientX-o.d.clientX)/80;o.p+=(e.clientY-o.d.clientY)/80;o.d=e}};
el.querySelector("button").onclick=()=>{$("q").value=name;$("ion").value=0;$("mode").value="bohr";show();$("c").scrollIntoView({block:"center"})};return o});
function spin(){cards.forEach(o=>{const w=o.cv.width=o.cv.clientWidth,h=o.cv.height=o.cv.clientHeight;atom(o.cv.getContext("2d"),w,h,o.sh,o.y,o.p,Math.min(w,h)/340,t,o.s);if(!still&&!o.d)o.y+=.004});requestAnimationFrame(spin)}spin();
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
[["3d series (d-block)",R(21,30)],["4d series (d-block)",R(39,48)],["5d series (d-block)",[57,...R(72,80)]],["6d series (d-block)",[89,...R(104,112)]],["Lanthanoids (4f)",R(58,71)],["Actinoids (5f)",R(90,103)]].forEach(([head,list])=>{const h=document.createElement("h3"),d=document.createElement("div");h.textContent=head;d.className="chips";
list.forEach(z=>{const b=document.createElement("button");b.textContent=`${z} ${N[z-1]} (${S[z-1]})`;b.onclick=()=>{$("q").value=N[z-1];$("ion").value=0;$("mode").value="bohr";show();$("out").scrollIntoView({block:"start"})};d.append(b)});$("nm").append(h,d)});
let right=0,done=0;
const Q=[["Cr (Z = 24) ki sahi configuration?",["[Ar] 3d⁵ 4s¹","[Ar] 3d⁴ 4s²","[Ar] 3d⁶"],"Half-filled d subshell extra stable hota hai."],
["Inmein se transition element kaun nahi hai?",["Zn","Cu","Sc"],"Zn aur Zn²⁺ dono mein d¹⁰ hai."],
["3d series mein sabse zyada oxidation states kaun dikhata hai?",["Mn","Sc","Ni"],"Mn +2 se +7 tak dikhata hai."],
["Fe³⁺ mein kitne unpaired electrons hain?",["5","4","3"],"Fe³⁺ = 3d⁵."],
["Acidic medium mein KMnO₄, Mn ko kis state tak reduce karta hai?",["+2","+4","+6"],"MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O."],
["Acidic medium mein chromate ka rang kaisa ho jaata hai?",["Orange","Green","Colourless"],"CrO₄²⁻ (yellow) se Cr₂O₇²⁻ (orange) banta hai."],
["Lanthanoid contraction ka main reason?",["4f electrons ki kamzor shielding","5d electrons ki strong shielding","Nuclear charge ka ghatna"],"Effective nuclear charge badhta jaata hai."],
["Lanthanoids ki sabse common oxidation state?",["+3","+2","+4"],"+2 aur +4 sirf kuch elements mein milti hain."]];
Q.forEach(([q,opts,why],i)=>{const d=document.createElement("div"),r=document.createElement("div"),p=document.createElement("p");d.className="box";r.className="chips";d.innerHTML=`<b>${i+1}. ${q}</b>`;
opts.map((o,j)=>[o,j]).sort(()=>Math.random()-.5).forEach(([o,j])=>{const b=document.createElement("button");b.textContent=o;b.onclick=()=>{if(p.textContent)return;done++;if(!j)right++;b.textContent=(j?"✗ ":"✓ ")+o;p.textContent=(j?`Galat. Sahi jawab: ${opts[0]}. `:"Sahi! ")+why;$("score").textContent=`Score: ${right}/${done} (${Q.length} mein se)`};r.append(b)});
d.append(r,p);$("qz").append(d)});
[["Acidic KMnO₄ + Fe²⁺","MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O"],
["Acidic KMnO₄ + oxalate ion","2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O"],
["Acidic KMnO₄ + I⁻","2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O"],
["Neutral / faintly alkaline KMnO₄ + I⁻","2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻"],
["Acidic K₂Cr₂O₇ + Fe²⁺","Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O"],
["Acidic K₂Cr₂O₇ + H₂S","Cr₂O₇²⁻ + 3H₂S + 8H⁺ → 2Cr³⁺ + 3S + 7H₂O"],
["Numerical: Ni²⁺ (Z = 28) ka spin-only magnetic moment?","3d⁸, unpaired n = 2. μ = √(2×4) = 2.83 BM"],
["Numerical: Cr³⁺ (Z = 24) ka magnetic moment?","3d³, n = 3. μ = √15 = 3.87 BM"],
["Numerical: kisi ion ka μ = 4.90 BM hai. Unpaired electrons kitne?","√(n(n+2)) = 4.90, to n(n+2) = 24, isliye n = 4"]
].forEach(([a,b])=>{const d=document.createElement("details");d.innerHTML=`<summary>${a}</summary><p>${b}</p>`;$("pr").append(d)});
if(hasCurtain){let seen;try{seen=sessionStorage.getItem("started")}catch(e){}
if(seen)$("curtain").remove();else{const behind=document.querySelectorAll("header,main,footer");behind.forEach(e=>e.inert=true);$("start").focus();
$("start").onclick=()=>{try{sessionStorage.setItem("started","1")}catch(e){}$("curtain").classList.add("open");behind.forEach(e=>e.inert=false);setTimeout(()=>$("curtain").remove(),1500)}}}
if(hasFinder){const el=new URLSearchParams(location.search).get("el");if(el){$("q").value=el;show()}}
else document.addEventListener("click",e=>{const b=e.target.closest("#nm button,.card button");if(!b)return;e.stopPropagation();const card=b.closest(".card");location.href="finder.html?el="+(card?card.querySelector("h3"):b).textContent.split(" ")[1]},true);
