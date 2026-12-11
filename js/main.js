/* ==========================================================================
   DOOARS UTSAV 2027 — INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initForestParticles();
  initCountdown();
  initWildlifeSlider();
  initDignitaryPortraits();
  initArtistSlider();
  initCommitteeMembers();
  initNoticesBoards();
  initGallery();
  initPromoPopup();
  initFeedbackKeepNotes();
});

/* --------------------------------------------------------------------------
   1. MOBILE NAVIGATION
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   2. FLOATING FOREST LEAVES & AMBIENT PARTICLES
   -------------------------------------------------------------------------- */
function initForestParticles() {
  const container = document.getElementById('forestParticles');
  if (!container) return;

  const leafCount = 14;
  for (let i = 0; i < leafCount; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'forest-leaf';
    const left = Math.random() * 100;
    const duration = 13 + Math.random() * 12;
    const delay = -Math.random() * 15;
    const size = 14 + Math.random() * 14;
    const hue = i % 2 === 0 ? '#f97316' : '#f59e0b';

    leaf.style.left = `${left}%`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.animationDelay = `${delay}s`;
    leaf.innerHTML = `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
        <path d="M19 3C11 3 5 9 5 17C5 18.6 5.4 20 6 21C7 21.6 8.4 22 10 22C18 22 21 15 21 5C21 4 20 3 19 3Z" fill="${hue}" fill-opacity="0.55"/>
        <path d="M6 21L17 7" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `;
    container.appendChild(leaf);
  }
}

/* --------------------------------------------------------------------------
   3. TOP COUNTDOWN TO 2ND JANUARY 2027
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');
  const statusEl = document.getElementById('countdownStatus');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Fair starts 2nd January 2027, 10:00 AM IST (+05:30) and runs 11 days (2nd – 12th Jan 2027)
  const startTime = new Date('2027-01-02T10:00:00+05:30').getTime();
  const endTime = new Date('2027-01-12T23:00:00+05:30').getTime();

  const pad = (n) => String(n).padStart(2, '0');

  function tick() {
    const now = Date.now();
    const diff = startTime - now;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
      statusEl.textContent = 'Gate opens at Parade Ground, Alipurduar on 2nd January 2027!';
    } else if (now <= endTime) {
      const dayNumber = Math.min(
        11,
        Math.floor((now - startTime) / (1000 * 60 * 60 * 24)) + 1
      );
      daysEl.textContent = pad(dayNumber);
      hoursEl.textContent = '11';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      statusEl.textContent = `Dooars Utsav 2027 is LIVE now — Day ${dayNumber} of 11!`;
    } else {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      statusEl.textContent = 'Dooars Utsav 2027 concluded with grand memories. See you next January!';
    }
  }

  tick();
  setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   SVG PORTRAIT GENERATOR (For crisp offline Dignitary & Committee portraits)
   -------------------------------------------------------------------------- */
function createPortraitSvgDataUri(initials, bgColor, accentColor, isFemale = false) {
  const hairPath = isFemale
    ? `<path d="M36 52 C36 28, 84 28, 84 52 L86 78 L34 78 Z" fill="#1e293b"/>`
    : `<path d="M38 46 C38 28, 82 28, 82 46 C76 38, 44 38, 38 46 Z" fill="#1e293b"/>`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgColor}"/>
          <stop offset="100%" stop-color="#431407"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#g)"/>
      <circle cx="60" cy="60" r="54" fill="none" stroke="${accentColor}" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      ${hairPath}
      <circle cx="60" cy="50" r="18" fill="#f3c6a5"/>
      <path d="M24 114 C28 84, 92 84, 96 114 Z" fill="${accentColor}" opacity="0.9"/>
      <path d="M44 88 L60 112 L76 88" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
      <rect x="6" y="88" width="108" height="24" rx="6" fill="rgba(67,20,7,0.86)"/>
      <text x="60" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#fde68a">${initials}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function initDignitaryPortraits() {
  const dignitaryMap = {
    cm: { initials: 'SA • CM', bg: '#c2410c', accent: '#fbbf24', female: false },
    mp: { initials: 'MP • APD', bg: '#ea580c', accent: '#fde047', female: false },
    mla: { initials: 'MLA • APD', bg: '#9a3412', accent: '#fb923c', female: false },
    'manoj-oraon': { initials: 'MO • MIN', bg: '#b45309', accent: '#fde047', female: false },
    'dipak-barman': { initials: 'DB • MIN', bg: '#ea580c', accent: '#fbbf24', female: false },
    dm: { initials: 'DM • IAS', bg: '#b45309', accent: '#fde68a', female: true }
  };

  document.querySelectorAll('.portrait-img').forEach((img) => {
    if (img.getAttribute('src')) return;
    const key = img.dataset.portrait;
    const cfg = dignitaryMap[key];
    if (cfg) {
      img.src = createPortraitSvgDataUri(cfg.initials, cfg.bg, cfg.accent, cfg.female);
    }
  });
}

