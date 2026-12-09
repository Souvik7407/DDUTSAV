/* ==========================================================================
   DOOARS UTSAV 2027 — SEQUENTIAL OFFICIAL NOTICES & FORMS ARCHIVE
   Each notice headline directly reflects the official PDF document name.
   index.html automatically shows ONLY the latest 4; notice.html shows ALL.
   ========================================================================== */

window.DOOARS_NOTICES = [
  {
    seq: 1,
    tag: 'MAIN STAGE',
    tagClass: 'urgent',
    category: 'cultural',
    date: 'Last Date: 17 Dec 2026',
    title: 'Dooars Utsav - 2027 Cultural Competition (Main Stage) — Participation Form',
    summary: 'Form Sl. No. 0169 • Song, Dance, Instrument & Art/Painting Competition at Alipurduar Parade Ground (2nd Jan – 12th Jan 2027) • Contact: 8967328649 / 9434412134.',
    pdf: 'assets/notices/Dooars-Utsav-2027-Cultural-Competition-Main-Stage-Participation-Form.pdf'
  },
  {
    seq: 2,
    tag: 'LOK MANCH',
    tagClass: 'cultural',
    category: 'cultural',
    date: 'Last Date: 17 Dec 2026',
    title: 'Dooars Utsav - 2027 Cultural Competition (Lok Manch) — Participation Form',
    summary: 'Form Sl. No. 0250 • Folk Song, Folk Dance & Solo Poetry Recitation in Regional Language (বিভাগ ক, খ ও গ) • Contact: 9933627310 / 6295697529.',
    pdf: 'assets/notices/Dooars-Utsav-2027-Cultural-Competition-Lok-Manch-Participation-Form.pdf'
  },
  {
    seq: 3,
    tag: 'SHISHU MANCH',
    tagClass: 'advisory',
    category: 'cultural',
    date: 'Last Date: 17 Dec 2026',
    title: 'Dooars Utsav - 2027 Cultural Competition (Shishu Manch) — Participation Form',
    summary: 'Form Sl. No. 1128 • বকুল, কিংশুক ও সরোজ বিভাগে সংগীত, নৃত্য, আবৃত্তি, অঙ্কন, যন্ত্র সংগীত, অনু নাটক, যেমন খুশি তেমন সাজো ও হস্তশিল্প প্রতিযোগিতা।',
    pdf: 'assets/notices/Dooars-Utsav-2027-Cultural-Competition-Shishu-Manch-Participation-Form.pdf'
  },
  {
    seq: 4,
    tag: 'AUCTION • EXPO',
    tagClass: 'urgent',
    category: 'administration',
    date: 'Date: 05 Dec 2026',
    title: 'Notice Inviting Auction for EXPO (21st Dooars Utsav 2027)',
    summary: 'Memo No: DUS/26-27/001 • Organizing of EXPO Mela (2,40,000 sq ft) at Parade Ground, Alipurduar • Base Price: Rs. 70,00,000/- • Security Deposit: Rs. 7,00,000/- • Last Date of Dropping Bid: 09 Dec 2026 (up to 3:00 PM).',
    pdf: 'assets/notices/Notice-Inviting-Auction-For-Expo-2027.pdf'
  },
  {
    seq: 5,
    tag: 'GUIDELINES',
    tagClass: 'cultural',
    category: 'cultural',
    date: '2–12 Jan 2027',
    title: 'Dooars Utsav 2027 Competition Guidelines (ডুয়ার্স উৎসব ২০২৭ প্রতিযোগিতার নিয়মাবলী)',
    summary: 'মূল মঞ্চ, শিশু মঞ্চ ও লোক মঞ্চ প্রতিযোগিতার সম্পূর্ণ নিয়মাবলী, সময়কাল ও বয়সের সীমা (আলিপুরদুয়ার প্যারেড গ্রাউন্ড • ২রা – ১২ই জানুয়ারী ২০২৭)।',
    pdf: 'assets/notices/Dooars-Utsav-2027-Competition-Guidelines.pdf'
  }
];

function createNoticeRowElement(item, latestThreshold) {
  const article = document.createElement('article');
  article.className = 'notice-row';
  const seqLabel = String(item.seq).padStart(2, '0');
  const isLatest = typeof latestThreshold === 'number' && item.seq >= latestThreshold;
  const mediaSrc = item.image || item.pdf;
  const actionLabel = item.image ? 'View Image' : 'View PDF';

  article.innerHTML = `
    <div class="notice-meta">
      <div class="notice-seq-row">
        <span class="notice-seq-pill">Notice #${seqLabel}</span>
        ${isLatest ? '<span class="notice-new-pill">NEW</span>' : ''}
      </div>
      <span class="notice-tag ${item.tagClass || 'advisory'}">${item.tag}</span>
      <span class="notice-date">${item.date}</span>
    </div>
    <div class="notice-info">
      <div class="notice-headline-wrap">
        <span class="notice-doc-badge" aria-hidden="true">PDF</span>
        <h3>${item.title}</h3>
      </div>
      <p>${item.summary}</p>
    </div>
    <div class="notice-actions">
      <a href="${mediaSrc}" target="_blank" rel="noopener" class="btn-pdf">${actionLabel}</a>
      <a href="${mediaSrc}" download class="btn-pdf-outline">Download</a>
    </div>
  `;
  return article;
}
