'use strict';

// The landing page uses the visitor's local clock for its visual preview.
(function updatePreviewClock() {
  const clock = document.getElementById('previewClock');
  if (!clock) return;

  const render = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  render();
  window.setInterval(render, 1000);
})();
