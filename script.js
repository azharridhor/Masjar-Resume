document.querySelector('[data-year]').textContent = new Date().getFullYear();

document.querySelector('[data-print]').addEventListener('click', () => {
  window.print();
});
