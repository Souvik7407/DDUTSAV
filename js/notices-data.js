/* ==========================================================================
   DOOARS UTSAV 2027 — SEQUENTIAL OFFICIAL NOTICES ARCHIVE
   Add new notices in sequential order at the bottom of DOOARS_NOTICES.
   index.html automatically shows ONLY the latest 4; notice.html shows ALL.
   ========================================================================== */

window.DOOARS_NOTICES = [
  {
    seq: 1,
    code: 'Notice #01',
    tag: 'ADMINISTRATION',
    tagClass: 'advisory',
    category: 'administration',
    date: '20 Nov 2026',
    title: 'Central Organizing Committee & Sub-Committee Coordination Schedule',
    summary: 'Schedule of Stage, Stall, Security, and Hospitality sub-committee meetings at Utsav Bhavan, Alipurduar.',
    pdf: 'assets/notices/notice-05-committee-circular-2027.pdf'
  },
  {
    seq: 2,
    code: 'Notice #02',
    tag: 'VOLUNTEERS',
    tagClass: 'cultural',
    category: 'administration',
    date: '24 Nov 2026',
    title: 'Eco-Volunteer & Fairground Marshal Enrollment Notice 2027',
    summary: 'College students and NSS/NCC volunteers from Alipurduar and Dooars invited to register for green fairground duty.',
    pdf: 'assets/notices/notice-06-volunteer-registration-2027.pdf'
  },
  {
    seq: 3,
    code: 'Notice #03',
    tag: 'SISHU MONCHO',
    tagClass: 'cultural',
    category: 'cultural',
    date: '26 Nov 2026',
    title: 'Sishu Moncho Sit & Draw, Wildlife Quiz & Recitation Guidelines',
    summary: 'Group A, B, and C school competition rules and registration dates for Alipurduar district students.',
    pdf: 'assets/notices/notice-07-sishu-moncho-competition-2027.pdf'
  },
  {
    seq: 4,
    code: 'Notice #04',
    tag: 'PUBLICATION',
    tagClass: 'souvenir',
    category: 'publication',
    date: '28 Nov 2026',
    title: 'Call for Articles & Photos — Dooars Utsav Smaranika 2027',
    summary: 'Submission rules for writers, wildlife photographers, and historians documenting Dooars culture and ecology.',
    pdf: 'assets/notices/notice-04-souvenir-publication-call.pdf'
  },
  {
    seq: 5,
    code: 'Notice #05',
    tag: 'TRAFFIC & SAFETY',
    tagClass: 'advisory',
    category: 'administration',
    date: '01 Dec 2026',
    title: 'Traffic Regulation, Parking & Plastic-Free Fairground Advisory',
    summary: 'Visitor parking zones, emergency medical booths, and eco-friendly compliance rules for 2nd Jan – 11th Jan 2027.',
    pdf: 'assets/notices/notice-03-traffic-security-advisory.pdf'
  },
  {
    seq: 6,
    code: 'Notice #06',
    tag: 'AUDITIONS',
    tagClass: 'cultural',
    category: 'cultural',
    date: '03 Dec 2026',
    title: 'Lokomoncho & Sishu Moncho Cultural Audition Schedule',
    summary: 'Registration guidelines for Rajbanshi, Adivasi, Nepali folk troupes, and school student performers across Dooars.',
    pdf: 'assets/notices/notice-02-artist-audition-lokomoncho.pdf'
  },
  {
    seq: 7,
    code: 'Notice #07',
    tag: 'STALL BOOKING',
    tagClass: 'urgent',
    category: 'stalls',
    date: '05 Dec 2026',
    title: 'Handicraft, SHG, Book Fair & Food Stall Allotment 2027',
    summary: 'Application schedule, stall dimensions, and registration desk timings at Utsav Bhavan, Alipurduar (Last date: 20 Dec 2026).',
    pdf: 'assets/notices/notice-01-stall-booking-2027.pdf'
  },
  {
    seq: 8,
    code: 'Notice #08',
    tag: 'PRESS & MEDIA',
    tagClass: 'urgent',
    category: 'administration',
    date: '07 Dec 2026',
    title: 'Press Accreditation & Official Media Pass Issuance 2027',
    summary: 'Print, electronic, and digital media journalists covering Dooars Utsav 2027 can apply for official passes by 28 Dec 2026.',
    pdf: 'assets/notices/notice-08-press-media-accreditation-2027.pdf'
  }
];

function createNoticeRowElement(item, latestThreshold) {
  const article = document.createElement('article');
  article.className = 'notice-row';
  const seqLabel = String(item.seq).padStart(2, '0');
  const isLatest = typeof latestThreshold === 'number' && item.seq >= latestThreshold;

  article.innerHTML = `
    <div class="notice-meta">
      <div class="notice-seq-row">
        <span class="notice-seq-pill">Seq #${seqLabel}</span>
        ${isLatest ? '<span class="notice-new-pill">LATEST</span>' : ''}
      </div>
      <span class="notice-tag ${item.tagClass}">${item.tag}</span>
      <span class="notice-date">${item.date}</span>
    </div>
    <div class="notice-info">
      <h3>${item.code}: ${item.title}</h3>
      <p>${item.summary}</p>
    </div>
    <div class="notice-actions">
      <a href="${item.pdf}" target="_blank" rel="noopener" class="btn-pdf">View PDF</a>
      <a href="${item.pdf}" download class="btn-pdf-outline">Download</a>
    </div>
  `;
  return article;
}
