
const m=document.querySelector('.menu');if(m)m.onclick=()=>document.querySelector('.links').classList.toggle('open');
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.project').forEach(p=>p.hidden=!(b.dataset.filter==='all'||p.dataset.cat===b.dataset.filter))});
const enquiryForm = document.querySelector('#enquiry');
if (enquiryForm) {
  const submitButton = enquiryForm.querySelector('[type="submit"]');
  const status = enquiryForm.querySelector('.enquiry-status');

  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    status.classList.remove('is-error');
    status.textContent = 'Sending enquiry...';

    try {
      const formData = new FormData(enquiryForm);
      formData.set('replyto', formData.get('email'));

      const response = await fetch(enquiryForm.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(formData)),
        redirect: 'error',
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        throw new Error('Web3Forms did not confirm submission');
      }

      enquiryForm.reset();
      status.textContent = 'Thank you for your enquiry. Our team will get back to you shortly.';
    } catch {
      status.classList.add('is-error');
      status.textContent = 'Unable to submit your enquiry. Please try again or contact us at contact@brownsberg.com.';
    } finally {
      submitButton.disabled = false;
    }
  });
}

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
