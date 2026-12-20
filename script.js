document.querySelector('[data-year]').textContent = new Date().getFullYear();

document.querySelector('[data-print]').addEventListener('click', () => {
  window.print();
});

// ATS-friendly PDF: real selectable text, single column, standard headings,
// no images, tables, icons, or multi-column layout.
document.querySelector('[data-download-pdf]').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const originalText = button.textContent;

  if (!window.jspdf || typeof window.jspdf.jsPDF !== 'function') {
    window.print();
    return;
  }

  button.disabled = true;
  button.textContent = 'Membuat PDF...';

  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

    doc.setProperties({
      title: 'CV Azhar Ridho Rahmatillah - Lulusan SMK',
      author: 'Azhar Ridho Rahmatillah',
      subject: 'Curriculum Vitae - Pekerja Operasional dan Teknis',
      keywords: 'operasional, administrasi, customer service, data entry, Microsoft Excel, Teknik Elektronika Industri',
    });

    const margin = 14;
    const pageWidth = 210;
    const pageHeight = 297;
    const contentWidth = pageWidth - margin * 2;
    let y = 15;

    const ensureSpace = (height) => {
      if (y + height > pageHeight - 12) {
        doc.addPage();
        y = 15;
      }
    };

    const addLines = (lines, lineHeight = 4.15) => {
      lines.forEach((line) => {
        ensureSpace(lineHeight);
        doc.text(line, margin, y);
        y += lineHeight;
      });
    };

    const addParagraph = (text) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      addLines(doc.splitTextToSize(text, contentWidth));
    };

    const addBullet = (text) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      const lines = doc.splitTextToSize(text, contentWidth - 6);
      lines.forEach((line, index) => {
        ensureSpace(4.15);
        if (index === 0) doc.text('-', margin, y);
        doc.text(line, margin + 6, y);
        y += 4.15;
      });
    };

    const addHeading = (text) => {
      y += 3.2;
      ensureSpace(9);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(20, 83, 45);
      doc.text(text, margin, y);
      y += 1.8;
      doc.setDrawColor(183, 121, 31);
      doc.setLineWidth(0.35);
      doc.line(margin, y, pageWidth - margin, y);
      doc.setTextColor(0, 0, 0);
      y += 4.6;
    };

    const addRole = (title, meta) => {
      ensureSpace(9);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.6);
      addLines(doc.splitTextToSize(title, contentWidth), 4.3);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      addLines(doc.splitTextToSize(meta, contentWidth), 4.1);
      y += 0.8;
    };

    // Header
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('AZHAR RIDHO RAHMATILLAH', pageWidth / 2, y, { align: 'center' });
    y += 6.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text('Pekerja Operasional dan Teknis', pageWidth / 2, y, { align: 'center' });
    y += 5.2;

    doc.setFontSize(9.2);
    doc.text(
      'Cirebon, Jawa Barat | +62-8211-6208-929 | azharridhor@gmail.com',
      pageWidth / 2,
      y,
      { align: 'center' },
    );
    y += 4.6;
    doc.text(
      'linkedin.com/in/azharridhor | github.com/azharridhor',
      pageWidth / 2,
      y,
      { align: 'center' },
    );
    y += 2.5;

    addHeading('PROFIL PROFESIONAL');
    addParagraph(
      'Pekerja operasional dan teknis yang disiplin, teliti, serta siap berkontribusi penuh waktu. ' +
      'Memiliki pengalaman kerja 1-2 tahun di bidang operasional layanan yang mencakup pelayanan pelanggan, ' +
      'transaksi harian, administrasi data, hingga koordinasi jadwal dan pengawasan karyawan. ' +
      'Memiliki dasar keterampilan teknis di bidang informatika dan elektronika industri, serta terbiasa ' +
      'mengoperasikan Microsoft Word, Microsoft Excel, dan Google Forms. Cepat beradaptasi, komunikatif, ' +
      'dan mampu bekerja secara mandiri maupun dalam tim.',
    );

    addHeading('PENGALAMAN KERJA');
    addRole('Staff Operasional - Laundry KOIN Sejam UMY', 'Yogyakarta | 2025 - 2026');
    [
      'Menjalankan kegiatan operasional harian dan memastikan seluruh alur pelayanan berjalan sesuai prosedur.',
      'Melayani pelanggan secara langsung, menerima pesanan, serta memberikan informasi layanan dengan ramah dan jelas.',
      'Menangani transaksi pembayaran dan pencatatan pesanan pelanggan secara akurat.',
      'Melakukan tugas administrasi serta penginputan data operasional harian.',
      'Membantu menyusun jadwal kerja, berkoordinasi, dan mengawasi pelaksanaan tugas karyawan.',
    ].forEach(addBullet);

    y += 2;
    addRole(
      'Peserta PKL / Prakerin - Balai Yasa PT Kereta Api Indonesia (Persero) Tegal',
      'Tegal, Jawa Tengah | 2018',
    );
    [
      'Membantu teknisi dalam pemeriksaan, perawatan, dan perbaikan komponen kelistrikan serta sistem elektronika sarana perkeretaapian.',
      'Melakukan pengecekan dan pengukuran rangkaian menggunakan alat ukur kelistrikan sesuai prosedur operasional standar (SOP).',
      'Mendukung pemeliharaan berkala serta mendokumentasikan hasil pengecekan harian di bengkel kerja.',
    ].forEach(addBullet);

    addHeading('PENGALAMAN ORGANISASI DAN PROYEK');
    addRole('Relawan / Tim Pengembang Aplikasi - Program Pengabdian Masyarakat', 'Yogyakarta');
    [
      'Berkolaborasi dalam tim lintas bidang untuk merencanakan dan melaksanakan kegiatan masyarakat, termasuk edukasi kesehatan terkait Penyakit Tidak Menular (PTM) bersama pihak Puskesmas.',
      'Berpartisipasi dalam merancang dan mengimplementasikan aplikasi sistem informasi berbasis Android untuk mendukung kebutuhan informasi masyarakat.',
      'Menyusun dokumentasi kegiatan serta mendukung penyampaian presentasi hasil program.',
    ].forEach(addBullet);

    addHeading('PENDIDIKAN');
    addRole('SMK Negeri 1 Cirebon - Teknik Elektronika Industri', 'Cirebon, Jawa Barat | 2016 - 2019');

    addHeading('KETERAMPILAN');
    [
      'Operasional dan Administrasi: pengelolaan operasional harian, data entry, pencatatan transaksi, pengaturan jadwal kerja, koordinasi dan pengawasan tim.',
      'Pelayanan dan Kerja Tim: customer service, komunikasi efektif, kerja sama tim, adaptabilitas, dan problem solving.',
      'Komputer dan Aplikasi: Microsoft Word, Microsoft Excel, Google Forms, dasar pemrograman web dan pengelolaan database (PHP, MySQL), serta troubleshooting perangkat lunak dasar.',
    ].forEach(addBullet);

    doc.save('CV-Azhar-Ridho-Rahmatillah-SMK.pdf');
  } catch (error) {
    window.print();
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
});
