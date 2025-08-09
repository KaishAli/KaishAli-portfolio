/* typing effect (simple) */
const roles = [
  "Frontend Developer",
  "ReactJS Specialist",
  "Material-UI Enthusiast",
  "Performance-focused UI Engineer"
];
const typedEl = document.getElementById('typed');
const cursor = document.querySelector('.cursor');
let iRole=0, iChar=0, forward=true;

function tick(){
  const role = roles[iRole];
  if(forward){
    iChar++;
    if(iChar>role.length){ forward=false; setTimeout(tick,800); return; }
  } else {
    iChar--;
    if(iChar===0){ forward=true; iRole=(iRole+1)%roles.length; setTimeout(tick,200); return; }
  }
  typedEl.textContent = role.slice(0,iChar);
  setTimeout(tick, forward?80:45);
}
tick();

/* floating skill animation (gentle) */
document.querySelectorAll('.floating-skills li').forEach((el, idx)=>{
  const baseX = parseFloat(getComputedStyle(el).getPropertyValue('--x')) || 0;
  const baseY = parseFloat(getComputedStyle(el).getPropertyValue('--y')) || 0;
  let t = Math.random()*100;
  function float(){
    t += 0.008 + Math.random()*0.006;
    const x = baseX + Math.sin(t*1.2+idx)*8;
    const y = baseY + Math.cos(t*0.9+idx)*6;
    el.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(float);
  }
  float();
});

/* reveal on scroll */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, {threshold:0.15});
reveals.forEach(r=>io.observe(r));

/* small nav/menu behaviour for mobile */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav nav');
menuBtn?.addEventListener('click', ()=> navLinks.classList.toggle('open'));
