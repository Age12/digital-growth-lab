/* ===== DIGITAL GROWTH LAB: EDIT THIS FILE ONLY ===== */
var CFG={
 WA:"2348087139201",          // WhatsApp number, international format, no + or spaces
 GA_ID:"G-95HE3ZK6Q1",                    // Google Analytics ID, e.g. "G-XXXXXXXXXX"
 PIXEL_ID:"1163408579892568",                 // Meta Pixel ID, e.g. "123456789012345"
 FORM_URL:"https://script.google.com/macros/s/AKfycbyTdYMg4ZqtC02miSSselJtKmovBElSs4JsCffOmaHb3UMJK2TBSCqaVA4cpyckDBKSSA/exec",                 // Your Google Apps Script web app URL (see SETUP.md)
 GUIDE_URL:"guide.pdf",       // Path to the PDF you uploaded next to these pages
 EMAIL_DELIVERY: true        // Set true only after the Apps Script is set up to email the PDF
};
/* ===== Analytics: loads only when IDs are filled in ===== */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
if(CFG.GA_ID){var gs=document.createElement("script");gs.async=1;gs.src="https://www.googletagmanager.com/gtag/js?id="+CFG.GA_ID;document.head.appendChild(gs);gtag("js",new Date());gtag("config",CFG.GA_ID)}
if(CFG.PIXEL_ID){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",CFG.PIXEL_ID)}
var DGL={
 track:function(name,p,fb){p=p||{};try{if(CFG.GA_ID)gtag("event",name,p);if(window.fbq)fb?fbq("track",fb,p):fbq("trackCustom",name,p)}catch(e){}},
 phone:function(v){var d=String(v).replace(/\D/g,"");if(d.indexOf("0")===0)d="234"+d.slice(1);return d},
 wa:function(t){return "https://wa.me/"+CFG.WA+"?text="+encodeURIComponent(t)},
 utm:function(){try{var q=new URLSearchParams(location.search),k=["utm_source","utm_medium","utm_campaign","utm_content"],o=JSON.parse(sessionStorage.getItem("dgl_utm")||"{}");k.forEach(function(x){if(q.get(x))o[x]=q.get(x)});sessionStorage.setItem("dgl_utm",JSON.stringify(o));return o}catch(e){return {}}}
};
DGL.utm();
if(window.fbq)fbq("track","PageView");
DGL.track(document.body.getAttribute("data-pv")||"page_view",{page:location.pathname});
document.querySelectorAll("[data-cta]").forEach(function(a){a.addEventListener("click",function(){DGL.track("cta_click",{location:a.dataset.loc})})});
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=DGL.wa(a.dataset.msg||"Hello Digital Growth Lab");a.target="_blank";a.rel="noopener";a.addEventListener("click",function(){DGL.track("whatsapp_click",{location:a.dataset.loc||"page"})})});
