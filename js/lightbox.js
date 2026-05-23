document.addEventListener('DOMContentLoaded', () => {
  initLightbox();
});

function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxContent = document.querySelector('.lightbox-content');

  if (!lightbox || galleryItems.length === 0) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.querySelector('h4').textContent;
      const desc = item.querySelector('p').textContent;
      const imgPath = item.getAttribute('data-img');
      const placeholderClass = item.getAttribute('data-placeholder');

      // Clear previous content
      lightboxContent.innerHTML = '';

      // Create modal container
      const detailsContainer = document.createElement('div');
      detailsContainer.style.display = 'grid';
      detailsContainer.style.gridTemplateColumns = '1fr';
      detailsContainer.style.gap = '20px';
      detailsContainer.style.width = '100%';
      detailsContainer.style.padding = '30px';
      detailsContainer.className = 'glass-panel';
      detailsContainer.style.maxWidth = '550px';

      // Inner Image or CSS Pattern
      const visualEl = document.createElement('div');
      visualEl.style.width = '100%';
      visualEl.style.height = '240px';
      visualEl.style.borderRadius = '12px';
      visualEl.style.overflow = 'hidden';

      if (imgPath) {
        const img = document.createElement('img');
        img.src = imgPath;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        visualEl.appendChild(img);
      } else {
        // Fallback to CSS pattern matching the card
        visualEl.className = `gallery-img-placeholder ${placeholderClass}`;
        
        // Add a micro-structural grid pattern visually
        const label = document.createElement('span');
        label.textContent = 'Microstructure Visual';
        label.style.fontFamily = 'Outfit';
        label.style.textTransform = 'uppercase';
        label.style.fontSize = '0.75rem';
        label.style.letterSpacing = '0.1em';
        label.style.color = 'rgba(255,255,255,0.4)';
        visualEl.style.display = 'flex';
        visualEl.style.alignItems = 'center';
        visualEl.style.justifyContent = 'center';
        visualEl.appendChild(label);
      }

      // Title & Text
      const textContainer = document.createElement('div');
      
      const titleEl = document.createElement('h3');
      titleEl.textContent = title;
      titleEl.style.marginBottom = '10px';
      titleEl.style.fontSize = '1.5rem';

      const descEl = document.createElement('p');
      descEl.textContent = desc;
      descEl.style.color = '#94a3b8';
      descEl.style.fontSize = '0.95rem';
      descEl.style.marginBottom = '20px';

      // Technical Specs
      const specsList = document.createElement('ul');
      specsList.style.listStyle = 'none';
      specsList.style.display = 'grid';
      specsList.style.gridTemplateColumns = '1fr 1fr';
      specsList.style.gap = '10px';
      specsList.style.borderTop = '1px solid rgba(255,255,255,0.08)';
      specsList.style.paddingTop = '15px';

      const specs = getSpecsForItem(title);
      specs.forEach(spec => {
        const specItem = document.createElement('li');
        specItem.style.fontSize = '0.85rem';
        specItem.style.color = '#cbd5e1';
        specItem.innerHTML = `<span style="color: #ea1826;">•</span> ${spec}`;
        specsList.appendChild(specItem);
      });

      textContainer.appendChild(titleEl);
      textContainer.appendChild(descEl);
      textContainer.appendChild(specsList);

      detailsContainer.appendChild(visualEl);
      detailsContainer.appendChild(textContainer);
      lightboxContent.appendChild(detailsContainer);

      // Open Lightbox
      lightbox.classList.add('active');
    });
  });

  // Close Lightbox Click Event
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard Close Event (Escape)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
  }

  // Specifications database for lightboxes
  function getSpecsForItem(itemTitle) {
    if (itemTitle.includes('Gloss Red') || itemTitle.includes('Custom Rim')) {
      return ['Gloss: 85%+', 'Cure Temp: 200°C', 'Impact: 160 in-lb', 'Thickness: 75 microns'];
    } else if (itemTitle.includes('Matte Sandblast') || itemTitle.includes('Surface Prep')) {
      return ['Profile: 50 microns', 'Media: Alum Oxide', 'Standard: SSPC-SP10', 'Cleanliness: Near White'];
    } else if (itemTitle.includes('Industrial Painting') || itemTitle.includes('Gigantic Girder')) {
      return ['System: Epoxy/Poly', 'Environment: C5-I', 'DFT: 250 microns', 'Adhesion: 5 MPa'];
    } else if (itemTitle.includes('Textured Finish')) {
      return ['Gloss: Matte 5%', 'Cure Temp: 190°C', 'Hardness: 2H pencil', 'Thickness: 90 microns'];
    }
    return ['Certified Materials', 'Durable Adhesion', 'Anti-Corrosive', 'Quality Inspected'];
  }
}
