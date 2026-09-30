// Chain-reaction canvas engine: transparent, calm density, no additive blow-out. Client-only; static frame under prefers-reduced-motion.
const REDUCED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function ChainNet(canvas, opts){
  const o = Object.assign({seed:1, accent:[255,138,61], hot:[255,176,102], mini:false}, opts);
  let W=0,H=0,dpr=1,nodes=[],edges=[],adj=[],pulses=[],raf=0,running=false,lastT=0,nextFire=0,fires=0;
  const rnd = mulberry32(o.seed);
  const ctx = canvas.getContext("2d");
  const A=o.accent, HOT=o.hot;
  const col=(rgb,a)=>`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;

  function build(){
    const r = canvas.getBoundingClientRect();
    if(r.width<10||r.height<10) return false;
    dpr = Math.min(devicePixelRatio||1, 2);
    W=r.width; H=r.height;
    canvas.width=W*dpr; canvas.height=H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    nodes=[];edges=[];adj=[];pulses=[];
    const target = o.mini ? 12 : Math.max(22, Math.min(64, Math.round(W*H/30000)));
    const cols = Math.max(3, Math.round(Math.sqrt(target*W/H)));
    const rows = Math.max(3, Math.round(target/cols));
    const cw=W/cols, ch=H/rows;
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      nodes.push({x:(x+0.5)*cw+(rnd()-0.5)*cw*0.85, y:(y+0.5)*ch+(rnd()-0.5)*ch*0.85, glow:0});
    }
    adj=nodes.map(()=>[]);
    const seen=new Set();
    nodes.forEach((n,i)=>{
      const near=nodes.map((m,j)=>({j,d:(n.x-m.x)**2+(n.y-m.y)**2}))
        .filter(e=>e.j!==i).sort((a,b)=>a.d-b.d).slice(0,2+Math.floor(rnd()*2));
      near.forEach(e=>{
        const k=Math.min(i,e.j)+"-"+Math.max(i,e.j);
        if(seen.has(k))return; seen.add(k);
        const id=edges.length;
        edges.push({a:i,b:e.j,len:Math.sqrt(e.d)});
        adj[i].push(id); adj[e.j].push(id);
      });
    });
    ctx.clearRect(0,0,W,H);
    return true;
  }

  function fire(i,gen,fromEdge){
    nodes[i].glow=1; if(gen===0) fires++;
    if(gen> (o.mini?3:4)) return;
    const cap = o.mini?18:90;
    adj[i].forEach(eid=>{
      if(eid===fromEdge||pulses.length>=cap) return;
      if(rnd()>0.6 && gen>0) return;
      const e=edges[eid];
      pulses.push({e:eid, from:i, t:0, sp:(o.mini?55:90)/e.len*(0.7+rnd()*0.6), gen});
    });
  }

  function step(dt){
    for(let i=pulses.length-1;i>=0;i--){
      const p=pulses[i]; p.t+=p.sp*dt;
      if(p.t>=1){
        const e=edges[p.e];
        const dest = e.a===p.from ? e.b : e.a;
        pulses.splice(i,1);
        fire(dest,p.gen+1,p.e);
      }
    }
    nodes.forEach(n=>{ if(n.glow>0) n.glow=Math.max(0,n.glow-dt*1.4); });
  }

  function draw(){
    ctx.globalCompositeOperation="destination-out";
    ctx.fillStyle="rgba(0,0,0,0.22)";
    ctx.fillRect(0,0,W,H);
    ctx.lineWidth=1;
    ctx.strokeStyle=col(A, o.mini?0.10:0.07);
    ctx.globalCompositeOperation="source-over";
    ctx.beginPath();
    edges.forEach(e=>{ctx.moveTo(nodes[e.a].x,nodes[e.a].y);ctx.lineTo(nodes[e.b].x,nodes[e.b].y)});
    ctx.stroke();
    nodes.forEach(n=>{
      if(n.glow>0.02){
        ctx.fillStyle=col(A, n.glow*0.14);
        ctx.beginPath();ctx.arc(n.x,n.y,4+5*n.glow,0,7);ctx.fill();
        ctx.fillStyle=col(HOT, 0.3+0.6*n.glow);
        ctx.beginPath();ctx.arc(n.x,n.y,1.2+1.1*n.glow,0,7);ctx.fill();
      } else {
        ctx.fillStyle=col(A,0.28);
        ctx.beginPath();ctx.arc(n.x,n.y,1.1,0,7);ctx.fill();
      }
    });
    pulses.forEach(p=>{
      const e=edges[p.e],a=nodes[e.a===p.from?e.a:e.b],b=nodes[e.a===p.from?e.b:e.a];
      const x=a.x+(b.x-a.x)*p.t, y=a.y+(b.y-a.y)*p.t;
      ctx.fillStyle=col(HOT,0.9);
      ctx.beginPath();ctx.arc(x,y,1.5,0,7);ctx.fill();
      ctx.fillStyle=col(A,0.18);
      ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill();
    });
  }

  function loop(t){
    if(!running) return;
    const dt=Math.min(0.05,(t-lastT)/1000||0.016); lastT=t;
    if(t>nextFire){
      fire(Math.floor(rnd()*nodes.length),0,-1);
      nextFire=t+(o.mini?3200:2200)+rnd()*2400;
    }
    step(dt); draw();
    raf=requestAnimationFrame(loop);
  }

  function staticFrame(){
    ctx.clearRect(0,0,W,H);
    for(let k=0;k<3;k++) fire(Math.floor(rnd()*nodes.length),0,-1);
    pulses.forEach(p=>p.t=rnd());
    draw();
  }

  return {
    start(){
      if(running) return;
      if(!build()) return;
      if(REDUCED){ staticFrame(); return; }
      running=true; lastT=performance.now(); nextFire=0;
      fire(Math.floor(rnd()*nodes.length),0,-1);
      raf=requestAnimationFrame(loop);
    },
    stop(){ running=false; cancelAnimationFrame(raf); },
    stats(){ return {nodes:nodes.length, pulses:pulses.length, fires, cap:o.mini?18:90}; },
    rebuild(){
      const was=running; this.stop();
      if(REDUCED){ if(build()) staticFrame(); }
      else if(was) this.start();
    }
  };
}

