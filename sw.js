// Il prezzo dei ricordi — service worker (1.1 ✦ G66)
// Tiene sul telefono tutto il gioco, così si gioca anche senza internet.
// Una versione nuova si scarica in silenzio e parte alla prossima apertura: mai a metà partita.
const CACHE = 'prezzo-ricordi-702da3fcda7b';
const FILE = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "favicon-64.png", "icona-192.png", "icona-512.png", "icona-maschera-192.png", "icona-maschera-512.png", "A01.webp", "A02.webp", "A03.webp", "A04.webp", "A05.webp", "A06.webp", "A07.webp", "A08.webp", "A09.webp", "A10.webp", "A11.webp", "A12.webp", "A13.webp", "A14.webp", "B01.webp", "B02.webp", "B03.webp", "B04.webp", "B05.webp", "B06.webp", "B07.webp", "B08.webp", "B09.webp", "B10.webp", "B11.webp", "B12.webp", "B13.webp", "B14.webp", "M01.webp", "M02.webp", "M03.webp", "M04.webp", "M05.webp", "M06.webp", "M07.webp", "N01.webp", "S01.webp", "S02.webp", "S03.webp", "S04.webp", "S05.webp", "S06.webp", "S07.webp", "V01.webp", "V02.webp", "V03.webp", "V04.webp", "V05.webp", "V06.webp", "V07.webp", "dorso.webp", "fam-gomitolo.webp", "fam-lumaca.webp", "fam-pesce.webp", "fam-riccio.webp", "luogo-contrade.webp", "luogo-costa.webp", "luogo-foglialuna.webp", "luogo-fontane.webp", "luogo-sotterranea.webp", "luogo-squarcio.webp", "luogo-statue.webp", "audio/effetti/brucia.mp3", "audio/effetti/bustina.mp3", "audio/effetti/carta-gioca.mp3", "audio/effetti/carta-rara.mp3", "audio/effetti/carta-tocca.mp3", "audio/effetti/fine-turno.mp3", "audio/effetti/legame.mp3", "audio/effetti/luogo-perso.mp3", "audio/effetti/luogo-vinto.mp3", "audio/effetti/sbiadisci.mp3", "audio/effetti/sconfitta.mp3", "audio/effetti/scopri.mp3", "audio/effetti/vittoria.mp3", "audio/musica/casa.mp3", "audio/musica/tavolo.mp3", "audio/voce/benvenuto1.mp3", "audio/voce/benvenuto2.mp3", "audio/voce/bruciato.mp3", "audio/voce/consiglio1.mp3", "audio/voce/consiglio3.mp3", "audio/voce/consiglio6.mp3", "audio/voce/famiglio.mp3", "audio/voce/guida-persa.mp3", "audio/voce/guida-vinta.mp3", "audio/voce/guida01.mp3", "audio/voce/guida02.mp3", "audio/voce/guida03.mp3", "audio/voce/guida04.mp3", "audio/voce/guida05.mp3", "audio/voce/guida06.mp3", "audio/voce/guida07.mp3", "audio/voce/guida08.mp3", "audio/voce/guida09.mp3", "audio/voce/guida10.mp3", "audio/voce/guida12.mp3", "audio/voce/guida13.mp3", "audio/voce/pareggio1.mp3", "audio/voce/regole1.mp3", "audio/voce/regole2.mp3", "audio/voce/regole3.mp3", "audio/voce/regole4.mp3", "audio/voce/regole5.mp3", "audio/voce/regole6.mp3", "audio/voce/sbiadire.mp3", "audio/voce/scendi-facile.mp3", "audio/voce/scendi-gentile.mp3", "audio/voce/scendi-medio.mp3", "audio/voce/scendi-normale.mp3", "audio/voce/sconfitta1.mp3", "audio/voce/sconfitta2.mp3", "audio/voce/vittoria1.mp3", "audio/voce/vittoria2.mp3"];
self.addEventListener('install', e => {
  // la versione nuova prende il posto della vecchia subito: la pagina aperta non si ricarica, ma i file nuovi sono pronti
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('prezzo-ricordi-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const u = new URL(r.url); u.search = ''; u.hash = '';
  const delGioco = FILE.some(f => new URL(f, self.registration.scope).href === u.href);
  if (delGioco) {
    // file del gioco: prima la copia sul telefono (si apre subito, anche senza rete)
    e.respondWith(caches.match(u.href).then(x => x || fetch(r)));
  } else if (r.mode === 'navigate') {
    // altre pagine (per esempio la privacy): dalla rete; senza rete, il gioco
    e.respondWith(fetch(r).catch(() => caches.match('index.html')));
  }
});
