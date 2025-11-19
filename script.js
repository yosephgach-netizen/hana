// script.js — interactions

// simple nav toggle for mobile
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if(toggle){
  toggle.addEventListener('click', ()=>{
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });
}

// form handling (demo-only)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form && form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  // pretend to send
  formMsg.textContent = 'Sending...';
  setTimeout(()=>{
    formMsg.textContent = 'Thanks — your message was sent (demo).';
    form.reset();
  },900);
});

// project previews
const projects = document.querySelectorAll('.project');
projects.forEach(p => {
  p.addEventListener('click', ()=>{
    const title = p.dataset.title;
    const desc = p.dataset.desc;
    // small modal quick preview
    showQuickModal(title, desc);
  });
});

function showQuickModal(title, desc){
  const modal = document.createElement('div');
  modal.className = 'quick-modal';
  modal.innerHTML = \n    <div class="qm-inner">\n      <button class="qm-close" aria-label="Close">✕</button>\n      <h3>${title}</h3>\n      <p>${desc}</p>\n      <a class="btn" href="#">Open Project</a>\n    </div>;
  document.body.appendChild(modal);
  setTimeout(()=>modal.classList.add('open'),20);
  modal.querySelector('.qm-close').addEventListener('click', ()=>{modal.classList.remove('open');setTimeout(()=>modal.remove(),300)});
}

// set footer year
document.getElementById('year').textContent = new Date().getFullYear();

/* quick-modal style injection so user can copy single files easily */
const css = 
.quick-modal{position:fixed;inset:0;background:linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.65));display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:all .25s ease}
.quick-modal.open{opacity:1;pointer-events:auto}
.qm-inner{background:linear-gradient(180deg, rgba(18,6,30,0.9), rgba(22,6,38,0.95));padding:1.4rem;border-radius:12px;max-width:420px;color:var(--text);box-shadow:0 20px 60px rgba(0,0,0,0.6)}
.qm-close{position:absolute;right:18px;top:18px;background:transparent;border:0;color:var(--text);font-size:1.1rem}
;
const style = document.createElement('style');style.appendChild(document.createTextNode(css));document.head.appendChild(style);