// On any ordinary website, let phones install it and play with no signal.
if (!globalThis.HOST && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.append(l);
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
