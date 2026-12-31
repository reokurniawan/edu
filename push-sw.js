importScripts('push-sw.js');
self.addEventListener('push',e=>{
  const p=e.data?e.data.json():{};
  e.waitUntil(self.registration.showNotification(p.judul||'Informasi',{body:p.teks||'',data:p.url||'./',vibrate:[200,100,200]}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow(e.notification.data)));
});
