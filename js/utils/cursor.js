export function bindCursorTargets() {
  const cursorRing = document.getElementById('custom-cursor-ring');
  const cursorLabel = document.getElementById('cursor-label');

  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorRing.classList.add('is-expanded');
      cursorLabel.textContent = el.getAttribute('data-cursor');
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('is-expanded');
      cursorLabel.textContent = '';
    });
  });
}
