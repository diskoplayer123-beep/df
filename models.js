const views=[];
function card(parent,title,paint,btn){const el=document.createElement("div");el.className="card";el.innerHTML=`<h3>${title}</h3><canvas></canvas>${btn?"<button>Config dekho</button>":""}`;parent.append(el);
const v={cv:el.querySelector("canvas"),y:.6,p:.5,d:null,paint};views.push(v);const c=v.cv;
c.onpointerdown=e=>{v.d=e;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>v.d=null;
c.onpointermove=e=>{if(v.d){v.y+=(e.clientX-v.d.clientX)/80;v.p+=(e.clientY-v.d.clientY)/80;v.d=e}}}
["d_xy","d_yz","d_xz","d_x²−y²","d_z²"].forEach((n,m)=>card(document.getElementById("orbs"),n,(g,w,h,v)=>{for(let i=0;i<900;i++){const u=1-2*(i+.5)/900,a=i*2.39996,q=Math.sqrt(1-u*u),x=q*Math.cos(a),y=q*Math.sin(a),z=u;
const f=[2*x*y,2*y*z,2*x*z,x*x-y*y,(3*z*z-1)/2][m],R=85*f*f,X=x*R,Y=z*R,Z=y*R,A=X*Math.cos(v.y)+Z*Math.sin(v.y),B=Z*Math.cos(v.y)-X*Math.sin(v.y);
g.fillStyle=f>0?"#7dd3fc":"#fb923c";g.beginPath();g.arc(w/2+A,h/2-(Y*Math.cos(v.p)-B*Math.sin(v.p)),1.6,0,7);g.fill()}}));
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
[["3d series",range(21,30)],["4d series",range(39,48)],["5d series",[57,...range(72,80)]],["6d series",[89,...range(104,112)]],["Lanthanoids",range(58,71)],["Actinoids",range(90,103)]].forEach(([head,list])=>{const h=document.createElement("h3"),grid=document.createElement("div");h.textContent=head;grid.className="grid3";document.getElementById("m3d").append(h,grid);
list.forEach(z=>{const c=config(z,0),sh=[0,0,0,0,0,0,0];for(const o in c)sh[o[0]-1]+=c[o];const shells=sh.filter(Boolean);
card(grid,`${z}. ${N[z-1]} (${S[z-1]})`,(g,w,ht,v)=>atom(g,w,ht,shells,v.y,v.p,Math.min(w,ht)/340,t,S[z-1]),true)})});
(function loop(){views.forEach(v=>{const r=v.cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const w=v.cv.width=v.cv.clientWidth,h=v.cv.height=v.cv.clientHeight;v.paint(v.cv.getContext("2d"),w,h,v);if(!still&&!v.d)v.y+=.004});requestAnimationFrame(loop)})();
