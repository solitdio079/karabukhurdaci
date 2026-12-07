// Set real destinations in config.json, then rebuild. Never reuse another account's labels.
const t={"id":"","phone":"","whatsapp":""};
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
if(t.id){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(t.id);document.head.append(s);gtag('js',new Date());gtag('config',t.id);}
document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;const k=a.href.startsWith('tel:')?'phone':a.hostname==='wa.me'?'whatsapp':null;if(!k)return;gtag('event','contact_click',{city:'karabuk',channel:k});if(t.id&&t[k])gtag('event','conversion',{send_to:t.id+'/'+t[k]});});