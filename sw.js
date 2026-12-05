const CACHE_NAME = "snake-game-v7";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./icon.png",
  "./manifest.json",
  "./eat.mp3",
  "./game-over.mp3",  
];

// 1. Install Event: Files ko phone ki memory (cache) mein save karna
self.addEventListener("install", (e) => {
 self.skipWaiting(); // Forces the new service worker to activate immediately
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// 2. Fetch Event: Internet na hone par cache se files dikhana
self.addEventListener("fetch", (e) => {
  // Let the browser handle audio streaming/range requests directly when online,
  // or fall back to cache if offline
  if(e.request.url.endsWith(".mp3")){
    e.respondWith(
      fetch(e.request).catch(()=> caches.match(e.request))
    );
    return;
  }
  
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});

self.addEventListener("activate",(e)=>{
  e.waitUntil(
   //jb promise poora ho jaye tb ye kaam kerna
   caches.keys().then((keys)=>{
    //ager mera kaam poora ho gya tabi promise return kerna nhi to rok dena
    return Promise.all(
     keys.filter((key)=> key !== CACHE_NAME)
     .map((key)=> caches.delete(key))
    );
   }).then(()=> self.clients.claim()) 
  );
});
