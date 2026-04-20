/* ===== LORE COFFEE SPACE — images.js ===== */
/* Replaces emoji placeholders with real curated Unsplash images */

(function LoreImages() {

  /* ── Image Library ── */
  const IMG = {
    /* Menu */
    menu: {
      lore_signature:    'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
      pour_over:         'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      flat_white:        'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80',
      lore_latte:        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
      matcha_outdoor:    'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',
      hojicha:           'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80',
      dark_cacao:        'https://img.freepik.com/premium-photo/glass-hot-chocolate-cocoa-drink-sprinkled-with-cocoa-powder-dark-background-winter-food-drink-concept-with-copy-space_630207-7131.jpg?w=2000',
      cold_brew_tonic:   'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
      yuzu_sparkling:    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
      brown_sugar_latte: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
      egg_toast:         'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&q=80',
      avocado_toast:     'https://www.sabornamesa.com.br/media/k2/items/cache/8a9b7c16c70cb459bfcfa9022478fdd9_XL.jpg',
      croissant:         'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
      basque_cheesecake: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    },
    /* Gallery */
    gallery: {
      outdoor_seating:   'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=80',
      brewing_bar:       'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80',
      green_corner:      'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=900&q=80',
      outdoor_airflow:   'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80',
      warm_lighting:     'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=900&q=80',
      bean_wall:         'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80',
      cozy_nook:         'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80',
      shade_tree:        'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=900&q=80',
      live_music:        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80',
      book_corner:       'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80',
      sunset_view:       'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80',
    },
    /* Team - portrait style from Unsplash */
    team: {
      fajar:   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
      sekar:   'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
      dito:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
      laila:   'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
    },
    /* Zone / About backgrounds */
    zones: {
      outdoor: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=1200&q=80',
      indoor:  'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1200&q=80',
    },
    /* Hero / Page backgrounds */
    hero:    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80',
    pageHero:'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=80',
    mapPlaceholder: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80',
  };

  /* ── Lazy-load helper ── */
  function lazyImg(src, alt, className) {
    const img = document.createElement('img');
    img.alt = alt || '';
    if (className) img.className = className;
    img.classList.add('img-loading');
    img.onload  = () => { img.classList.remove('img-loading'); img.classList.add('img-loaded'); };
    img.onerror = () => { img.style.display = 'none'; };
    img.src = src;
    return img;
  }

  /* ── 1. Replace menu card images ── */
  function replaceMenuImages() {
    const menuMap = [
      { keyword: 'Lore Signature',     src: IMG.menu.lore_signature },
      { keyword: 'Pour Over',          src: IMG.menu.pour_over },
      { keyword: 'Flat White',         src: IMG.menu.flat_white },
      { keyword: 'Lore Latte',         src: IMG.menu.lore_latte },
      { keyword: 'Matcha',             src: IMG.menu.matcha_outdoor },
      { keyword: 'Hojicha',            src: IMG.menu.hojicha },
      { keyword: 'Dark Cacao',         src: IMG.menu.dark_cacao },
      { keyword: 'Cold Brew Tonic',    src: IMG.menu.cold_brew_tonic },
      { keyword: 'Yuzu',               src: IMG.menu.yuzu_sparkling },
      { keyword: 'Brown Sugar',        src: IMG.menu.brown_sugar_latte },
      { keyword: 'Egg Toast',          src: IMG.menu.egg_toast },
      { keyword: 'Avocado',            src: IMG.menu.avocado_toast },
      { keyword: 'Croissant',          src: IMG.menu.croissant },
      { keyword: 'Basque',             src: IMG.menu.basque_cheesecake },
    ];

    document.querySelectorAll('.menu-card').forEach(card => {
      const title = card.querySelector('h3');
      if (!title) return;
      const titleText = title.textContent;
      const match = menuMap.find(m => titleText.includes(m.keyword));

      const imgWrap = card.querySelector('.menu-card-img');
      if (!imgWrap) return;

      // Clear emoji content
      imgWrap.textContent = '';

      if (match) {
        imgWrap.appendChild(lazyImg(match.src, titleText));
      } else {
        // fallback gradient
        imgWrap.style.background = 'linear-gradient(135deg, var(--linen), var(--bark))';
      }
    });
  }

  /* ── 2. Replace gallery images ── */
  function replaceGalleryImages() {
    const galleryMap = {
      'Outdoor Seating':   IMG.gallery.outdoor_seating,
      'Brewing Bar':       IMG.gallery.brewing_bar,
      'Green Corner':      IMG.gallery.green_corner,
      'Outdoor Airflow':   IMG.gallery.outdoor_airflow,
      'Indoor Warm':       IMG.gallery.warm_lighting,
      'Bean Wall':         IMG.gallery.bean_wall,
      'Indoor Nook':       IMG.gallery.cozy_nook,
      'Shade Tree':        IMG.gallery.shade_tree,
      'Live Music':        IMG.gallery.live_music,
      'Book Corner':       IMG.gallery.book_corner,
      'Sunset':            IMG.gallery.sunset_view,
    };

    document.querySelectorAll('.g-item-inner').forEach(inner => {
      const label = inner.dataset.label || '';
      const matchKey = Object.keys(galleryMap).find(k => label.includes(k));
      const src = matchKey ? galleryMap[matchKey] : IMG.gallery.outdoor_seating;

      // Clear emoji text
      inner.childNodes.forEach(n => {
        if (n.nodeType === Node.TEXT_NODE) n.textContent = '';
      });

      const img = lazyImg(src, label);
      // insert before any ::after pseudo
      inner.insertBefore(img, inner.firstChild);
    });
  }

  /* ── 3. Replace team avatars ── */
  function replaceTeamAvatars() {
    const teamMap = {
      'Fajar': IMG.team.fajar,
      'Sekar': IMG.team.sekar,
      'Dito':  IMG.team.dito,
      'Laila': IMG.team.laila,
    };

    document.querySelectorAll('.team-card').forEach(card => {
      const nameEl = card.querySelector('h3');
      if (!nameEl) return;
      const name = nameEl.textContent;
      const key = Object.keys(teamMap).find(k => name.includes(k));
      if (!key) return;

      const avatar = card.querySelector('.team-avatar');
      if (!avatar) return;

      avatar.textContent = '';
      avatar.appendChild(lazyImg(teamMap[key], name));
    });
  }

  /* ── 4. Replace value icons with images ── */
  function replaceValueIcons() {
    const valueIconMap = [
      { keyword: 'Keberlanjutan',      src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=120&q=80', alt: 'Keberlanjutan' },
      { keyword: 'Kualitas',           src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=120&q=80', alt: 'Kualitas' },
      { keyword: 'Kenyamanan',         src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=120&q=80', alt: 'Kenyamanan' },
      { keyword: 'Komunitas',          src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=120&q=80', alt: 'Komunitas' },
    ];

    document.querySelectorAll('.value-item').forEach(item => {
      const title = item.querySelector('h4');
      if (!title) return;
      const match = valueIconMap.find(m => title.textContent.includes(m.keyword));
      if (!match) return;

      const icon = item.querySelector('.value-icon');
      if (!icon) return;
      icon.textContent = '';
      icon.appendChild(lazyImg(match.src, match.alt));
    });
  }

  /* ── 5. Replace feature strip icons ── */
  function replaceFeatureIcons() {
    const featureIconMap = [
      { keyword: 'Angin',   src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=120&q=80' },
      { keyword: 'Biji',    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=120&q=80' },
      { keyword: 'WiFi',    src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=120&q=80' },
      { keyword: 'Live',    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&q=80' },
    ];

    document.querySelectorAll('.feature-item').forEach(item => {
      const label = item.querySelector('strong');
      if (!label) return;
      const match = featureIconMap.find(m => label.textContent.includes(m.keyword));
      if (!match) return;

      const icon = item.querySelector('.feature-icon');
      if (!icon) return;
      icon.textContent = '';
      icon.appendChild(lazyImg(match.src, label.textContent));
    });
  }

  /* ── 6. Hero background real image overlay ── */
  function injectHeroBg() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const heroBg = hero.querySelector('.hero-bg');
    if (!heroBg) return;

    const wrap = document.createElement('div');
    wrap.className = 'hero-bg-img';
    wrap.appendChild(lazyImg(IMG.hero, 'Lore Coffee Space'));
    hero.insertBefore(wrap, hero.firstChild);
  }

  /* ── 7. Page hero background ── */
  function injectPageHeroBg() {
    const pageHero = document.querySelector('.page-hero');
    if (!pageHero) return;

    const wrap = document.createElement('div');
    wrap.className = 'page-hero-bg-img';
    wrap.appendChild(lazyImg(IMG.pageHero, 'Lore Coffee Space'));
    pageHero.insertBefore(wrap, pageHero.firstChild);
  }

  /* ── 8. Zone panel background images ── */
  function injectZoneBgImages() {
    const outdoor = document.querySelector('.zone-panel.outdoor');
    const indoor  = document.querySelector('.zone-panel.indoor');

    if (outdoor) outdoor.style.backgroundImage =
      `linear-gradient(135deg, rgba(74,103,65,0.88), rgba(45,82,40,0.92)), url('${IMG.zones.outdoor}')`;
    if (indoor) indoor.style.backgroundImage =
      `linear-gradient(135deg, rgba(237,224,200,0.92), rgba(237,224,200,0.96)), url('${IMG.zones.indoor}')`;

    document.querySelectorAll('.zone-panel.outdoor, .zone-panel.indoor').forEach(p => {
      p.style.backgroundSize = 'cover';
      p.style.backgroundPosition = 'center';
    });
  }

  /* ── 9. Map placeholder ── */
  function replaceMapPlaceholder() {
    const mapDiv = document.querySelector(
      'div[style*="border-radius:16px"][style*="height:320px"]'
    );
    if (!mapDiv) return;

    // Keep the existing content but add image background
    const img = document.createElement('img');
    img.src = IMG.mapPlaceholder;
    img.alt = 'Peta Lokasi Lore Coffee Space';
    img.className = 'map-placeholder-img img-loading';
    img.onload  = () => { img.classList.remove('img-loading'); img.classList.add('img-loaded'); };
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:16px;opacity:.35;z-index:0;';
    mapDiv.style.position = 'relative';
    mapDiv.insertBefore(img, mapDiv.firstChild);

    // Bring children above overlay
    [...mapDiv.children].forEach((child, i) => {
      if (i > 0) child.style.position = 'relative';
      if (i > 0) child.style.zIndex = '1';
    });
  }

  /* ── 10. Lightbox: show real image ── */
  function patchLightbox() {
    const galleryMap = {
      'Outdoor Seating':   IMG.gallery.outdoor_seating,
      'Brewing Bar':       IMG.gallery.brewing_bar,
      'Green Corner':      IMG.gallery.green_corner,
      'Outdoor Airflow':   IMG.gallery.outdoor_airflow,
      'Indoor Warm':       IMG.gallery.warm_lighting,
      'Bean Wall':         IMG.gallery.bean_wall,
      'Indoor Nook':       IMG.gallery.cozy_nook,
      'Shade Tree':        IMG.gallery.shade_tree,
      'Live Music':        IMG.gallery.live_music,
      'Book Corner':       IMG.gallery.book_corner,
      'Sunset':            IMG.gallery.sunset_view,
    };

    document.querySelectorAll('.g-item').forEach(item => {
      item.addEventListener('click', () => {
        const label  = item.querySelector('.g-item-inner')?.dataset.label || '';
        const matchKey = Object.keys(galleryMap).find(k => label.includes(k));
        const src    = matchKey ? galleryMap[matchKey] : IMG.gallery.outdoor_seating;

        // Wait for lightbox to appear, then inject image
        setTimeout(() => {
          const lb = document.getElementById('lightbox');
          if (!lb) return;

          // Replace or create image wrap inside lightbox
          let wrap = lb.querySelector('.lb-image-wrap');
          if (!wrap) {
            wrap = document.createElement('div');
            wrap.className = 'lb-image-wrap';
            const lbEmoji = lb.querySelector('#lbEmoji');
            if (lbEmoji) lb.insertBefore(wrap, lbEmoji);
            else lb.insertBefore(wrap, lb.firstChild);
          }
          wrap.innerHTML = '';
          const img = lazyImg(src, label);
          img.style.width = '100%';
          img.style.height = '100%';
          img.style.objectFit = 'cover';
          wrap.appendChild(img);

          // Hide old emoji display
          const lbEmoji = lb.querySelector('#lbEmoji');
          if (lbEmoji) lbEmoji.style.display = 'none';
        }, 50);
      });
    });

    // Restore emoji on close
    document.getElementById('lightbox')?.addEventListener('click', () => {
      const lbEmoji = document.querySelector('#lbEmoji');
      if (lbEmoji) lbEmoji.style.display = '';
      const wrap = document.querySelector('#lightbox .lb-image-wrap');
      if (wrap) wrap.innerHTML = '';
    });
  }

  /* ── 11. Index page menu preview cards ── */
  function replaceIndexMenuCards() {
    // these are mini preview cards on index.html — same approach as full menu
    replaceMenuImages();
  }

  /* ── Init — run after DOM ready ── */
  function init() {
    replaceMenuImages();
    replaceGalleryImages();
    replaceTeamAvatars();
    replaceValueIcons();
    replaceFeatureIcons();
    injectHeroBg();
    injectPageHeroBg();
    injectZoneBgImages();
    replaceMapPlaceholder();
    patchLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
