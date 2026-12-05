/* Only reviewed static application files are cached. No Google responses or journal data. */
const BUILD = {"files": ["assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/branding/journal-mark.png", "assets/assets/fonts/DaybookSans-Bold.ttf", "assets/assets/fonts/DaybookSans-Italic.ttf", "assets/assets/fonts/DaybookSans-Regular.ttf", "assets/assets/fonts/LICENSE.txt", "assets/fonts/MaterialIcons-Regular.otf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "canvaskit/webparagraph/canvaskit.js", "canvaskit/webparagraph/canvaskit.wasm", "favicon.png", "flutter_bootstrap.js", "google_auth.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "index.html", "main.dart.js", "manifest.json", "offline.js", "transcription_worker.js", "vault_bridge.js", "voice_notes.js"], "sha256": {"assets/AssetManifest.bin": "fb474697ac50d7484c60c0f386c5415496761b8ae37dbb0d8a659640c1cd64a6", "assets/AssetManifest.bin.json": "45eed5e07a668d372474966f0fad66cf5ab9a3e4c797c5f50cf64e32df58d5cd", "assets/FontManifest.json": "429ca187432e46d8937d7e816c87af0828510844f85e4885c956b67b34ad6290", "assets/NOTICES": "73903ea4f6e252e366629b74213f6bfa79d74f59588c5b66661ff660c73ad8df", "assets/assets/branding/journal-mark.png": "3b871b5e82f8c361679d80897c657f1a574b40c5ecd9303be705e279618dc1ca", "assets/assets/fonts/DaybookSans-Bold.ttf": "7d0b991ee3e0be7af01ad7ea8cd2beea6c00a25e679a0226b6737f079aafff86", "assets/assets/fonts/DaybookSans-Italic.ttf": "5fce8b6f8ba9f4d19f0d535e241d56a2b8e72bb07e7df711d968d092ef7f9fca", "assets/assets/fonts/DaybookSans-Regular.ttf": "79e851404657dac2106b3d22ad256d47824a9a5765458edb72c9102a45816d95", "assets/assets/fonts/LICENSE.txt": "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30", "assets/fonts/MaterialIcons-Regular.otf": "3ed2c73a31685fd2665b04490cac93bc32ff05915633fe2e940d448c19b8d088", "assets/shaders/ink_sparkle.frag": "2dca5ab93d4ec29e963f996f3916320ba60825e9537dfb149a68008c7a16b026", "assets/shaders/stretch_effect.frag": "ab412f07a5b9b50b67a885b24dbe16929738ae28630407d6490c924caf0a3220", "canvaskit/canvaskit.js": "bb559f6080c7d312ac2a912b4abec9f68ff3d3022d4a603c7796b9b31460642b", "canvaskit/canvaskit.wasm": "fbed517a43e82452404446683f00f2e876d835aed84410695759e67b6bb01cd3", "canvaskit/chromium/canvaskit.js": "6018b12bd8ed37e6952eee72d59c1cf7ad707ccdb74a0a45190010f77edd9068", "canvaskit/chromium/canvaskit.wasm": "ae8ff1d858140f7b1300ced3fa89fb8c9dce0a400a0f4f1e11f6dcfb3315fdcf", "canvaskit/webparagraph/canvaskit.js": "3110e3e4d9b7b5657d336f253aaca8acca5777cde9319fb69ac302d6ff5a8b23", "canvaskit/webparagraph/canvaskit.wasm": "0ce1b05082efdc8529550e8a01f6ff0593972d55525035010e26f5600aa9f254", "favicon.png": "e43cca4656c8b4ac575222a8b76d92b0e3c7259df33980ae27c12ae300a0ea3f", "flutter_bootstrap.js": "8dddacbd9493486fcb2e6a4cd014afd3d5feb016993709e27707785952bae3e1", "google_auth.js": "697dd91e390b4b9bc1563bc52347ad4acb337e3382f9856f45dff6b939a0ab47", "icons/Icon-192.png": "9f5504ee3d40adb8e3c2d08c74502994c1c18abd3cfdace098aec26cde820b94", "icons/Icon-512.png": "d269112116d77f513faab8ca1f39cfb701c28bfccbedd93a11e9ac0cb9875408", "icons/Icon-maskable-192.png": "9f5504ee3d40adb8e3c2d08c74502994c1c18abd3cfdace098aec26cde820b94", "icons/Icon-maskable-512.png": "d269112116d77f513faab8ca1f39cfb701c28bfccbedd93a11e9ac0cb9875408", "index.html": "b83c641b57d9c93fe305132fb08c1e5d49ec49d8758c4b6ceb6391da7f6b147f", "main.dart.js": "addd830064ddce45a7869aaa2a7fa7aeb426e38850c6034d796d7678d081a66e", "manifest.json": "90b9584bb6f7fef823e6e6306992b12b1b503371fbc710114f0dfae48b298f3e", "offline.js": "e9442fd15e3fc67b865a5d3298296adfe49b13fd800b4fd85f537119f96150b2", "transcription_worker.js": "6c4d6754fd5a60ad62ac38e785a6cd37943338e24ec9b5fc86942c9e07fba82e", "vault_bridge.js": "df6bbd4335fe2eb364e82568dbb09a89bd5357ae86e730ddc360224fdfaec137", "voice_notes.js": "3f28da2b5fb2ebb692c5fc6553d948f7dc190b296eb261f0fc0d0bacd1ff6ae7"}, "version": "0050479c9944988fd8ce"};
const PREFIX = 'daybook-journal-offline-';
const CACHE = PREFIX + BUILD.version;
const READY = new URL('__daybook_offline_ready__', self.registration.scope).href;
let preparing;
async function readyCache() {
  const names = [CACHE, ...(await caches.keys()).filter(n => n.startsWith(PREFIX) && n !== CACHE).reverse()];
  for (const name of names) {
    const cache = await caches.open(name);
    if (await cache.match(READY)) return cache;
  }
  return null;
}
async function prepare() {
  if(!BUILD.files.length)throw new Error('Offline files are not built.');
  const cache = await caches.open(CACHE);
  if (await cache.match(READY)) return {ready:true, count:BUILD.files.length, version:BUILD.version};
  let index = 0;
  const workers = Array.from({length:Math.min(4, BUILD.files.length)}, async () => {
    while (index < BUILD.files.length) {
      const file = BUILD.files[index++];
      const url = new URL(file, self.registration.scope).href;
      const response = await fetch(url, {cache:'reload', credentials:'same-origin'});
      if (!response.ok || response.type === 'opaque') throw new Error('An offline file could not be downloaded.');
      const expected = BUILD.sha256?.[file];
      if (expected) {
        const bytes = await response.clone().arrayBuffer();
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        const actual = Array.from(new Uint8Array(digest), byte =>
          byte.toString(16).padStart(2, '0')).join('');
        if (actual !== expected) throw new Error('An offline file has the wrong release checksum.');
      }
      await cache.put(url, response);
    }
  });
  await Promise.all(workers);
  // Commit readiness only after every required file is confirmed present.
  for (const file of BUILD.files) if (!await cache.match(new URL(file,self.registration.scope).href)) throw new Error('Offline verification failed.');
  await cache.put(READY, new Response(JSON.stringify({version:BUILD.version, count:BUILD.files.length})));
  const old = (await caches.keys()).filter(n => n.startsWith(PREFIX) && n !== CACHE);
  for (const name of old.slice(0,-1)) await caches.delete(name);
  return {ready:true, count:BUILD.files.length, version:BUILD.version};
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  const reply = value => event.ports?.[0]?.postMessage(value);
  const action = event.data?.action;
  if (action === 'prepare') {
    preparing ||= prepare().finally(() => {preparing=undefined;});
    event.waitUntil(preparing.then(reply).catch(() => reply({ready:false,error:'Offline files are incomplete. Reconnect and prepare them again. Your journal is kept.'})));
  } else if (action === 'status') {
    event.waitUntil((async()=>{const cache=await readyCache();reply({ready:!!cache, current:!!(await (await caches.open(CACHE)).match(READY)), version:BUILD.version});})());
  }
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url), scope = new URL(self.registration.scope);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async()=>{
      const cache = await readyCache();
      return await cache?.match(new URL('index.html',scope).href) || new Response('Daybook is not ready to open offline. Reconnect once and use Settings > Offline readiness.', {status:503,headers:{'Content-Type':'text/plain'}});
    }));
    return;
  }
  const relative = url.pathname.slice(scope.pathname.length);
  if (!BUILD.files.includes(relative)) return;
  const version = url.searchParams.get('v');
  if (version && !/^[a-zA-Z0-9_-]+$/.test(version)) return;
  event.respondWith((async()=>{
    if (version) {
      // A page can request an older release during an update or offline reload.
      // Its scripts must come from that release's complete cache.
      const name = PREFIX + version;
      if ((await caches.keys()).includes(name)) {
        const cache = await caches.open(name);
        if (await cache.match(READY)) {
          const cached = await cache.match(new URL(relative, scope).href);
          if (cached) return cached;
        }
      }
      return fetch(request);
    }
    const cache = await readyCache();
    const cached = await cache?.match(new URL(relative, scope).href);
    return cached || fetch(request);
  })());
});
