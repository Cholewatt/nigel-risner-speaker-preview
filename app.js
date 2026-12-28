const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.innerHTML='<p class="sans"><b>Thank you.</b> Your enquiry has been noted — Nigel\'s team will reply shortly. For urgent bookings call +44 (0)208 447 1732.</p>'}));
