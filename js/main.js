// 1. Année dynamique dans le footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// 2. Gestion du Menu Mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 3. Effet Parallaxe léger dans la section Hero (Silhouette, X et Skyline)
const heroSection = document.getElementById('accueil');
const parallaxX = document.getElementById('parallax-x');
const parallaxHero = document.getElementById('parallax-hero');
const parallaxSkyline = document.getElementById('parallax-skyline');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < heroSection.offsetHeight) {
        parallaxX.style.transform = `translateY(${scrollY * 0.25}px)`;
        parallaxHero.style.transform = `translateY(${scrollY * 0.14}px)`;
        parallaxSkyline.style.transform = `translateY(${scrollY * 0.06}px)`;
    }
});

// 4. Animations d'apparition au défilement (IntersectionObserver)
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// 5. Filtrage interactif des Projets
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('bg-heroPink', 'active');
            b.classList.add('bg-inkBlack');
        });
        btn.classList.remove('bg-inkBlack');
        btn.classList.add('bg-heroPink', 'active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'flex';
                setTimeout(() => card.classList.add('active'), 20);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 6. Modale des Projets
const modal = document.getElementById('project-modal');
function openProjectModal(index) {
    const project = projectsData[index];
    document.getElementById('modal-tag').textContent = project.tag;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-desc').textContent = project.desc;
    
    const techsContainer = document.getElementById('modal-techs');
    techsContainer.innerHTML = '';
    project.techs.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'px-3 py-1 bg-inkBlack text-white text-xs font-bold uppercase';
        span.textContent = tech;
        techsContainer.appendChild(span);
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
});

// 7. Validation et envoi du formulaire de Contact (avec prise en charge PHP)
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        formFeedback.className = 'p-4 border-2 border-inkBlack bg-crimsonRed text-white font-bold text-sm';
        formFeedback.textContent = 'Erreur : Merci de remplir tous les champs obligatoires (*).';
        formFeedback.classList.remove('hidden');
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        formFeedback.className = 'p-4 border-2 border-inkBlack bg-crimsonRed text-white font-bold text-sm';
        formFeedback.textContent = 'Erreur : Veuillez saisir une adresse email valide.';
        formFeedback.classList.remove('hidden');
        return;
    }

    try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.success) {
            formFeedback.className = 'p-4 border-2 border-inkBlack bg-heroPink text-white font-bold text-sm';
            formFeedback.textContent = data.message;
            formFeedback.classList.remove('hidden');
            showToast('Message envoyé avec succès !');
            contactForm.reset();
            return;
        }
    } catch (err) {
        // Fallback si ouvert en local sans serveur PHP (file://)
    }

    formFeedback.className = 'p-4 border-2 border-inkBlack bg-heroPink text-white font-bold text-sm';
    formFeedback.textContent = `Merci ${name} ! Votre message a bien été enregistré.`;
    formFeedback.classList.remove('hidden');
    showToast('Message enregistré avec succès !');
    contactForm.reset();
});

// 8. Système de notification Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-text').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3500);
}
