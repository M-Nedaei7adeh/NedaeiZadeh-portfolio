
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if(navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

/*SMOOTH SCROLLING FOR INTERNAL LINKS OR LINKS TO THE SAME PAGE*/
document.querySelectorAll('a').forEach(a => {
  const href = a.getAttribute('href') || '';
  if(href.startsWith('#') && href.length > 1) {
    const target = document.querySelector(href);
    if(target) {
      a.addEventListener('click', function(ev){
        ev.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      });
    }
  }
});

/*SCROLL-TO-TOP BUTTON*/
const scrollBtn = document.createElement('button');
scrollBtn.id = 'scrollTopBtn';
scrollBtn.setAttribute('aria-label','Back to with');
scrollBtn.textContent = '↑';
document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
  if(window.scrollY > 300) scrollBtn.style.display = 'block';
  else scrollBtn.style.display = 'none';
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({top:0, behavior:'smooth'});
});

/*SIMPLE ANIMATION WHEN ELEMENTS ENTER (SCROLL REVEAL STYLE)*/

const revealElems = document.querySelectorAll('.card, .project-card');
const revealOnScroll = () => {
  const vh = window.innerHeight;
  revealElems.forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.top < vh - 60) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
    } else {
      el.style.opacity = 0;
      el.style.transform = 'translateY(12px)';
    }
  });
};
window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

/*CONTACT FORM: SIMULATED SUBMISSION*/
function handleContact(ev) {
  ev.preventDefault();
  const name = document.getElementById('name')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const msg = document.getElementById('message')?.value || '';
  if(!name || !email || !msg) {
    alert('Please complete all fields.');
    return;
  }
  alert('MESSAGE SENT SUCCESSFULLY, THANK YOU.' + name);
  document.getElementById('contactForm').reset();
}
