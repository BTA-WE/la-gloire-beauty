// La Gloire Beauty By H — shared script for index.html and services.html
// Null-safe helper: elements that exist on only one page are absorbed silently.
const IMGP=[null,"assets/images/01-hair-styling-curls.jpg","assets/images/02-manicure-nails.jpg","assets/images/03-body-massage.jpg","assets/images/04-pedicure.jpg","assets/images/05-facial-cleansing.jpg","assets/images/06-facial-steam.jpg","assets/images/07-facial-extraction.jpg","assets/images/08-eyebrow-threading.jpg","assets/images/09-waxing-legs.jpg","assets/images/10-waxing-arms.jpg","assets/images/11-steam-hair-therapy.jpg","assets/images/12-makeup.jpg","assets/images/13-hair-spa-wash.jpg","assets/images/14-brow-lash-lamination.jpg","assets/images/15-aesthetic-device-facial.jpg","assets/images/16-moroccan-henna.jpg","assets/images/17-microblading.jpg","assets/images/18-hair-cutting.jpg"];
const NOP=new Proxy(function(){},{get:()=>NOP,set:()=>true,apply:()=>NOP});

const IMG={"hair":18, "brows":17, "henna":16, "facial":5, "spa":13, "makeup":12, "therapy":11, "wax":9, "nails":2, "massage":3, "pedi":4, "aest":15};
Object.keys(IMG).forEach(k=>IMG[k]=IMGP[IMG[k]]);
const S=[["hair","قص وتصفيف الشعر","Coiffure & coupe","Hair styling & cutting"],["brows","عناية الحواجب والميكروبليدينغ","Sourcils & microblading","Brows & microblading"],["henna","نقش الحناء المغربي","Henné marocain","Moroccan henna"],["facial","عناية الوجه","Soin du visage","Facial care"],["spa","سبا الشعر والغسل","Hair spa & shampoing","Hair spa & wash"],["makeup","المكياج","Maquillage","Makeup"],["therapy","علاج الشعر بالبخار","Soin vapeur capillaire","Steam hair therapy"],["wax","إزالة الشعر بالشمع","Épilation à la cire","Waxing"],["nails","مانيكير وأظافر","Manucure & ongles","Manicure & nails"],["massage","تدليك الجسم","Massage corporel","Body massage"],["pedi","باديكير","Pédicure","Pedicure"],["aest","علاجات التجميل","Soins esthétiques","Aesthetic treatments"]];
const X={ar:{n1:"الرئيسية",n2:"الخدمات",n3:"اتصل بنا",sub:"صالون تجميل فاخر — حيث يلتقي الجمال بالمجد",book:"احجزي الآن",disc:"اكتشفي خدماتنا",gh:"عالمنا",flash:"فلاش رقمي",sh:"خدماتنا",hint:"المسي البطاقة لتدور ثم احجزي مباشرة",bh:"الحجز",send:"احجزي عبر واتساب",nm:"الاسم",ch:"تواصل معنا",w1:"واتساب (الرئيسي)",w2:"هاتف (ثانوي)",wa:"واتساب",hi:"مرحباً، أود حجز موعد",d:"التاريخ",k:"المجد",ph:"اختاري الخدمة"},
fr:{n1:"Accueil",n2:"Services",n3:"Contact",sub:"Salon de beauté de luxe — là où la beauté rencontre la gloire",book:"Réserver",disc:"Découvrir nos soins",gh:"Notre univers",flash:"Flash Numérique",sh:"Nos services",hint:"Touchez une carte pour la retourner, puis réservez",bh:"Réservation",send:"Réserver sur WhatsApp",nm:"Votre nom",ch:"Contact",w1:"WhatsApp (principal)",w2:"Téléphone (secondaire)",wa:"WhatsApp",hi:"Bonjour, je souhaite réserver un rendez-vous",d:"Date",k:"La Gloire"},
en:{n1:"Home",n2:"Services",n3:"Contact",sub:"Luxury beauty salon — where beauty meets glory",book:"Book now",disc:"Discover our services",gh:"Our world",flash:"Digital Flash",sh:"Our services",hint:"Tap a card to flip it, then book directly",bh:"Booking",send:"Book on WhatsApp",nm:"Your name",ch:"Contact",w1:"WhatsApp (primary)",w2:"Phone (secondary)",wa:"WhatsApp",hi:"Hello, I’d like to book an appointment",d:"Date",k:"La Gloire"}};
let lang="fr",ang=0,idx=0,timer;const $=s=>document.querySelector(s)||NOP,$$=s=>[...document.querySelectorAll(s)];
const T=()=>X[lang],nm=s=>s[lang==="ar"?1:lang==="fr"?2:3],WA=m=>"https://wa.me/212667690481?text="+encodeURIComponent(m);
function kin(){const el=$("#kin");el.innerHTML="";const parts=lang==="ar"?[T().k]:[...T().k];parts.forEach((c,i)=>{const s=document.createElement("span");s.textContent=c===" "?"\u00a0":c;s.style.animationDelay=(i*55)+"ms,"+(i*55)+"ms";el.appendChild(s)})}
function build(){
 $("#ring").innerHTML=S.map((s,i)=>`<div class="it" data-i="${i}"><img src="${IMG[s[0]]}" alt="${nm(s)}"></div>`).join("");
 const w=150,n=S.length,r=Math.round((w/2)/Math.tan(Math.PI/n));
 $$(".it").forEach((e,i)=>e.style.transform=`rotateY(${i*360/n}deg) translateZ(${r}px)`);
 $("#grid").innerHTML=S.map(s=>`<div class="card" tabindex="0"><div class="in"><div class="f"><img src="${IMG[s[0]]}" alt="${nm(s)}" loading="lazy"><h3>${nm(s)}</h3></div><div class="b"><h3>${nm(s)}</h3><a class="btn" data-bk="${s[0]}" target="_blank" rel="noopener" href="#">${T().book}</a></div></div></div>`).join("");
 $("#sv").innerHTML=S.map(s=>`<option value="${s[0]}">${nm(s)}</option>`).join("");
 $$(".card").forEach(c=>{c.onclick=()=>c.classList.toggle("flip");c.onkeydown=e=>{if(e.key==="Enter")c.classList.toggle("flip")}});
 $$("[data-bk]").forEach(a=>{const s=S.find(x=>x[0]===a.dataset.bk);a.href=WA(T().hi+": "+nm(s));a.onclick=e=>e.stopPropagation()});
 $("#trk").innerHTML=Array(10).fill(`<span>${T().flash} ✦ La Gloire ✦ المجد ✦</span>`).join("");
}
function turn(){const n=S.length;$("#ring").style.transform=`rotateY(${ang}deg)`;idx=((Math.round(-ang/(360/n)))%n+n)%n;$("#cap").textContent=nm(S[idx])}
function step(d){ang+=d*(360/S.length);turn()}
function auto(){clearInterval(timer);timer=setInterval(()=>step(-1),2800)}
function setLang(l){lang=l;try{localStorage.setItem("lg",l)}catch(e){}
 const h=document.documentElement;h.lang=l;h.dir=l==="ar"?"rtl":"ltr";
 $$("[data-t]").forEach(e=>e.textContent=T()[e.dataset.t]);$$("[data-p]").forEach(e=>e.placeholder=T()[e.dataset.p]);
 $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
 kin();const v=$("#sv").value;build();if(v)$("#sv").value=v;turn()}
function route(){const pg=document.body.dataset.page;$$("nav a[data-r]").forEach(a=>a.classList.toggle("on",a.dataset.r===pg));const h=location.hash.slice(1);if(pg==="services"&&h){setTimeout(()=>{const e=document.getElementById(h);e&&e.scrollIntoView({behavior:"smooth"})},80)}}
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
$("#pv").onclick=()=>{step(1);auto()};$("#nx").onclick=()=>{step(-1);auto()};
$("#stage").onmouseenter=()=>clearInterval(timer);$("#stage").onmouseleave=auto;
$("#go").onclick=()=>{const s=S.find(x=>x[0]===$("#sv").value),n=$("#nm").value.trim(),d=$("#dt").value;
 let m=T().hi+": "+nm(s);if(d)m+="\n"+T().d+": "+d;if(n)m+="\n"+T().nm+": "+n;window.open(WA(m),"_blank","noopener")};
addEventListener("hashchange",route);
let st="";try{st=localStorage.getItem("lg")||""}catch(e){}
if(!X[st])st=(navigator.language||"fr").slice(0,2);
setLang(X[st]?st:"fr");route();auto();