/* --------------------------------------------------------------------------
   4. 11-DAY EVERYDAY ARTIST SLIDER (JAN 2 - JAN 12, 2027)
   -------------------------------------------------------------------------- */
const ARTIST_LINEUP = [
  {
    day: 'Day 01',
    date: '02 January 2027 (Saturday)',
    artist: 'Nabonita Pal Chowdhury & Abhiraj Dasgupta',
    genre: 'T-Series Official Artist & Actor & Singer',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:00 PM',
    image: 'assets/images/artists/day1-nabonita-abhiraj.jpg',
    desc: 'Grand Opening Night featuring Nabonita Pal Chowdhury & Abhiraj Dasgupta. Popular Songs: “Tomar Jonno”, “Ami Tomar”.'
  },
  {
    day: 'Day 02',
    date: '03 January 2027 (Sunday)',
    artist: 'North Bengal Night',
    genre: 'A Musical Extravaganza of North Bengal',
    stage: 'Mul Moncho & Lokomoncho',
    time: '6:00 PM – 10:00 PM',
    image: 'assets/images/artists/day2-north-bengal-night.jpg',
    desc: 'Celebrating the vibrant musical heritage of North Bengal and Dooars — bringing Rajbanshi, Adivasi, Nepali, and regional artists together on one grand stage.'
  },
  {
    day: 'Day 03',
    date: '04 January 2027 (Monday)',
    artist: 'Manasi Ghosh',
    genre: 'Indian Idol 15 Winner – 2025',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artists/day3-manasi-ghosh.jpg',
    desc: 'Indian Idol 15 Winner (2025) Manasi Ghosh lights up Parade Ground, Alipurduar. Popular Song: “Raat Bhar”.'
  },
  {
    day: 'Day 04',
    date: '05 January 2027 (Tuesday)',
    artist: 'Sidhu (Cactus), Soumitra (Bhumi) & Anindya (ChandraBindu)',
    genre: 'Iconic Bengali Band Legends Night',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:30 PM',
    image: 'assets/images/artists/day4-anindya.jpg',
    images: [
      { src: 'assets/images/artists/day4-sidhu.jpg', label: 'Sidhu (Cactus)' },
      { src: 'assets/images/artists/day4-soumitra.jpg', label: 'Soumitra (Bhumi)' },
      { src: 'assets/images/artists/day4-anindya.jpg', label: 'Anindya (ChandraBindu)' }
    ],
    desc: 'Three legends of Bangla bands — Sidhu (Cactus Band), Soumitra Ray (Bhumi Band), and Anindya Chatterjee (ChandraBindu Band). Popular Songs: “Moner Manush”, “Chander Pahar”.'
  },
  {
    day: 'Day 05',
    date: '06 January 2027 (Wednesday)',
    artist: 'Kavita Krishnamurthy',
    genre: 'Mumbai Playback Singer',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artists/day5-kavita.jpg',
    desc: 'Legendary Padma Shri playback singer Kavita Krishnamurthy graces Dooars Utsav 2027. Popular Songs: “Hawa Hawai”, “Tu Hi Re”.'
  },
  {
    day: 'Day 06',
    date: '07 January 2027 (Thursday)',
    artist: 'Keka Ghoshal',
    genre: 'Mumbai Playback Singer',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artists/day6-keka-ghoshal.jpg',
    desc: 'Versatile Mumbai playback singer Keka Ghoshal performs live in Alipurduar. Popular Songs: “Chupke Chupke”, “Dilbar”.'
  },
  {
    day: 'Day 07',
    date: '08 January 2027 (Friday)',
    artist: 'Hansraj Raghuwanshi',
    genre: 'Mumbai Playback Singer & Devotional Folk Star',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:30 PM',
    image: 'assets/images/artists/day7-hansraj.jpg',
    desc: 'Sensational singer Hansraj Raghuwanshi brings electrifying devotional and folk-fusion energy. Popular Songs: “Mera Bhola Hai Bhandari”, “Laagi Lagan”.'
  },
  {
    day: 'Day 08',
    date: '09 January 2027 (Saturday)',
    artist: 'Jetshen Dohna Lama',
    genre: 'Sa Re Ga Ma Pa Li’l Champs Winner – 2023',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:00 PM',
    image: 'assets/images/artists/day8-jetshen.jpg',
    desc: 'Beloved Himalayan singing sensation and Sa Re Ga Ma Pa Li’l Champs (2023) winner Jetshen Dohna Lama performs live for Dooars.'
  },
  {
    day: 'Day 09',
    date: '10 January 2027 (Sunday)',
    artist: 'Aakanksha Sharma',
    genre: 'Mumbai Playback Singer',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artists/day9-aakanksha.jpg',
    desc: 'Acclaimed Bollywood playback singer Aakanksha Sharma headlines Day 9 at Parade Ground. Popular Songs: “Jogi”, “Paani Paani”.'
  },
  {
    day: 'Day 10',
    date: '11 January 2027 (Monday)',
    artist: 'Nikita Gandhi',
    genre: 'Mumbai Playback Singer',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:30 PM',
    image: 'assets/images/artists/day10-nikita-gandhi.jpg',
    desc: 'Chart-topping Mumbai playback singer Nikita Gandhi performs high-energy hits. Popular Songs: “Qaafirana”, “Jugnu”.'
  },
  {
    day: 'Day 11',
    date: '12 January 2027 (Tuesday • Grand Finale)',
    artist: 'Kailash Kher',
    genre: 'Mumbai Playback Singer & Sufi Legend',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:30 PM',
    image: 'assets/images/artists/day11-kailash-kher.jpg',
    desc: 'Padma Shri Sufi & playback maestro Kailash Kher headlines the Grand Closing Night of 21st World Dooars Festival 2027. Popular Songs: “Teri Deewani”, “Saiyyan”.'
  }
];

