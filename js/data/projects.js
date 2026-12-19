export const worksData = [
      {
        num: '01',
        title: 'SynthCode: AI-Generated Code Detector',
        year: '2026',
        cats: ['ML & AI', 'FULL-STACK'],
        metric: '15,158 SAMPLES',
        tags: ['Python', 'FastAPI', 'Chrome Extension (Manifest V3)', 'CodeBERT', 'GitHub Actions CI'],
        desc: 'Token log-odds baseline on 15,158 labelled samples, CodeBERT fine-tuning pipeline, ensemble scorer with 6 code-style heuristics, automated tests & GitHub Actions CI.',
        visual: `
          <div class="relative h-28 rounded-xl bg-void border border-charcoal p-3 overflow-hidden flex flex-col justify-between">
            <div class="scanner-beam"></div>
            <div class="flex justify-between font-mono text-[9px] text-silver"><span>MANIFEST V3</span><span class="text-concrete">94.2%</span></div>
            <div class="flex items-end gap-1.5 h-12">
              <span class="bar-pulse bar-delay-0 flex-1 bg-concrete rounded-t"></span>
              <span class="bar-pulse bar-delay-200ms flex-1 bg-silver rounded-t"></span>
              <span class="bar-pulse bar-delay-350ms flex-1 bg-steel rounded-t"></span>
              <span class="bar-pulse bar-delay-500ms flex-1 bg-concrete rounded-t"></span>
              <span class="bar-pulse bar-delay-150ms flex-1 bg-silver rounded-t"></span>
            </div>
            <div class="font-mono text-[9px] text-steel">CODEBERT // ENSEMBLE</div>
          </div>`
      },
      {
        num: '02',
        title: 'AgriProcure: Farmer Procurement Center',
        year: '2026',
        cats: ['FULL-STACK'],
        metric: 'MYSQL + SQLITE',
        tags: ['Flask', 'SQL', 'JavaScript', 'REST APIs', 'MySQL', 'SQLite'],
        desc: 'Farmer registration, token slot booking, quality checks, weighment slips, demo payment ledger, REST APIs with land-based quota & moisture validation (MySQL + SQLite fallback).',
        visual: `
          <div class="relative h-28 rounded-xl bg-void border border-charcoal p-3 overflow-hidden flex flex-col justify-between">
            <div class="scanner-beam scanner-beam-delay-1s"></div>
            <div class="flex justify-between font-mono text-[9px] text-silver"><span>REST API</span><span class="text-concrete">200 OK</span></div>
            <div class="grid grid-cols-3 gap-2 font-mono text-[9px] text-center">
              <div class="bg-charcoal rounded p-1.5 text-concrete">QUOTA<br/>CHECK</div>
              <div class="bg-charcoal rounded p-1.5 text-silver">MOIST.<br/>VALID</div>
              <div class="bg-concrete text-void rounded p-1.5 font-bold">SLIP<br/>#409</div>
            </div>
            <div class="font-mono text-[9px] text-steel">LEDGER // FALLBACK READY</div>
          </div>`
      },
      {
        num: '03',
        title: 'Volunteer-AI: Volunteer Coordination Platform',
        year: '2026',
        cats: ['ML & AI', 'FULL-STACK'],
        metric: 'GSC 2026',
        tags: ['FastAPI', 'React', 'ML Recommendation', 'Demand Forecasting'],
        desc: 'ML recommendation engine matching volunteers by skills, location & availability + predictive demand/reliability model. (Google Solution Challenge 2026 prototype).',
        visual: `
          <div class="relative h-28 rounded-xl bg-void border border-charcoal p-3 overflow-hidden flex items-center gap-3">
            <div class="relative w-16 h-16 rounded-full border border-steel flex items-center justify-center shrink-0">
              <div class="spin-slow absolute inset-1 border-t-2 border-concrete rounded-full"></div>
              <span class="w-2 h-2 rounded-full bg-concrete"></span>
            </div>
            <div class="font-mono text-[10px] space-y-1 text-silver">
              <div class="text-concrete font-bold">MATCH: ACTIVE</div>
              <div>SKILLS + LOC</div>
              <div class="text-steel">FORECAST: ON</div>
            </div>
          </div>`
      },
      {
        num: '04',
        title: 'Titanic Survival Prediction',
        year: '2026',
        cats: ['ML & AI'],
        metric: '80.9% ACC',
        tags: ['Scikit-learn', 'XGBoost', 'GridSearchCV', 'RandomizedSearchCV', '5-Fold CV'],
        desc: 'Benchmarked 9 classification algorithms on a unified pipeline, 80.9% test accuracy with tuned Decision Tree (GridSearchCV, RandomizedSearchCV, 5-fold CV).',
        visual: `
          <div class="relative h-28 rounded-xl bg-void border border-charcoal p-3 overflow-hidden flex flex-col justify-between">
            <div class="flex justify-between font-mono text-[9px] text-silver"><span>9 MODELS</span><span class="text-concrete">5-FOLD CV</span></div>
            <div class="space-y-2">
              <div class="w-full h-2 bg-charcoal rounded-full overflow-hidden"><div class="h-full w-[80.9%] bg-concrete"></div></div>
              <div class="w-full h-2 bg-charcoal rounded-full overflow-hidden"><div class="h-full w-[76%] bg-silver"></div></div>
              <div class="w-full h-2 bg-charcoal rounded-full overflow-hidden"><div class="h-full w-[71%] bg-steel"></div></div>
            </div>
            <div class="font-mono text-[9px] text-steel">BEST: 80.9% TEST ACC</div>
          </div>`
      },
      {
        num: '05',
        title: 'Fashion-MNIST Image Classification',
        year: '2026',
        cats: ['ML & AI'],
        metric: '83% ACC',
        tags: ['PyTorch', 'ANN', 'Custom Dataset', 'DataLoader'],
        desc: '4-layer fully connected network (784-128-64-32→10) with custom Dataset/DataLoader pipeline, achieving 83% test accuracy.',
        visual: `
          <div class="relative h-28 rounded-xl bg-void border border-charcoal p-3 overflow-hidden flex flex-col justify-between">
            <div class="flex justify-between font-mono text-[9px] text-silver"><span>PYTORCH</span><span class="text-concrete">83% ACC</span></div>
            <div class="flex items-center justify-between gap-1 font-mono text-[9px] font-bold">
              <span class="bg-concrete text-void px-1.5 py-2 rounded">784</span>
              <span class="text-steel">→</span>
              <span class="bg-silver text-void px-1.5 py-1.5 rounded">128</span>
              <span class="text-steel">→</span>
              <span class="bg-steel text-concrete px-1.5 py-1 rounded">64</span>
              <span class="text-steel">→</span>
              <span class="bg-charcoal border border-steel text-concrete px-1.5 py-1 rounded">10</span>
            </div>
            <div class="font-mono text-[9px] text-steel">CUSTOM DATALOADER</div>
          </div>`
      }
    ];
