/* ================================================
   SCRIPT.JS — Site éducatif : El Haouaria
   JavaScript simple et commenté pour lycéens
   ================================================ */

/* ----------------------------------------
   1. MENU HAMBURGER (MOBILE)
   Ouvre et ferme le menu sur téléphone
---------------------------------------- */

// On sélectionne les éléments HTML par leur id
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Quand on clique sur le bouton hamburger...
hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active').toString());
});

// Fermer le menu quand on clique sur un lien
// (important sur mobile pour une bonne expérience)
const navItems = navLinks.querySelectorAll('a');

navItems.forEach(function(item) {
  item.addEventListener('click', function() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});


/* ----------------------------------------
   2. BOUTON "RETOUR EN HAUT"
   Apparaît quand on fait défiler la page
---------------------------------------- */

const backToTopBtn = document.getElementById('backToTop');

// Écouter le défilement de la page
window.addEventListener('scroll', function() {
  // Si on a défilé plus de 300px vers le bas...
  if (window.scrollY > 300) {
    // On affiche le bouton
    backToTopBtn.classList.add('visible');
  } else {
    // Sinon on le cache
    backToTopBtn.classList.remove('visible');
  }
});

// Quand on clique sur le bouton "retour en haut"
backToTopBtn.addEventListener('click', function() {
  // Remonter en douceur tout en haut de la page
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


/* ----------------------------------------
   3. ANIMATION D'APPARITION AU DÉFILEMENT
   Les éléments apparaissent en douceur
   quand ils arrivent dans la vue
---------------------------------------- */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sélectionner tous les éléments à animer
const animatedElements = document.querySelectorAll(
  '.card, .nature-card, .fact-card, .gallery-item, .festival-card, .food-card, .timeline-content, .stat-item'
);

// Créer un observateur d'intersection
// (il surveille quand un élément entre dans l'écran)
const observer = new IntersectionObserver(
  function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        // L'élément est visible : on ajoute la classe d'animation
        entry.target.classList.add('animate-in');
        // On arrête d'observer cet élément (animation une seule fois)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15, // Déclenche quand 15% de l'élément est visible
    rootMargin: '0px 0px -50px 0px'
  }
);

// Préparer les éléments (cachés au départ, sauf si reduced motion)
animatedElements.forEach(function(el) {
  if (!prefersReducedMotion) {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  }
  observer.observe(el);
});


/* ----------------------------------------
   4. DÉLAI D'ANIMATION EN CASCADE
   Les cartes apparaissent l'une après l'autre
---------------------------------------- */

// Pour les grilles de cartes (plages, faits, cuisine, stats)
const cardGroups = document.querySelectorAll(
  '.cards-grid, .facts-grid, .nature-grid, .gallery-grid, .food-grid, .stats-grid'
);

cardGroups.forEach(function(group) {
  const children = group.children;
  // Chaque enfant reçoit un délai légèrement plus grand
  Array.from(children).forEach(function(child, index) {
    child.style.transitionDelay = (index * 0.1) + 's';
  });
});


/* ----------------------------------------
   5. EFFET DE SURVOL SUR LES CARTES DE FAITS
   Petite rotation amusante au survol
---------------------------------------- */

const factCards = document.querySelectorAll('.fact-card');

factCards.forEach(function(card) {
  // Au survol (entrée)
  card.addEventListener('mouseenter', function() {
    // Rotation légère aléatoire entre -2 et +2 degrés
    const rotation = (Math.random() * 4 - 2).toFixed(1);
    card.style.transform = 'translateY(-6px) rotate(' + rotation + 'deg)';
  });

  // Au survol (sortie)
  card.addEventListener('mouseleave', function() {
    card.style.transform = '';
  });
});


/* ----------------------------------------
   6. AFFICHAGE ACTIF DANS LA NAVBAR
   Surligne le lien de la section visible
---------------------------------------- */

// Toutes les sections avec un id
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function() {
  // Position actuelle de défilement
  const scrollY = window.scrollY;

  sections.forEach(function(section) {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');

    // Si on est dans cette section
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      // Enlever la classe active de tous les liens
      navItems.forEach(function(link) {
        link.classList.remove('nav-active');
      });
      // Ajouter la classe active au bon lien
      const activeLink = document.querySelector(
        '.nav-links a[href="#' + sectionId + '"]'
      );
      if (activeLink) {
        activeLink.classList.add('nav-active');
      }
    }
  });
});



/* ----------------------------------------
   7. CLIC SUR UNE IMAGE DE GALERIE
   Affiche l'image en grand (lightbox simple)
---------------------------------------- */

// Créer la lightbox HTML
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.innerHTML = `
  <div id="lightbox-overlay">
    <img id="lightbox-img" src="" alt="Image agrandie" />
    <button id="lightbox-close">✕ Fermer</button>
  </div>
`;
document.body.appendChild(lightbox);


// Ouvrir la lightbox au clic sur une image de galerie
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightboxImg  = document.getElementById('lightbox-img');
const lightboxEl   = document.getElementById('lightbox');

galleryItems.forEach(function(img) {
  img.style.cursor = 'pointer';
  img.addEventListener('click', function() {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxEl.classList.add('active');
  });
});

// Fermer la lightbox
document.getElementById('lightbox-close').addEventListener('click', function() {
  lightboxEl.classList.remove('active');
});

// Fermer en cliquant en dehors de l'image
lightboxEl.addEventListener('click', function(event) {
  if (event.target === lightboxEl) {
    lightboxEl.classList.remove('active');
  }
});

// Fermer avec la touche Echap
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    lightboxEl.classList.remove('active');
  }
});


/* ----------------------------------------
   8. ÉCRAN DE CHARGEMENT
   Masque le loader quand tout est chargé
---------------------------------------- */
window.addEventListener('load', function() {
  const loader = document.getElementById('loader');
  // On rend le loader transparent en douceur
  loader.style.opacity = '0';
  // Puis on le retire complètement après 0.5s
  setTimeout(function() {
    loader.style.display = 'none';
  }, 500);
});


/* ========================================
   AIDE POUR LES ÉLÈVES :

   Pour modifier les couleurs :
   → Ouvrir style.css et changer les valeurs
     dans la section ":root { ... }"

   Pour changer les images :
   → Ouvrir index.html et remplacer les URLs
     dans les balises <img src="...">

   Pour ajouter une section :
   → Copier une section dans index.html
     et modifier le contenu

   Pour lancer le site :
   → Double-cliquer sur index.html
     ou utiliser Live Server dans VS Code
======================================== */

/* ----------------------------------------
   9. COMPTEURS ANIMÉS (STATISTIQUES)
   Les chiffres comptent de 0 jusqu'à la
   valeur cible quand la section est visible.
---------------------------------------- */
const statNumbers = document.querySelectorAll('.stat-number[data-target]');

const statsObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString('fr-FR') + suffix;
    } else {
      let current = 0;
      const step  = Math.max(1, Math.ceil(target / (2000 / 16)));
      const timer = setInterval(function() {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString('fr-FR') + suffix;
        if (current >= target) clearInterval(timer);
      }, 16);
    }
    statsObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNumbers.forEach(function(el) {
  statsObserver.observe(el);
});


console.log('🌊 Site El Haouaria chargé avec succès !');
console.log('📚 Projet réalisé par des élèves du lycée');
