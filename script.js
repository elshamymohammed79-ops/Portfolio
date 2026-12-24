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



/* Keep the Quranic verse visible as a compact floating signature while exploring. */
const verse=document.querySelector(".hero-verse");
const updateVersePosition=()=>{
 if(!verse)return;
 verse.classList.toggle("is-floating",window.scrollY>190);
};
window.addEventListener("scroll",updateVersePosition,{passive:true});
updateVersePosition();

/* Close the header contact popover after choosing an action. */
const contactMenu=document.querySelector(".header-contact-menu");
if(contactMenu){contactMenu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>contactMenu.removeAttribute("open")));}


/* Reading progress + gentle staggered entrances */
const progressBar=document.createElement("div");
progressBar.className="reading-progress";
progressBar.setAttribute("aria-hidden","true");
document.body.prepend(progressBar);
let progressTick=false;
const updateReadingProgress=()=>{
 if(progressTick)return;
 progressTick=true;
 requestAnimationFrame(()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const ratio=max>0?window.scrollY/max:0;
  progressBar.style.transform="scaleX("+Math.min(1,Math.max(0,ratio))+")";
  progressTick=false;
 });
};
window.addEventListener("scroll",updateReadingProgress,{passive:true});
window.addEventListener("resize",updateReadingProgress,{passive:true});
updateReadingProgress();

if(!reduceMotion){
 document.querySelectorAll(".project-grid .project-card,.toolkit-grid .toolkit-card,.principles-grid .principle").forEach((item,index)=>{
  item.style.transitionDelay=(index%4)*55+"ms";
 });
}
