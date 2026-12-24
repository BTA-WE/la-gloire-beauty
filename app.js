const P=n=>"assets/images/1797327"+n+".jpg";
const S=[["486955","قص الشعر","Coupe de cheveux","Haircut"],["597459","تصفيف ومويجات","Brushing & boucles","Styling & curls"],["494129","ميكروبليدينغ","Microblading","Microblading"],["523870","تلبيس الحواجب","Restructuration sourcils","Brow lamination"],["564869","إزالة الشعر بالخيط","Épilation au fil","Threading"],["509119","الحناء المغربية","Henné marocain","Moroccan henna"],["576779","عناية الوجه","Soin du visage","Facial care"],["573035","بخار الوجه","Soin vapeur visage","Facial steam"],["569681","تنظيف عميق للبشرة","Nettoyage de peau","Deep skin cleansing"],["514185","علاجات التجميل","Soins esthétiques","Aesthetic treatments"],["536285","سبا الشعر","Hair spa & shampoing","Hair spa & wash"],["552705","علاج الشعر بالبخار","Soin vapeur capillaire","Steam hair therapy"],["547093","المكياج","Maquillage","Makeup"],["561037","شمع الساقين","Épilation jambes","Leg waxing"],["556983","شمع الذراعين","Épilation bras","Arm waxing"],["590109","مانيكير","Manucure","Manicure"],["581226","باديكير","Pédicure","Pedicure"],["586520","تدليك الجسم","Massage corporel","Body massage"]];
const X={
ar:{n1:"الرئيسية",n2:"الخدمات",n3:"اتصل بنا",sub:"صالون تجميل فاخر — حيث يلتقي الجمال بالمجد",book:"احجزي الآن",disc:"اكتشفي خدماتنا",gh:"عالمنا",flash:"فلاش رقمي",sh:"خدماتنا",hint:"المسي البطاقة لتدور ثم احجزي مباشرة",bh:"الحجز",send:"احجزي عبر واتساب",nm:"الاسم",ch:"تواصل معنا",w1:"واتساب (الرئيسي)",w2:"هاتف (ثانوي)",wa:"واتساب",hi:"مرحباً، أود حجز موعد",d:"التاريخ",k:"المجد"},
fr:{n1:"Accueil",n2:"Services",n3:"Contact",sub:"Salon de beauté de luxe — là où la beauté rencontre la gloire",book:"Réserver",disc:"Découvrir nos soins",gh:"Notre univers",flash:"Flash Numérique",sh:"Nos services",hint:"Touchez une carte pour la retourner, puis réservez",bh:"Réservation",send:"Réserver sur WhatsApp",nm:"Votre nom",ch:"Contact",w1:"WhatsApp (principal)",w2:"Téléphone (secondaire)",wa:"WhatsApp",hi:"Bonjour, je souhaite réserver un rendez-vous",d:"Date",k:"La Gloire"},
en:{n1:"Home",n2:"Services",n3:"Contact",sub:"Luxury beauty salon — where beauty meets glory",book:"Book now",disc:"Discover our services",gh:"Our world",flash:"Digital Flash",sh:"Our services",hint:"Tap a card to flip it, then book directly",bh:"Booking",send:"Book on WhatsApp",nm:"Your name",ch:"Contact",w1:"WhatsApp (primary)",w2:"Phone (secondary)",wa:"WhatsApp",hi:"Hello, I’d like to book an appointment",d:"Date",k:"La Gloire"}};
const $=id=>document.getElementById(id),$$=s=>[...document.querySelectorAll(s)];
let L="fr",ang=0,timer;
const T=()=>X[L],nm=s=>s[L==="ar"?1:L==="fr"?2:3],WA=m=>"https://wa.me/212667690481?text="+encodeURIComponent(m);

function kin(){const el=$("kin");if(!el)return;el.innerHTML="";
 (L==="ar"?[T().k]:[...T().k]).forEach((c,i)=>{const s=document.createElement("span");s.textContent=c===" "?"\u00a0":c;s.style.animationDelay=i*55+"ms,"+i*55+"ms";el.appendChild(s)})}

function gallery(){const ring=$("ring");if(!ring)return;const n=S.length,r=Math.round(75/Math.tan(Math.PI/n));
 ring.innerHTML=S.map((s,i)=>`<div class="it" style="transform:rotateY(${i*360/n}deg) translateZ(${r}px)"><img src="${P(s[0])}" alt="${nm(s)}"></div>`).join("");
 $("trk").innerHTML=Array(10).fill(`<span>${T().flash} ✦ La Gloire ✦ المجد ✦</span>`).join("");turn()}
function turn(){const ring=$("ring");if(!ring)return;const n=S.length,i=(Math.round(-ang/(360/n))%n+n)%n;
 ring.style.transform=`rotateY(${ang}deg)`;$("cap").textContent=nm(S[i])}
function step(d){ang+=d*360/S.length;turn()}
function auto(){clearInterval(timer);timer=setInterval(()=>step(-1),2800)}

function cards(){const g=$("grid");if(!g)return;const v=$("sv").value;
 g.innerHTML=S.map(s=>`<div class="card" tabindex="0"><div class="in"><div class="f"><img src="${P(s[0])}" alt="${nm(s)}" loading="lazy"><h3>${nm(s)}</h3></div><div class="b"><h3>${nm(s)}</h3><a class="btn" target="_blank" rel="noopener" href="${WA(T().hi+": "+nm(s))}">${T().book}</a></div></div></div>`).join("");
 $("sv").innerHTML=S.map(s=>`<option value="${s[0]}">${nm(s)}</option>`).join("");if(v)$("sv").value=v;
 $$(".card").forEach(c=>{c.onclick=()=>c.classList.toggle("flip");c.onkeydown=e=>{if(e.key==="Enter")c.classList.toggle("flip")}})}

function setLang(l){L=l;try{localStorage.setItem("lg",l)}catch(e){}
 document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 $$("[data-t]").forEach(e=>e.textContent=T()[e.dataset.t]);
 $$("[data-p]").forEach(e=>e.placeholder=T()[e.dataset.p]);
 $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
 kin();gallery();cards()}

$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
if($("pv")){$("pv").onclick=()=>{step(1);auto()};$("nx").onclick=()=>{step(-1);auto()};$("stage").onmouseenter=()=>clearInterval(timer);$("stage").onmouseleave=auto}
if($("go"))$("go").onclick=()=>{const s=S.find(x=>x[0]===$("sv").value),n=$("nm").value.trim(),d=$("dt").value;
 let m=T().hi+": "+nm(s);if(d)m+="\n"+T().d+": "+d;if(n)m+="\n"+T().nm+": "+n;window.open(WA(m),"_blank","noopener")};
$$("nav a").forEach(a=>{if(a.getAttribute("href")===location.pathname.split("/").pop()||(a.getAttribute("href")==="index.html"&&!location.pathname.split("/").pop()))a.classList.add("on")});
let st="";try{st=localStorage.getItem("lg")||""}catch(e){}
if(!X[st])st=(navigator.language||"fr").slice(0,2);
setLang(X[st]?st:"fr");auto();
