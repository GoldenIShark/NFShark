/* Shared page initialization. Feature flags preserve each page's previous behavior. */
(() => {
  "use strict";
  const features = new Set((document.currentScript?.dataset.features || "").split(/\s+/).filter(Boolean));
  if (features.has("loading")) {
/* Menutup loader NFShark setelah dokumen dan aset pemuatan awal selesai. */
(() => {
  'use strict';

  const loader = document.getElementById('nf-page-loader');
  if (!loader) return;

  const hideLoader = () => {
    if (!loader.isConnected || loader.classList.contains('is-hiding')) return;

    loader.classList.add('is-hiding');
    const removeLoader = () => loader.remove();

    loader.addEventListener('transitionend', (event) => {
      if (event.target === loader && event.propertyName === 'opacity') removeLoader();
    }, { once: true });

    window.setTimeout(removeLoader, 400);
  };

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader, { once: true });
  }
})();

  }
  if (features.has("skeleton")) {
(() => {
  'use strict';

  document.documentElement.classList.add('nf-skeleton-loading');

  const textSelector = 'h1,h2,h3,h4,h5,h6,p,li,a,button,label,legend,small,strong,em,blockquote,figcaption,summary,input,textarea,select';
  const ignoredSelector = '[hidden],[aria-hidden="true"],script,style,noscript,template,#nf-page-loader,.nf-page-loader';

  const isVisible = (element) => {
    if (element.matches(ignoredSelector) || element.closest(ignoredSelector)) return false;
    return !!(element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
  };

  const prepare = (root = document) => {
    root.querySelectorAll(textSelector).forEach((element) => {
      if (!isVisible(element) || !element.textContent.trim() && !element.matches('input,textarea,select,button')) return;
      element.setAttribute('data-nf-skeleton', '');
    });

    root.querySelectorAll('img').forEach((image) => {
      if (image.complete) return;
      image.setAttribute('data-nf-skeleton-media', '');
      const finish = () => image.removeAttribute('data-nf-skeleton-media');
      image.addEventListener('load', finish, { once: true });
      image.addEventListener('error', finish, { once: true });
    });

    root.querySelectorAll('iframe').forEach((frame) => {
      const wrapper = frame.parentElement;
      if (!wrapper || frame.dataset.nfSkeletonBound) return;
      frame.dataset.nfSkeletonBound = 'true';
      wrapper.setAttribute('data-nf-skeleton-frame', '');
      const finish = () => wrapper.removeAttribute('data-nf-skeleton-frame');
      frame.addEventListener('load', finish, { once: true });
      frame.addEventListener('error', finish, { once: true });
    });
  };

  const finishText = () => {
    document.querySelectorAll('[data-nf-skeleton]').forEach((element) => element.removeAttribute('data-nf-skeleton'));
    document.documentElement.classList.remove('nf-skeleton-loading');
  };

  prepare();

  const observer = new MutationObserver((records) => {
    records.forEach((record) => record.addedNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) prepare(node);
    }));
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  const finishWhenReady = async () => {
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }
    finishText();
    observer.disconnect();
  };

  if (document.readyState === 'complete') {
    finishWhenReady();
  } else {
    window.addEventListener('load', finishWhenReady, { once: true });
  }
})();
  }
  if (features.has("touch")) {
/* NFShark press feedback and tap ring
 * Halaman arsip history tidak memuat file ini.
 */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) return;

  const MAX_RINGS = 5;
  const DURATION = 280;
  const PRESS_TARGETS = 'a[href], button, input[type="button"], input[type="submit"], input[type="reset"], summary, [role="button"]';
  const activeRipples = new Set();
  const pointerPresses = new Map();
  const keyboardPresses = new Set();

  const getElement = (target) => target instanceof Element ? target : target.parentElement;
  const getPressTarget = (target) => getElement(target)?.closest(PRESS_TARGETS);

  function syncPressState(element) {
    let pointerPressed = false;
    for (const pressedElement of pointerPresses.values()) {
      if (pressedElement === element) {
        pointerPressed = true;
        break;
      }
    }
    element.classList.toggle('is-pressed', pointerPressed || keyboardPresses.has(element));
  }

  function releasePointer(event) {
    const element = pointerPresses.get(event.pointerId);
    if (!element) return;
    pointerPresses.delete(event.pointerId);
    syncPressState(element);
  }

  document.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const target = getElement(event.target);
    if (!target || target.closest('[data-no-touch-ripple]')) return;

    const pressTarget = target.closest(PRESS_TARGETS);
    if (pressTarget) {
      pressTarget.classList.add('nf-press-feedback');
      pointerPresses.set(event.pointerId, pressTarget);
      syncPressState(pressTarget);
    }

    if (target.closest(`${PRESS_TARGETS}, input, textarea, select, label, [contenteditable]`)) return;

    if (activeRipples.size >= MAX_RINGS) {
      const oldest = activeRipples.values().next().value;
      if (oldest) {
        oldest.remove();
        activeRipples.delete(oldest);
      }
    }

    const ripple = document.createElement('span');
    ripple.className = 'nf-touch-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.left = event.clientX + 'px';
    ripple.style.top = event.clientY + 'px';

    document.body.appendChild(ripple);
    activeRipples.add(ripple);

    const cleanup = () => {
      ripple.remove();
      activeRipples.delete(ripple);
    };

    ripple.addEventListener('animationend', cleanup, { once: true });
    window.setTimeout(cleanup, DURATION + 150);
  }, { passive: true });

  window.addEventListener('pointerup', releasePointer, true);
  window.addEventListener('pointercancel', releasePointer, true);

  document.addEventListener('keydown', (event) => {
    if (event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return;
    const element = getPressTarget(event.target);
    if (!element) return;
    element.classList.add('nf-press-feedback');
    keyboardPresses.add(element);
    syncPressState(element);
  });

  document.addEventListener('keyup', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const pressedElements = [...keyboardPresses];
    keyboardPresses.clear();
    pressedElements.forEach(syncPressState);
  });

  window.addEventListener('blur', () => {
    const pressedElements = new Set([...pointerPresses.values(), ...keyboardPresses]);
    pointerPresses.clear();
    keyboardPresses.clear();
    pressedElements.forEach(syncPressState);
  });
})();

  }
})();
