const WA_NUMBER = "6282184145597";
const waLink = (message="Halo Puma Tour, saya ingin bertanya mengenai layanan perjalanan.") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

document.querySelectorAll("[data-wa]").forEach(el=>{
  const message=el.dataset.wa || "Halo Puma Tour, saya ingin berkonsultasi mengenai perjalanan.";
  el.href=waLink(message); el.target="_blank"; el.rel="noopener";
});
document.querySelectorAll(".menu-toggle").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const nav=document.querySelector(".nav-links");
    const open=nav.classList.toggle("open");
    btn.setAttribute("aria-expanded",String(open));
    btn.textContent=open?"×":"☰";
  });
});
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>{
  document.querySelector(".nav-links")?.classList.remove("open");
  document.querySelector(".menu-toggle")?.setAttribute("aria-expanded","false");
  const toggle=document.querySelector(".menu-toggle"); if(toggle) toggle.textContent="☰";
}));
const current=location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(a=>{
  const href=a.getAttribute("href")?.split("/").pop();
  if(href===current) a.classList.add("active");
});
document.querySelectorAll(".faq-q").forEach(q=>q.addEventListener("click",()=>{
  const item=q.closest(".faq-item"); item.classList.toggle("open");
  q.setAttribute("aria-expanded",String(item.classList.contains("open")));
}));
const filterButtons=document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{
  filterButtons.forEach(b=>b.classList.remove("active")); btn.classList.add("active");
  const filter=btn.dataset.filter;
  document.querySelectorAll(".gallery-item").forEach(item=>{
    item.style.display=(filter==="all"||item.dataset.category===filter)?"block":"none";
  });
}));
const lightbox=document.querySelector(".lightbox");
if(lightbox){
  document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{
    const img=item.querySelector("img"); lightbox.querySelector("img").src=img.src;
    lightbox.querySelector("img").alt=img.alt; lightbox.classList.add("open");
  }));
  const close=()=>lightbox.classList.remove("open");
  lightbox.querySelector("button").addEventListener("click",close);
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}
}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
