document.querySelector('[data-year]').textContent = new Date().getFullYear();

document.querySelector('[data-print]').addEventListener('click', () => {
  window.print();
});

document.querySelector('[data-download-pdf]').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const originalText = button.textContent;

  if (typeof window.html2pdf !== 'function') {
    window.print();
    return;
  }

  button.disabled = true;
  button.textContent = 'Membuat PDF...';
  document.body.classList.add('pdf-mode');

  try {
    await window.html2pdf()
      .set({
        margin: [6, 6, 6, 6],
        filename: 'CV-Azhar-Ridho-Rahmatillah-SMK.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#fffdf7', windowWidth: 1200 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] },
      })
      .from(document.querySelector('.page'))
      .save();
  } catch (error) {
    window.print();
  } finally {
    document.body.classList.remove('pdf-mode');
    button.disabled = false;
    button.textContent = originalText;
  }
});
