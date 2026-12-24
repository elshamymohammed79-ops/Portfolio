"use strict";
const body=document.body;
const preloader=document.querySelector(".preloader");
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
const backTop=document.querySelector(".back-top");
const cursorGlow=document.querySelector(".cursor-glow");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.addEventListener("load",()=>{setTimeout(()=>body.classList.add("is-ready"),350);});
setTimeout(()=>body.classList.add("is-ready"),2200);

const revealItems=document.querySelectorAll(".reveal-up");
if("IntersectionObserver" in window&&!reduceMotion){
 const revealObserver=new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});},{threshold:.14,rootMargin:"0px 0px -35px 0px"});
 revealItems.forEach(item=>revealObserver.observe(item));
}else{revealItems.forEach(item=>item.classList.add("is-visible"));}

menuToggle.addEventListener("click",()=>{
 const expanded=menuToggle.getAttribute("aria-expanded")==="true";
 menuToggle.setAttribute("aria-expanded",String(!expanded));
 nav.classList.toggle("open",!expanded);
 body.classList.toggle("menu-open",!expanded);
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
 nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");body.classList.remove("menu-open");
}));

const scrollHandler=()=>{
 backTop.classList.toggle("visible",window.scrollY>650);
};
window.addEventListener("scroll",scrollHandler,{passive:true});scrollHandler();
backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"}));

if(window.matchMedia("(pointer:fine)").matches&&!reduceMotion){
 let x=innerWidth/2,y=innerHeight/2,raf=0;
 window.addEventListener("mousemove",event=>{x=event.clientX;y=event.clientY;body.classList.add("cursor-active");},{passive:true});
 const paint=()=>{cursorGlow.style.left=x+"px";cursorGlow.style.top=y+"px";raf=requestAnimationFrame(paint);};
 paint();
 document.querySelectorAll("a,button,.project-card,.toolkit-card").forEach(el=>{
  el.addEventListener("mouseenter",()=>cursorGlow.style.width="440px");
  el.addEventListener("mouseleave",()=>cursorGlow.style.width="340px");
 });
}

if(window.matchMedia("(pointer:fine)").matches&&!reduceMotion){
 document.querySelectorAll(".magnetic").forEach(el=>{
  el.addEventListener("mousemove",event=>{
   const rect=el.getBoundingClientRect();const dx=event.clientX-rect.left-rect.width/2;const dy=event.clientY-rect.top-rect.height/2;
   el.style.transform=`translate(${dx*.08}px,${dy*.08}px)`;
  });
  el.addEventListener("mouseleave",()=>el.style.transform="");
 });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
 anchor.addEventListener("click",event=>{
  const target=document.querySelector(anchor.getAttribute("href"));
  if(!target)return;
  event.preventDefault();
  target.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
 });
});

document.querySelectorAll("img").forEach(img=>{
 img.addEventListener("error",()=>{img.style.opacity=".15";});
});


