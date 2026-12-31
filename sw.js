// Keeps a copy of the site so it opens offline. Always tries the newest version first.
var NAME='hibiki-v6',FILES=['./','index.html','pets.css','learn.css','app.css','pets.js','learn.js','app.js','path.js','speak.js','culture.js','food.js','map.js','guide.js','favicon.svg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(NAME).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('hibiki-')===0&&n!==NAME}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok){var x=r.clone();caches.open(NAME).then(function(c){c.put(e.request,x)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}))});
