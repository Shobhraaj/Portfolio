export function initializeCrtDisplay() {
  // 6. CRT SCREEN CYCLING ON ML CORE UNIT
  // =========================================================================
  let crtIdx = 0;
  const crtIds = ['crt-0', 'crt-1', 'crt-2', 'crt-3'];
  function cycleCrt(step = 1) {
    document.getElementById(crtIds[crtIdx]).classList.add('hidden');
    crtIdx = (crtIdx + step + crtIds.length) % crtIds.length;
    document.getElementById(crtIds[crtIdx]).classList.remove('hidden');
    document.getElementById('crt-label').textContent = `0${crtIdx + 1}/04`;
  }
  document.querySelectorAll('[data-crt-step]').forEach((button) => {
    button.addEventListener('click', () => cycleCrt(Number(button.dataset.crtStep)));
  });
  setInterval(() => cycleCrt(1), 3500);

  // =========================================================================
}
