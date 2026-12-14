self.addEventListener('push',e=>{let p={title:'終学活ノート',body:'予定を確認してください'};try{p=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(p.title,{body:p.body,tag:p.tag||'kaeri',data:{url:new URL('./',self.registration.scope).href}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.url))});