// Theme and bilingual interface controls
const root=document.documentElement;
const themeToggle=document.querySelector(".theme-toggle");
const languageToggle=document.querySelector(".language-toggle");
const translations={
 en:{
  navWork:"Work",navAbout:"About",navSkills:"Skills",navContact:"Contact",
  availability:"AVAILABLE FOR THE RIGHT OPPORTUNITY",heroEyebrow:"SOFTWARE ENGINEER · FLUTTER DEVELOPER",
  heroIntro:"I’m Mohamed, a Computer Science student specializing in Medical Informatics and Flutter Developer who enjoys turning product ideas into reliable, well-structured mobile applications.",
  viewWork:"View selected work",viewCV:"View CV",
  workAside:"A closer look at the problems I’ve explored, the features I’ve built and the tools I’ve used along the way.",
  aboutAside:"I care about what happens beyond the screen: the decisions, structure and small details that make an app feel right.",
  aboutP1:"I’m a fourth-year Computer Science student at Zagazig National University, specializing in Medical Informatics and focused on software engineering and Flutter development for Android and iOS.",
  aboutP2:"Across personal and university projects, I've worked with Dart, Cubit/BLoC, REST APIs and Firebase. I value readable code, maintainable structure, collaboration and learning by building real things.",
  skillsAside:"A practical toolkit built through projects, experimentation and continuous learning.",
  contactCopy:"Have a mobile app idea or a team opportunity? I’m open to Flutter internships, junior roles, freelance projects and meaningful collaborations.",
  messageMe:"Message me on WhatsApp"
 },
 ar:{
  navWork:"أعمالي",navAbout:"نبذة عني",navSkills:"مهاراتي",navContact:"تواصل معي",
  availability:"متاح للفرص المناسبة",heroEyebrow:"مهندس برمجيات · مطور Flutter",
  heroIntro:"أنا محمد، طالب علوم حاسب متخصص في المعلوماتية الطبية ومطور Flutter، مهتم بتحويل الأفكار إلى تطبيقات موبايل عملية ومنظمة وسهلة الاستخدام.",
  viewWork:"استكشف أعمالي",viewCV:"عرض السيرة الذاتية",
  workAside:"نظرة على المشكلات التي عملت عليها، والميزات التي طورتها، والأدوات التي استخدمتها خلال رحلتي.",
  aboutAside:"اهتمامي مش بيقف عند شكل الشاشة؛ بهتم بالقرارات والبنية والتفاصيل الصغيرة اللي بتصنع تجربة استخدام جيدة.",
  aboutP1:"أنا طالب في الفرقة الرابعة بكلية الحاسبات والمعلومات بجامعة الزقازيق، متخصص في المعلوماتية الطبية، ومهتم بهندسة البرمجيات وتطوير تطبيقات Flutter لنظامي Android وiOS.",
  aboutP2:"اشتغلت في مشروعات شخصية وجامعية باستخدام Dart وCubit/BLoC وREST APIs وFirebase. بهتم بالكود الواضح، والبنية القابلة للصيانة، والعمل الجماعي، والتعلم بالتطبيق.",
  skillsAside:"مجموعة أدوات ومهارات طورتها من خلال المشاريع والتجربة والتعلم المستمر.",
  contactCopy:"عندك فكرة لتطبيق موبايل أو فرصة للانضمام لفريق؟ منفتح على تدريبات Flutter والوظائف المبتدئة ومشروعات العمل الحر والتعاون المثمر.",
  messageMe:"راسلني على واتساب"
 }
};
const richTranslations={
 en:{
  ".hero-title":'I build<br>products that <em>work.</em>',
  ".work-section .section-heading h2":'Things I\'ve<br><span class="muted-heading">been building<span class="lime-dot">.</span></span>',
  ".about-section .section-heading h2":'Curious by nature.<br><span class="muted-heading">Builder by choice<span class="lime-dot">.</span></span>',
  ".toolkit-section .section-heading h2":'Tools I use.<br><span class="muted-heading">Skills I keep sharpening<span class="lime-dot">.</span></span>',
  ".principles-top h2":'Good work is more<br>than good-looking UI<span class="lime-dot">.</span>',
  ".contact-card h2":'Let\'s build<br><span>something meaningful.</span>',
  ".featured-info h3":"Tawaq3.",
  ".project-grid article:nth-child(1) h3":"Khabr — Weather & News",
  ".project-grid article:nth-child(2) h3":"Todo App",
  ".project-grid article:nth-child(3) h3":"YumQuick",
  ".about-statement p":"I enjoy taking a problem, breaking it down, and shaping it into something people can actually use.",
  ".toolkit-grid article:nth-child(1) h3":"Mobile Development",
  ".toolkit-grid article:nth-child(2) h3":"State & Architecture",
  ".toolkit-grid article:nth-child(3) h3":"Backend & Data",
  ".toolkit-grid article:nth-child(4) h3":"Tools & Workflow"
 },
 ar:{
  ".hero-title":'أحوّل الأفكار إلى<br>تطبيقات <em>تعمل.</em>',
  ".work-section .section-heading h2":'مشاريع<br><span class="muted-heading">اشتغلت عليها<span class="lime-dot">.</span></span>',
  ".about-section .section-heading h2":'فضولي بطبيعتي.<br><span class="muted-heading">وبحب أبني وأطوّر<span class="lime-dot">.</span></span>',
  ".toolkit-section .section-heading h2":'أدوات بستخدمها.<br><span class="muted-heading">ومهارات بطورها باستمرار<span class="lime-dot">.</span></span>',
  ".principles-top h2":'الشغل الجيد<br>أكبر من مجرد واجهة جميلة<span class="lime-dot">.</span>',
  ".contact-card h2":'يلا نبني<br><span>حاجة ليها معنى.</span>',
  ".featured-info h3":"توقع — Tawaq3.",
  ".project-grid article:nth-child(1) h3":"خبر — أخبار وطقس",
  ".project-grid article:nth-child(2) h3":"تاسك ماستر — إدارة المهام",
  ".project-grid article:nth-child(3) h3":"يَم كويك — تطبيق طلب الطعام",
  ".about-statement p":"بحب أفهم المشكلة وأقسمها لخطوات، وبعدها أحولها لحاجة الناس تقدر تستخدمها فعلًا.",
  ".toolkit-grid article:nth-child(1) h3":"تطوير تطبيقات الموبايل",
  ".toolkit-grid article:nth-child(2) h3":"إدارة الحالة والمعمارية",
  ".toolkit-grid article:nth-child(3) h3":"الـ Backend والبيانات",
  ".toolkit-grid article:nth-child(4) h3":"الأدوات وسير العمل"
 }
};
function setLanguage(lang){
 const dict=translations[lang]||translations.en;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const value=dict[el.dataset.i18n];
  if(value!==undefined) el.textContent=value;
 });
 Object.entries(richTranslations[lang]||richTranslations.en).forEach(([selector,value])=>{
  const el=document.querySelector(selector);if(el)el.innerHTML=value;
 });
 root.lang=lang;root.dir=lang==="ar"?"rtl":"ltr";
 languageToggle.textContent=lang==="ar"?"EN":"عربي";
 languageToggle.setAttribute("aria-label",lang==="ar"?"Switch to English":"التبديل إلى العربية");
 try{localStorage.setItem("portfolio-language",lang)}catch(e){}
}
function setTheme(theme){
 root.dataset.theme=theme;
 themeToggle.innerHTML=theme==="dark"?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';
 themeToggle.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.content=theme==="dark"?"#101c25":"#f2f5f6";
 try{localStorage.setItem("portfolio-theme",theme)}catch(e){}
}
let savedTheme="dark",savedLanguage="en";
try{savedTheme=localStorage.getItem("portfolio-theme")||"dark";savedLanguage=localStorage.getItem("portfolio-language")||"en"}catch(e){}
setTheme(savedTheme);setLanguage(savedLanguage);
themeToggle.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
languageToggle.addEventListener("click",()=>setLanguage(root.lang==="ar"?"en":"ar"));
