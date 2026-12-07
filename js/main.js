/* ==========================================================================
   DOOARS UTSAV 2027 — INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initForestParticles();
  initCountdown();
  initDignitaryPortraits();
  initArtistSlider();
  initCommitteeMembers();
  initMessageTabs();
  initNoticesBoards();
  initGallery();
  initContactForm();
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

  // Fair starts 2nd January 2027, 10:00 AM IST (+05:30) and runs 10 days (until 11th Jan 2027 night)
  const startTime = new Date('2027-01-02T10:00:00+05:30').getTime();
  const endTime = new Date('2027-01-11T23:00:00+05:30').getTime();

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
        10,
        Math.floor((now - startTime) / (1000 * 60 * 60 * 24)) + 1
      );
      daysEl.textContent = pad(dayNumber);
      hoursEl.textContent = '10';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      statusEl.textContent = `Dooars Utsav 2027 is LIVE now — Day ${dayNumber} of 10!`;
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
   4. 10-DAY EVERYDAY ARTIST SLIDER (JAN 2 - JAN 11, 2027)
   -------------------------------------------------------------------------- */
const ARTIST_LINEUP = [
  {
    day: 'Day 01',
    date: '02 January 2027 (Saturday)',
    artist: 'Iman Chakraborty & Dooars Symphony',
    genre: 'Inaugural Folk & Rabindra-Fusion Night',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:00 PM',
    image: 'assets/images/artist-singer.jpg',
    desc: 'National Award-winning vocalist Iman Chakraborty opens Dooars Utsav 2027 with soulful Bengali folk and Rabindra-fusion accompanied by local bamboo flute maestros.'
  },
  {
    day: 'Day 02',
    date: '03 January 2027 (Sunday)',
    artist: 'Dohar Folk Collective & Rajbanshi Troupe',
    genre: 'Bhawaiya, Dotara & North Bengal Soil Songs',
    stage: 'Mul Moncho & Lokomoncho',
    time: '6:00 PM – 9:45 PM',
    image: 'assets/images/stage-loko.jpg',
    desc: 'Celebrating the river songs of Torsa, Kaljani, and Sankosh with Dohar alongside Rajbanshi Bhawaiya artists and traditional Madol percussionists.'
  },
  {
    day: 'Day 03',
    date: '04 January 2027 (Monday)',
    artist: 'Anupam Roy & The Band',
    genre: 'Modern Bengali Acoustic & Indie Rock',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artist-band.jpg',
    desc: 'Beloved singer-songwriter Anupam Roy brings chart-topping acoustic melodies and cinema classics to Parade Ground under the Alipurduar winter sky.'
  },
  {
    day: 'Day 04',
    date: '05 January 2027 (Tuesday)',
    artist: 'Sishu Kalakar Sangha & Bhoomi Tribute',
    genre: 'Children Cultural Gala & Earth Folk',
    stage: 'Sishu Moncho & Mul Moncho',
    time: '4:00 PM – 9:30 PM',
    image: 'assets/images/stage-sishu.jpg',
    desc: 'Special youth showcase featuring talented school performers on Sishu Moncho followed by an uplifting Earth-and-Forest folk concert on the main stage.'
  },
  {
    day: 'Day 05',
    date: '06 January 2027 (Wednesday)',
    artist: 'Fakira — The Baul Rock Ensemble',
    genre: 'Mystic Baul & Contemporary Folk Fusion',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:45 PM – 10:00 PM',
    image: 'assets/images/stage-mul.jpg',
    desc: 'High-energy Baul mysticism blended with contemporary electric riffs celebrating harmony, tea-garden life, and the spirit of Dooars.'
  },
  {
    day: 'Day 06',
    date: '07 January 2027 (Thursday)',
    artist: 'Somlata & The Aces',
    genre: 'Bengali Pop, Film Hits & Soft Rock',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:15 PM',
    image: 'assets/images/artist-singer.jpg',
    desc: 'Powerhouse vocalist Somlata Acharyya Chowdhury performs audience-favorite modern Bengali ballads and energetic stage anthems.'
  },
  {
    day: 'Day 07',
    date: '08 January 2027 (Friday)',
    artist: 'Buxa-Toto Cultural Conclave & Bhutan Troupe',
    genre: 'Cross-Border Himalayan & Tribal Heritage',
    stage: 'Lokomoncho & Mul Moncho',
    time: '5:30 PM – 9:45 PM',
    image: 'assets/images/stage-loko.jpg',
    desc: 'A unique cultural bridge showcasing Toto, Mech, Rabha, Santhali, and visiting Bhutanese mask-dance performers celebrating Dooars brotherhood.'
  },
  {
    day: 'Day 08',
    date: '09 January 2027 (Saturday)',
    artist: 'Nachiketa Chakraborty',
    genre: 'Jibonmukhi Classics & Evergreen Hits',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:30 PM – 10:15 PM',
    image: 'assets/images/stage-mul.jpg',
    desc: 'Iconic Jibonmukhi maestro Nachiketa Chakraborty takes the Parade Ground stage for an unforgettable weekend evening of poetry, wit, and song.'
  },
  {
    day: 'Day 09',
    date: '10 January 2027 (Sunday)',
    artist: 'Abhijeet Bhattacharya Live in Concert',
    genre: 'Golden Bollywood & Bengali Mega Night',
    stage: 'Mul Moncho (Main Stage)',
    time: '7:00 PM – 10:30 PM',
    image: 'assets/images/artist-band.jpg',
    desc: 'Legendary playback singer Abhijeet Bhattacharya returns to delight thousands of visitors from across Alipurduar, Jalpaiguri, and Cooch Behar.'
  },
  {
    day: 'Day 10',
    date: '11 January 2027 (Monday)',
    artist: 'Lagnajita Chakraborty & Grand Finale',
    genre: 'Closing Ceremony, Awards & Star Night',
    stage: 'Mul Moncho (Main Stage)',
    time: '6:00 PM – 10:30 PM',
    image: 'assets/images/hero-dooars.jpg',
    desc: 'Valedictory felicitation of artisans and forest conservationists followed by Lagnajita Chakraborty’s enchanting closing performance.'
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
    // Slide markup
    const slide = document.createElement('div');
    slide.className = 'artist-slide';
    slide.innerHTML = `
      <div class="artist-photo-col">
        <img src="${item.image}" alt="${item.artist} — ${item.date}" loading="lazy" />
        <span class="artist-day-ribbon">${item.day} of 10</span>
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
    pill.textContent = `${item.day} • Jan ${2 + idx}`;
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
   5. ORGANIZING COMMITTEE MEMBERS (WITH IMAGES & POSTS)
   -------------------------------------------------------------------------- */
const COMMITTEE_MEMBERS = [
  { name: '.......', post: 'Chief Patron & Chairman', dept: 'Dooars Utsav Governing Council', initials: 'CHAIR', bg: '#c2410c', accent: '#fde047', female: false },
  { name: '.......', post: 'President', dept: 'Central Organizing Committee', initials: 'PRES', bg: '#ea580c', accent: '#fbbf24', female: false },
  { name: '.......', post: 'General Secretary', dept: 'Administration & Coordination', initials: 'GEN SEC', bg: '#9a3412', accent: '#fb923c', female: false },
  { name: '.......', post: 'Cultural Secretary', dept: 'Mul, Loko & Sishu Moncho', initials: 'CULT', bg: '#d97706', accent: '#fde68a', female: true },
  { name: '.......', post: 'Vice President', dept: 'Tea Garden & Tribal Outreach', initials: 'VP', bg: '#b45309', accent: '#fbbf24', female: false },
  { name: '.......', post: 'Treasurer', dept: 'Finance & Stall Revenue', initials: 'TRES', bg: '#7c2d12', accent: '#fde68a', female: false },
  { name: '.......', post: 'Lokomoncho Convener', dept: 'Indigenous Folk Heritage', initials: 'LOKO', bg: '#c2410c', accent: '#fed7aa', female: true },
  { name: '.......', post: 'Media & Fairground Convener', dept: 'Press, Security & Eco-Zone', initials: 'MEDIA', bg: '#9a3412', accent: '#fde047', female: false }
];

function initCommitteeMembers() {
  const grid = document.getElementById('committeeGrid');
  if (!grid) return;

  COMMITTEE_MEMBERS.forEach((m) => {
    const imgSrc = createPortraitSvgDataUri(m.initials, m.bg, m.accent, m.female);
    const card = document.createElement('article');
    card.className = 'committee-card';
    card.innerHTML = `
      <div class="committee-photo">
        <img src="${imgSrc}" alt="${m.name} — ${m.post}" />
      </div>
      <h3>${m.name}</h3>
      <span class="committee-post">${m.post}</span>
      <p class="committee-dept">${m.dept}</p>
    `;
    grid.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   6. OFFICIAL MESSAGE TABS & CONTINUOUS LEFT-TO-RIGHT SLIDER
   -------------------------------------------------------------------------- */
function initMessageTabs() {
  const tabsWrap = document.getElementById('messageTabs');
  const grid = document.getElementById('messagesGrid');
  if (!tabsWrap || !grid) return;

  const originalCards = Array.from(grid.querySelectorAll('.message-card'));
  if (!originalCards.length) return;

  function renderSlidingAll() {
    grid.innerHTML = '';
    grid.classList.add('is-sliding');
    grid.classList.remove('is-single');

    originalCards.forEach((card) => {
      card.classList.remove('is-hidden');
      grid.appendChild(card);
    });

    // Duplicate cards once for seamless infinite left-to-right marquee loop
    originalCards.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.dataset.clone = 'true';
      grid.appendChild(clone);
    });
  }

  function renderFilteredSingle(target) {
    grid.innerHTML = '';
    grid.classList.remove('is-sliding');
    grid.classList.add('is-single');

    originalCards.forEach((card) => {
      if (card.dataset.msg === target) {
        card.classList.remove('is-hidden');
        grid.appendChild(card);
      }
    });
  }

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.msg-tab');
    if (!btn) return;
    const target = btn.dataset.target;

    tabsWrap.querySelectorAll('.msg-tab').forEach((t) => t.classList.remove('active'));
    btn.classList.add('active');

    if (target === 'all') {
      renderSlidingAll();
    } else {
      renderFilteredSingle(target);
    }
  });

  // Start immediately in continuous left-to-right sliding mode
  renderSlidingAll();
}

/* --------------------------------------------------------------------------
   7. GALLERY CONTINUOUS SLIDER, FILTER & LIGHTBOX MODAL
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
   8. CONTACT FORM SUBMISSION FEEDBACK
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqName')?.value.trim() || 'Visitor';
    const topic = document.getElementById('inqTopic')?.value || 'Inquiry';
    feedback.textContent = `Thank you, ${name}! Your "${topic}" message has been recorded for the Dooars Utsav 2027 Desk at Alipurduar.`;
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   9. LATEST 4 NOTICES (index.html) & FULL SEQUENTIAL ARCHIVE (notice.html)
   -------------------------------------------------------------------------- */
function initNoticesBoards() {
  const notices = window.DOOARS_NOTICES || [];
  if (!notices.length || typeof createNoticeRowElement !== 'function') return;

  const latestThreshold = notices.length >= 4 ? notices[notices.length - 4].seq : 1;

  // Home page: display ONLY the latest 4 notices
  const latestBoard = document.getElementById('latestNoticesBoard');
  if (latestBoard) {
    latestBoard.innerHTML = '';
    const latestFour = notices.slice(-4).reverse();
    latestFour.forEach((item) => {
      latestBoard.appendChild(createNoticeRowElement(item, latestThreshold));
    });
  }

  // Dedicated notice.html page: display ALL notices in sequential order
  const archiveBoard = document.getElementById('allNoticesBoard');
  if (!archiveBoard) return;

  const searchInput = document.getElementById('noticeSearch');
  const filterWrap = document.getElementById('noticeFilterPills');
  const orderToggle = document.getElementById('noticeOrderToggle');
  const countStatus = document.getElementById('noticeCountStatus');

  let activeCat = 'all';
  let ascending = true; // Sequential #01 -> #08 by default

  function renderArchive() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const sorted = ascending ? [...notices].sort((a, b) => a.seq - b.seq) : [...notices].sort((a, b) => b.seq - a.seq);

    const filtered = sorted.filter((item) => {
      const catOk = activeCat === 'all' || item.category === activeCat;
      const hay = `${item.code} ${item.title} ${item.summary} ${item.tag} ${item.date}`.toLowerCase();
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
      const dirLabel = ascending ? 'Sequential (#01 → #08)' : 'Latest First (#08 → #01)';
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
      ? 'Order: Sequential (#01 → #08)'
      : 'Order: Latest First (#08 → #01)';
    renderArchive();
  });

  renderArchive();
}
