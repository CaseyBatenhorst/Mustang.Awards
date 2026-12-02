/* ===== Mustang Awards 2027 — shared scripts (sparkles, scroll reveal, countdown) ===== */

/* ---------- 1. Gold sparkle particles ---------- */
(function sparkles(){
  const c = document.getElementById('sparkles');
  if(!c) return;
  const ctx = c.getContext('2d');
  let w, h, parts = [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){ w = c.width = innerWidth * devicePixelRatio; h = c.height = innerHeight * devicePixelRatio; }
  function make(){
    return {
      x: Math.random()*w, y: h + Math.random()*h*0.5,
      r: (Math.random()*2.2 + .4) * devicePixelRatio,
      vy: (Math.random()*.45 + .15) * devicePixelRatio,
      vx: (Math.random()-.5) * .25 * devicePixelRatio,
      a: Math.random()*.6 + .25, tw: Math.random()*Math.PI*2,
      bokeh: Math.random() < .12
    };
  }
  size(); addEventListener('resize', size);
  const count = innerWidth < 700 ? 45 : 90;
  for(let i=0;i<count;i++){ const p = make(); p.y = Math.random()*h; parts.push(p); }
  function frame(){
    ctx.clearRect(0,0,w,h);
    for(const p of parts){
      p.y -= p.vy; p.x += p.vx; p.tw += .04;
      if(p.y < -20) Object.assign(p, make());
      const alpha = p.a * (.6 + .4*Math.sin(p.tw));
      const rad = p.bokeh ? p.r*5 : p.r;
      const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,rad*2);
      g.addColorStop(0, `rgba(255,217,138,${alpha})`);
      g.addColorStop(.4, `rgba(230,181,90,${alpha*(p.bokeh?.35:.6)})`);
      g.addColorStop(1, 'rgba(230,181,90,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x,p.y,rad*2,0,Math.PI*2); ctx.fill();
    }
    if(!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

/* ---------- 2. Reveal sections on scroll ---------- */
(function reveal(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.15});
  els.forEach(el => io.observe(el));
})();

/* ---------- 3. Live countdown to the ceremony (5:00 PM Central, May 7, 2027) ---------- */
(function countdown(){
  const box = document.getElementById('countdown');
  if(!box) return;
  const target = new Date('2027-05-07T17:00:00-05:00').getTime();
  const ids = ['days','hours','mins','secs'];
  const prev = {};
  function tick(){
    let diff = Math.max(0, target - Date.now());
    const vals = {
      days: Math.floor(diff/864e5),
      hours: Math.floor(diff/36e5)%24,
      mins: Math.floor(diff/6e4)%60,
      secs: Math.floor(diff/1e3)%60
    };
    ids.forEach(k => {
      const el = document.getElementById(k);
      const v = String(vals[k]).padStart(2,'0');
      if(prev[k] !== v){ el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); prev[k] = v; }
    });
    if(diff === 0){ document.getElementById('cd-note').textContent = 'The Mustang Awards are happening now!'; }
  }
  tick(); setInterval(tick, 1000);
})();
