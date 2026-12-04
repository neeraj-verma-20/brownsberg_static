
const m=document.querySelector('.menu');if(m)m.onclick=()=>document.querySelector('.links').classList.toggle('open');
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.project').forEach(p=>p.hidden=!(b.dataset.filter==='all'||p.dataset.cat===b.dataset.filter))});
const f=document.querySelector('#enquiry');if(f)f.onsubmit=e=>{e.preventDefault();const email=f.dataset.email;if(email==='YOUR_BUSINESS_EMAIL'){alert('Configure Brownsberg official enquiry email in contact.html before publishing.');return;}const d=new FormData(f);const body=[...d.entries()].map(([k,v])=>k+': '+v).join('\\n');location.href='mailto:'+email+'?subject='+encodeURIComponent('Brownsberg project enquiry')+'&body='+encodeURIComponent(body)};

const heroVideo = document.querySelector('.heroVideo video');
if (heroVideo) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const showPlaceholder = () => heroVideo.classList.remove('is-playing');

  heroVideo.addEventListener('playing', () => {
    if (!motionPreference.matches) heroVideo.classList.add('is-playing');
  });
  heroVideo.addEventListener('pause', showPlaceholder);
  heroVideo.addEventListener('error', showPlaceholder);
  heroVideo.addEventListener('emptied', showPlaceholder);

  function updateHeroPlayback() {
    if (motionPreference.matches) {
      heroVideo.pause();
      showPlaceholder();
      return;
    }

    if (!heroVideo.hasAttribute('src')) heroVideo.src = heroVideo.dataset.src;
    heroVideo.play().catch(showPlaceholder);
  }

  motionPreference.addEventListener('change', updateHeroPlayback);
  updateHeroPlayback();
}
