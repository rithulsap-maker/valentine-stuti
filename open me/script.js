const slides=document.querySelectorAll(".slide");
const nextButtons=document.querySelectorAll(".next");
const noBtn=document.getElementById("no");
const yesBtn=document.getElementById("yes");
const hearts=document.querySelector(".hearts");
const stickers=document.querySelector(".stickers");
const fireworksContainer=document.querySelector(".fireworks");
const music=document.getElementById("music");

let currentSlide=0;

// -------------------
// show slide
function showSlide(index){
  if(index<0||index>=slides.length) return;
  slides.forEach(s=>s.classList.remove("active"));
  slides[index].classList.add("active");
  currentSlide=index;
}

// -------------------
// next buttons
nextButtons.forEach(btn=>btn.addEventListener("click",()=>showSlide(currentSlide+1)));

// -------------------
// arrow keys
document.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight") showSlide(currentSlide+1);
  if(e.key==="ArrowLeft") showSlide(currentSlide-1);
});

// -------------------
// swipe support
let startX=0,endX=0;
document.addEventListener("touchstart",e=>startX=e.touches[0].clientX);
document.addEventListener("touchend",e=>{
  endX=e.changedTouches[0].clientX;
  if(endX<startX-50) showSlide(currentSlide+1);
  if(endX>startX+50) showSlide(currentSlide-1);
});

// -------------------
// yes/no buttons
if(noBtn) noBtn.addEventListener("mouseover",()=>noBtn.style.transform=`translate(${Math.random()*100-50}px,${Math.random()*100-50}px)`);
if(yesBtn) yesBtn.addEventListener("click",()=>{
  showSlide(slides.length-1);
  launchFireworks();
});

// -------------------
// floating hearts & stickers
setInterval(()=>{
  const heart=document.createElement("span");
  heart.innerHTML="💖";
  heart.style.left=Math.random()*100+"vw";
  heart.style.animationDuration=3+Math.random()*3+"s";
  hearts.appendChild(heart);
  setTimeout(()=>heart.remove(),6000);

  const sticker=document.createElement("span");
  sticker.innerHTML="🐱";
  sticker.style.left=Math.random()*100+"vw";
  sticker.style.animationDuration=4+Math.random()*4+"s";
  stickers.appendChild(sticker);
  setTimeout(()=>sticker.remove(),8000);
},400);

// -------------------
// music autoplay
let musicStarted=false;
document.addEventListener("click",()=>{
  if(!musicStarted){
    music.play().catch(()=>{});
    musicStarted=true;
  }
});

// -------------------
// fireworks for last slide
function launchFireworks(){
  const colors=["#ff4da6","#ffd6e8","#fff700"];
  let elapsed=0;
  const duration=3000;
  const interval=150;
  const fwInterval=setInterval(()=>{
    if(elapsed>=duration){ clearInterval(fwInterval); return; }
    for(let i=0;i<10;i++){
      const firework=document.createElement("div");
      firework.classList.add("firework");
      const color=colors[Math.floor(Math.random()*colors.length)];
      firework.style.background=color;
      const x=(Math.random()-0.5)*200+"px";
      const y=(Math.random()-0.5)*200+"px";
      firework.style.setProperty("--x",x);
      firework.style.setProperty("--y",y);
      firework.style.left=Math.random()*100+"vw";
      firework.style.top=Math.random()*100+"vh";
      fireworksContainer.appendChild(firework);
      setTimeout(()=>firework.remove(),800);
    }
    elapsed+=interval;
  },interval);
}