function initArtistSlider() {
  const track = document.getElementById('artistSliderTrack');
  const pillsWrap = document.getElementById('artistDayPills');
  const dotsWrap = document.getElementById('artistDots');
  const prevBtn = document.getElementById('artistPrev');
  const nextBtn = document.getElementById('artistNext');
  const autoBtn = document.getElementById('autoplayToggle');
  if (!track || !pillsWrap || !dotsWrap) return;

  let currentIndex = 0;
  let autoPlay = true;
  let timerId = null;

  ARTIST_LINEUP.forEach((item, idx) => {
    const mediaHtml = Array.isArray(item.images)
      ? `<div class="artist-triptych">${item.images
          .map(
            (p) => `
          <div class="triptych-panel">
            <img src="${p.src}" alt="${p.label}" loading="lazy" />
            <span>${p.label}</span>
          </div>`
          )
          .join('')}</div>`
      : `<img src="${item.image}" alt="${item.artist} — ${item.date}" loading="lazy" />`;

    // Slide markup
    const slide = document.createElement('div');
    slide.className = 'artist-slide';
    slide.innerHTML = `
      <div class="artist-photo-col">
        ${mediaHtml}
        <span class="artist-day-ribbon">${item.day} of 11</span>
      </div>
      <div class="artist-info-col">
        <span class="artist-date-badge">${item.date}</span>
        <h3>${item.artist}</h3>
        <p class="artist-genre">${item.genre}</p>
        <p class="artist-desc">${item.desc}</p>
        <div class="artist-meta-row">
          <span><strong>Stage:</strong> ${item.stage}</span>
          <span><strong>Time:</strong> ${item.time}</span>
        </div>
      </div>
    `;
    track.appendChild(slide);

    // Day pill
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `day-pill${idx === 0 ? ' active' : ''}`;
    pill.textContent = item.pill || `${item.day} • Jan ${2 + idx}`;
    pill.addEventListener('click', () => goTo(idx));
    pillsWrap.appendChild(pill);

    // Dot
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `slider-dot${idx === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to ${item.day}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  function updateUI() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    pillsWrap.querySelectorAll('.day-pill').forEach((p, i) => {
      p.classList.toggle('active', i === currentIndex);
    });
    dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function goTo(index) {
    currentIndex = (index + ARTIST_LINEUP.length) % ARTIST_LINEUP.length;
    updateUI();
  }

  function startAuto() {
    stopAuto();
    if (autoPlay) {
      timerId = setInterval(() => goTo(currentIndex + 1), 5000);
    }
  }

  function stopAuto() {
    if (timerId) clearInterval(timerId);
  }

  prevBtn?.addEventListener('click', () => {
    goTo(currentIndex - 1);
    startAuto();
  });

  nextBtn?.addEventListener('click', () => {
    goTo(currentIndex + 1);
    startAuto();
  });

  autoBtn?.addEventListener('click', () => {
    autoPlay = !autoPlay;
    autoBtn.textContent = autoPlay ? 'Pause Auto-Slide' : 'Resume Auto-Slide';
    startAuto();
  });

  // Touch swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      startAuto();
    }
  });

  startAuto();
}

/* --------------------------------------------------------------------------
   5. ORGANIZING COMMITTEE MEMBERS (CONTINUOUS SLIDER)
   -------------------------------------------------------------------------- */
const COMMITTEE_MEMBERS = [
  { hierarchy: 'Chairman', name: 'Smt. Mayuri Vasu, IAS', designation: 'District Magistrate, Alipurduar', image: 'assets/images/dm-mayuri-vasu.jpg' },
  { hierarchy: 'Vice-Chairman', name: 'Shri Amit Kumar Shaw, IPS', designation: 'Superintendent of Police, Alipurduar', image: 'assets/images/sp-amit-kumar-shaw.jpg' },
  { hierarchy: 'President', name: 'Shri Manoj Tigga', designation: 'Member of Parliament in the Loksabha from Alipurduars', image: 'assets/images/mp-manoj-tigga.jpg' },
  { hierarchy: 'Working President', name: 'Dr. Shubham Maurya, IAS', designation: 'Additional District Magistrate (G), Alipurduar', image: 'assets/images/adm-shubham-maurya.jpg' },
  { hierarchy: 'Vice-President', name: 'Shri Dipak Barman', designation: 'Minister In-Charge of School Education Department to the Govt. of West Bengal', image: 'assets/images/minister-dipak-barman.jpg' },
  { hierarchy: 'Vice-President', name: 'Shri Manoj Kumar Oraon', designation: 'Minister In-Charge of Forest Department to the Govt. of West Bengal', image: 'assets/images/minister-manoj-oraon.jpg' },
  { hierarchy: 'Vice-President', name: 'Shri Bishal Lama', designation: 'Minister of State of Home & Hill Affairs Department to the Govt. of West Bengal', image: 'assets/images/minister-bishal-lama.jpg' },
  { hierarchy: 'Vice-President', name: 'Shri Paritosh Das', designation: 'Member of West Bengal Legislative Assembly from 12 Alipurduars Assembly Constituency', image: 'assets/images/mla-paritosh-das.jpg' },
  { hierarchy: 'Vice-President', name: 'Shri Laxuman Limbu', designation: 'Member of West Bengal Legislative Assembly from Madarihat Assembly Constituency', image: 'assets/images/mla-laxuman-limbu.jpg' },
  { hierarchy: 'Vice-President', name: 'Prof. Sarit Kumar Chowdhury', designation: 'Vice-Chancellor of Alipurduar University', image: 'assets/images/vc-sarit-chowdhury.jpg' },
  { hierarchy: 'General Secretary', name: 'Shri Mithu Das', designation: 'Teacher', image: 'assets/images/gs-mithu-das.jpg' },
  { hierarchy: 'Secretary', name: 'Smt. Smriti Subba', designation: 'WBCS(EXE), Sub-Divisional Officer, Alipurduar', image: 'assets/images/sdo-smriti-subba.jpg' }
];

function initCommitteeMembers() {
  const grid = document.getElementById('committeeGrid');
  if (!grid) return;

  grid.innerHTML = '';
  grid.classList.add('is-sliding');

  const createCard = (m, isClone = false) => {
    const card = document.createElement('article');
    card.className = m.image ? 'committee-card has-photo' : 'committee-card';
    if (isClone) {
      card.setAttribute('aria-hidden', 'true');
      card.dataset.clone = 'true';
    }
    if (m.image) {
      card.innerHTML = `
        <div class="committee-card-header">
          <div class="committee-avatar">
            <img src="${m.image}" alt="${m.name} — ${m.hierarchy}" loading="lazy" />
          </div>
          <div class="committee-card-meta">
            <div class="committee-card-top">
              <span class="committee-post">${m.hierarchy}</span>
            </div>
            <h3>${m.name}</h3>
          </div>
        </div>
        <p class="committee-dept">${m.designation}</p>
      `;
    } else {
      card.innerHTML = `
        <div class="committee-card-top">
          <span class="committee-post">${m.hierarchy}</span>
        </div>
        <h3>${m.name}</h3>
        <p class="committee-dept">${m.designation}</p>
      `;
    }
    return card;
  };

  COMMITTEE_MEMBERS.forEach((m) => grid.appendChild(createCard(m, false)));
  COMMITTEE_MEMBERS.forEach((m) => grid.appendChild(createCard(m, true)));
}

/* --------------------------------------------------------------------------
   6. GALLERY CONTINUOUS SLIDER, FILTER & LIGHTBOX MODAL
   -------------------------------------------------------------------------- */
function initGallery() {
  const filters = document.getElementById('galleryFilters');
  const grid = document.getElementById('galleryGrid');
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalCap = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  if (!grid) return;

  const originalItems = Array.from(grid.querySelectorAll('.gallery-item'));
  if (!originalItems.length) return;

  function renderGalleryTrack(cat) {
    const matching = originalItems.filter((item) => cat === 'all' || item.dataset.cat === cat);
    grid.innerHTML = '';

    if (matching.length > 1) {
      grid.classList.add('is-sliding');
      grid.classList.remove('is-single');
      matching.forEach((item) => grid.appendChild(item));
      matching.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.dataset.clone = 'true';
        grid.appendChild(clone);
      });
    } else {
      grid.classList.remove('is-sliding');
      grid.classList.add('is-single');
      matching.forEach((item) => grid.appendChild(item));
    }
  }

  filters?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const cat = btn.dataset.filter || 'all';
    filters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderGalleryTrack(cat);
  });

  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption span');
    if (!modal || !modalImg || !img) return;
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalCap.textContent = cap ? cap.textContent : img.alt;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  renderGalleryTrack('all');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* --------------------------------------------------------------------------
   8. LATEST 4 NOTICES (index.html) & FULL SEQUENTIAL ARCHIVE (notice.html)
   -------------------------------------------------------------------------- */
function initNoticesBoards() {
  const notices = window.DOOARS_NOTICES || [];
  const emptyMarkup = '<p class="notice-empty">Official notices are being updated. Real notice images will be uploaded here soon.</p>';

  // Home page: display ONLY the latest 4 notices (or clean empty placeholder)
  const latestBoard = document.getElementById('latestNoticesBoard');
  if (latestBoard) {
    latestBoard.innerHTML = '';
    if (!notices.length || typeof createNoticeRowElement !== 'function') {
      latestBoard.innerHTML = emptyMarkup;
    } else {
      const latestThreshold = notices.length >= 4 ? notices[notices.length - 4].seq : 1;
      const latestFour = notices.slice(-4).reverse();
      latestFour.forEach((item) => {
        latestBoard.appendChild(createNoticeRowElement(item, latestThreshold));
      });
    }
  }

  // Dedicated notice.html page: display ALL notices in sequential order
  const archiveBoard = document.getElementById('allNoticesBoard');
  if (!archiveBoard) return;

  const searchInput = document.getElementById('noticeSearch');
  const filterWrap = document.getElementById('noticeFilterPills');
  const orderToggle = document.getElementById('noticeOrderToggle');
  const countStatus = document.getElementById('noticeCountStatus');

  let activeCat = 'all';
  let ascending = true;

  function renderArchive() {
    if (!notices.length || typeof createNoticeRowElement !== 'function') {
      archiveBoard.innerHTML = emptyMarkup;
      if (countStatus) {
        countStatus.textContent = '0 official notices published right now • Real notice images coming soon';
      }
      return;
    }

    const latestThreshold = notices.length >= 4 ? notices[notices.length - 4].seq : 1;
    const query = (searchInput?.value || '').trim().toLowerCase();
    const sorted = ascending ? [...notices].sort((a, b) => a.seq - b.seq) : [...notices].sort((a, b) => b.seq - a.seq);

    const filtered = sorted.filter((item) => {
      const catOk = activeCat === 'all' || item.category === activeCat;
      const hay = `${item.code || ''} Notice #${String(item.seq).padStart(2, '0')} ${item.title} ${item.summary} ${item.tag} ${item.date}`.toLowerCase();
      const queryOk = !query || hay.includes(query);
      return catOk && queryOk;
    });

    archiveBoard.innerHTML = '';
    if (!filtered.length) {
      archiveBoard.innerHTML = '<p class="notice-empty">No notices match your current filter or search query.</p>';
    } else {
      filtered.forEach((item) => archiveBoard.appendChild(createNoticeRowElement(item, latestThreshold)));
    }

    if (countStatus) {
      const dirLabel = ascending ? 'Sequential (Oldest First)' : 'Latest First';
      countStatus.textContent = `Showing ${filtered.length} of ${notices.length} official notices • ${dirLabel}`;
    }
  }

  filterWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeCat = btn.dataset.cat || 'all';
    filterWrap.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderArchive();
  });

  searchInput?.addEventListener('input', renderArchive);

  orderToggle?.addEventListener('click', () => {
    ascending = !ascending;
    orderToggle.textContent = ascending
      ? 'Order: Sequential (Oldest First)'
      : 'Order: Latest First';
    renderArchive();
  });

  renderArchive();
}

