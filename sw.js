'use strict';

importScripts('/shared/sw-core.js?v=1');

self.initShellServiceWorker({
  cacheName: 'private-memory-shell-v3',
  cachePrefix: 'private-memory-shell-',
  allowPrefixes: [new URL('./', self.location).pathname],
  shellUrls: [
    './',
    './manifest.webmanifest?v=10',
    './assets/favicon.ico?v=10',
    './assets/favicon.svg?v=10',
    './assets/favicon-32.png?v=10',
    './assets/favicon-16.png?v=10',
    './assets/icon-180.png?v=10',
    './assets/icon-192.png?v=10',
    './assets/icon-512.png?v=10',
    './site/app.css?v=10',
    './site/app.js?v=10',
  ],
});
