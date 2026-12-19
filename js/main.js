import { initializeAnimations } from './modules/animations.js';
import { initializeScrollReveal } from './modules/scroll-reveal.js';
import { initializeClipboard } from './components/clipboard.js';
import { initializeCrtDisplay } from './components/crt-display.js';
import { initializeProjectGallery } from './components/project-gallery.js';

initializeAnimations();
initializeCrtDisplay();
initializeProjectGallery();
initializeClipboard();
initializeScrollReveal();