/* --------------------------------------------------------------------------
   10. REAL DOOARS FOREST & WILDLIFE SLIDER (Jaldapara, Buxa, Jayanti, Chilapata)
   -------------------------------------------------------------------------- */
function initWildlifeSlider() {
  const slider = document.getElementById('wildlifeSlider');
  const track = document.getElementById('wildlifeTrack');
  const dotsWrap = document.getElementById('wildlifeDots');
  const prevBtn = document.getElementById('wildlifePrev');
  const nextBtn = document.getElementById('wildlifeNext');
  if (!slider || !track || !dotsWrap) return;

  const slides = track.querySelectorAll('.wildlife-slide');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `wildlife-dot${idx === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `View Dooars forest slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      goTo(idx);
      restart();
    });
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.wildlife-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(current + 1), 4500);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  function restart() {
    start();
  }

  prevBtn?.addEventListener('click', () => {
    goTo(current - 1);
    restart();
  });

  nextBtn?.addEventListener('click', () => {
    goTo(current + 1);
    restart();
  });

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  let touchX = 0;
  track.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? current + 1 : current - 1);
      restart();
    }
  });

  start();
}

/* ==========================================================================
   9. WEBSITE OPEN STALL BOOKING POPUP & SIDE SMALL PROMO WIDGET
   ========================================================================== */
