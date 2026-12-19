import { worksData } from '../data/projects.js';
import { bindCursorTargets } from '../utils/cursor.js';

export function initializeProjectGallery() {
  const worksGrid = document.getElementById('works-grid');
  function renderWorks(filter = 'ALL') {
    const list = filter === 'ALL' ? worksData : worksData.filter((w) => w.cats.includes(filter));
    worksGrid.innerHTML = list.map((w) => `
      <article
        tabindex="0"
        role="button"
        data-cursor="VIEW"
        data-project-num="${w.num}"
        class="project-card bg-charcoal/25 border border-charcoal hover:border-silver rounded-2xl p-5 flex flex-col justify-between cursor-pointer"
      >
        <div>
          <div class="flex items-center justify-between mb-3 font-mono text-[11px]">
            <span class="text-silver font-bold">${w.num} // ${w.year}</span>
            <span class="px-2 py-0.5 rounded bg-charcoal border border-steel text-concrete font-bold">${w.metric}</span>
          </div>
          <div class="mb-4">${w.visual}</div>
          <h3 class="font-display font-bold text-xl text-concrete leading-snug mb-2">${w.title}</h3>
          <p class="text-xs sm:text-sm text-silver leading-relaxed mb-4 line-clamp-3">${w.desc}</p>
        </div>
        <div class="pt-3 border-t border-charcoal flex items-center justify-between font-mono text-[11px] font-bold uppercase text-concrete">
          <span>Inspect Build</span>
          <span>↗</span>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('.project-card').forEach((card) => {
      const openProject = () => openModal(card.dataset.projectNum);
      card.addEventListener('click', openProject);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProject();
        }
      });
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 10).toFixed(2)}deg) rotateY(${((x - 0.5) * 10).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });

    bindCursorTargets();
  }

  // Animated Filter Sliding Indicator
  const indicator = document.getElementById('filter-indicator');
  const filterBtns = document.querySelectorAll('.filter-btn');
  function moveIndicator(btn) {
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
    filterBtns.forEach((b) => {
      b.classList.remove('text-void');
      b.classList.add('text-concrete');
    });
    btn.classList.remove('text-concrete');
    btn.classList.add('text-void');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      moveIndicator(btn);
      renderWorks(btn.getAttribute('data-filter'));
    });
  });

  // Modal
  const modal = document.getElementById('case-modal');
  function openModal(num) {
    const w = worksData.find((item) => item.num === num);
    if (!w) return;
    document.getElementById('modal-num').textContent = w.num;
    document.getElementById('modal-year').textContent = w.year;
    document.getElementById('modal-title').textContent = w.title;
    document.getElementById('modal-metric').textContent = w.metric;
    document.getElementById('modal-desc').textContent = w.desc;
    document.getElementById('modal-tags').innerHTML = w.tags.map((t) =>
      `<span class="px-2.5 py-1 rounded bg-charcoal border border-steel font-mono text-xs text-concrete">${t}</span>`
    ).join('');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Init
  window.addEventListener('load', () => {
    renderWorks('ALL');
    moveIndicator(filterBtns[0]);
  });
}
