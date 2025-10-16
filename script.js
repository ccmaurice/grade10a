document.addEventListener('DOMContentLoaded', function() {
	// set year
	const yearEl = document.getElementById('year');
	if(yearEl) yearEl.textContent = new Date().getFullYear();

	// mobile nav toggle
	const navToggle = document.querySelector('.nav-toggle');
	const siteNav = document.querySelector('.site-nav');
	if(navToggle && siteNav){
		navToggle.addEventListener('click', ()=>{
			const visible = siteNav.style.display === 'block';
			siteNav.style.display = visible ? 'none' : 'block';
		});
	}

	// smooth scroll for anchor links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', function(e){
			const targetId = this.getAttribute('href').slice(1);
			const target = document.getElementById(targetId);
			if(target){
				e.preventDefault();
				target.scrollIntoView({behavior:'smooth',block:'start'});
				// close mobile nav
				if(siteNav && window.innerWidth <= 800) siteNav.style.display = 'none';
			}
		});
	});

	// animate skill bars when they enter view
	const bars = document.querySelectorAll('.bar');
	const obs = new IntersectionObserver(entries=>{
		entries.forEach(entry=>{
			if(entry.isIntersecting){
				const bar = entry.target;
				const val = bar.getAttribute('data-value') || bar.dataset.value || 70;
				const fill = bar.querySelector('.fill');
				if(fill){
					fill.style.width = val + '%';
				}
				obs.unobserve(bar);
			}
		});
	},{threshold:0.3});
	bars.forEach(b=>obs.observe(b));

	// gallery lightbox
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = lightbox && lightbox.querySelector('img');
	const closeBtn = lightbox && lightbox.querySelector('.lightbox-close');
	document.querySelectorAll('.gallery-grid img').forEach(img=>{
		img.addEventListener('click', ()=>{
			const full = img.dataset.full || img.src;
			if(lightbox && lightboxImg){
				lightboxImg.src = full;
				lightbox.style.display = 'flex';
				lightbox.setAttribute('aria-hidden','false');
			}
		});
	});
	if(closeBtn && lightbox){
		closeBtn.addEventListener('click', ()=>{ lightbox.style.display='none'; lightbox.setAttribute('aria-hidden','true'); });
		lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) { lightbox.style.display='none'; lightbox.setAttribute('aria-hidden','true'); } });
	}

	// contact form basic handler (no network calls)
	const form = document.getElementById('contactForm');
	if(form){
		form.addEventListener('submit', (e)=>{
			e.preventDefault();
			const name = form.elements['name'].value.trim();
			const email = form.elements['email'].value.trim();
			const message = form.elements['message'].value.trim();
			if(!name || !email || !message){
				alert('Please complete all fields before sending.');
				return;
			}
			// simulate send
			alert('Thanks, ' + name + '! Your message was received. (Demo only)');
			form.reset();
		});
	}
});