function initPromoPopup() {
  const modal = document.getElementById('promoPopupModal');
  const closeBtn = document.getElementById('promoPopupClose');
  const dismissBtn = document.getElementById('promoPopupDismissBtn');
  const bookBtn = document.getElementById('promoPopupBookBtn');
  const backdrop = modal?.querySelector('[data-promo-close]');
  const sideWidget = document.getElementById('sidePromoSection');
  const sideOpenBtn = document.getElementById('sidePromoOpenBtn');
  const sideCloseBtn = document.getElementById('sidePromoClose');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Automatically display the Stall Booking & Rate Chart popup when the website opens
  setTimeout(openModal, 250);

  closeBtn?.addEventListener('click', closeModal);
  dismissBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);
  bookBtn?.addEventListener('click', closeModal);

  sideOpenBtn?.addEventListener('click', openModal);
  sideCloseBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    sideWidget?.classList.add('is-hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   10. VISITOR FEEDBACK — PRIVATE KEEP NOTES (ADMIN ONLY)
   ========================================================================== */
function initFeedbackKeepNotes() {
  const form = document.getElementById('feedbackKeepForm');
  const titleInput = document.getElementById('keepNoteTitle');
  const bodyInput = document.getElementById('keepNoteBody');
  const honeyInput = document.getElementById('keepHoney');
  const hiddenSubject = document.getElementById('keepHiddenSubject');
  const hiddenCategory = document.getElementById('keepHiddenCategory');
  const submitBtn = document.getElementById('keepSubmitBtn');
  const statusEl = document.getElementById('keepFormStatus');
  if (!form || !titleInput || !bodyInput) return;

  const ADMIN_EMAIL = 'dooarsutsav.apd2027@gmail.com';
  const COLOR_CLASSES = ['keep-yellow', 'keep-mint', 'keep-peach', 'keep-sky', 'keep-lavender'];

  let selectedColor = 'keep-yellow';
  let selectedTag = 'Suggestion';

  form.querySelectorAll('.keep-color-dot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextColor = btn.dataset.color;
      if (!COLOR_CLASSES.includes(nextColor)) return;
      selectedColor = nextColor;
      form.classList.remove(...COLOR_CLASSES);
      form.classList.add(selectedColor);
      form.querySelectorAll('.keep-color-dot').forEach((d) => d.classList.toggle('is-selected', d === btn));
    });
  });

  form.querySelectorAll('.keep-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTag = btn.dataset.tag || 'Suggestion';
      if (hiddenCategory) hiddenCategory.value = selectedTag;
      form.querySelectorAll('.keep-chip').forEach((c) => c.classList.toggle('is-active', c === btn));
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (honeyInput && honeyInput.value.trim() !== '') return;

    const sender = titleInput.value.trim() || 'Anonymous Visitor';
    const message = bodyInput.value.trim();

    if (!message) {
      if (statusEl) statusEl.textContent = 'Please write a short feedback note before sending.';
      bodyInput.focus();
      return;
    }

    if (hiddenCategory) hiddenCategory.value = selectedTag;
    if (hiddenSubject) {
      hiddenSubject.value = `Dooars Utsav 2027 [${selectedTag}] Feedback from ${sender}`;
    }

    const submitStandardForm = () => {
      form.target = '_blank';
      form.submit();
      if (statusEl) {
        statusEl.textContent = 'Submitted via FormSubmit in a new tab. Check your email for confirmation.';
      }
    };

    // File protocol (opening index.html directly from disk) blocks AJAX CORS; use standard form POST
    if (window.location.protocol === 'file:') {
      submitStandardForm();
      return;
    }

    const mailSubject = encodeURIComponent(`[Dooars Utsav 2027 ${selectedTag}] Feedback from ${sender}`);
    const mailBody = encodeURIComponent(`From: ${sender}\nCategory: ${selectedTag}\n\n${message}`);
    const mailtoHref = `mailto:${ADMIN_EMAIL}?subject=${mailSubject}&body=${mailBody}`;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) statusEl.textContent = 'Sending your feedback...';

    try {
      const formData = new FormData(form);
      formData.set('name', sender);
      formData.set('category', selectedTag);
      formData.set('submitted_at', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));

      const res = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: formData
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === 'true' || data.success === true)) {
        if (statusEl) {
          statusEl.textContent = 'Thank you! Your feedback note has been sent.';
        }
        titleInput.value = '';
        bodyInput.value = '';
      } else {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
    } catch (err) {
      const errMsg = String(err?.message || '');
      const needsActivation = /activat|confirm/i.test(errMsg);
      if (statusEl) {
        const prefix = needsActivation
          ? 'One-time email activation needed: '
          : 'Could not send inline. ';
        statusEl.innerHTML = `${prefix}<button type="button" class="keep-fallback-btn" id="keepDirectPostBtn">Send via FormSubmit &rarr;</button> or <a href="${mailtoHref}">Email App &rarr;</a>`;
        document.getElementById('keepDirectPostBtn')?.addEventListener('click', submitStandardForm);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Note';
      }
    }
  });
}
