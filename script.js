const pageNames = {home:"Home",about:"About",commissions:"Commissions",shop:"Shop",terms:"Terms",contact:"Contact",feedback:"Feedback"};
const pageContent = {"home":"<h1 class=\"page-title\">Home</h1>\n<section class=\"home-hero\">\n  <div class=\"home-hero-copy\">\n    <h2>Hey, you're here!</h2>\n    <p>Just a little space on the internet to call my own. Take a look around, explore my artwork, learn a little about me, or check out my commissions and shop. There's a bit of everything to discover!</p>\n  </div>\n  <div class=\"image-placeholder banner-placeholder\" role=\"img\" aria-label=\"Banner placeholder\">BANNER HERE</div>\n</section>\n<div class=\"home-lower\">\n  <p>Take a look around.</p>\n  <div class=\"home-shortcuts\">\n    <button class=\"shortcut\" type=\"button\" data-go=\"commissions\">Commissions</button>\n    <button class=\"shortcut\" type=\"button\" data-go=\"shop\">Shop</button>\n  </div>\n</div>","about":"<h1 class=\"page-title\">About Me</h1>\n<section class=\"about-layout\">\n  <div class=\"about-copy\">\n    <h2>Hey, I'm Xeniiye!</h2>\n    <p>I'm an independent digital artist and illustrator with a love for anime, manga, and character-driven artwork.</p>\n    <p>My work ranges from character illustrations and fanart to manga-inspired pieces, sketches, and merchandise designs. I especially enjoy experimenting with different styles, expressions, colors, and compositions to bring characters to life.</p>\n  </div>\n  <div class=\"image-placeholder about-image\" role=\"img\" aria-label=\"Profile image placeholder\">PROFILE IMAGE</div>\n</section>\n<section class=\"about-extra\">\n  <h2>Outside the Canvas</h2>\n  <p>Outside of art, I'm pretty involved in fandom culture. I'm a multishipper at heart and enjoy exploring different pairings, character dynamics, and fictional relationships. I'm also into a variety of media, creative hobbies, and whatever happens to catch my interest at the time.</p>\n  <p>This little corner of the internet is where I share my artwork, interests, and creative projects.</p>\n  <p class=\"thanks-note\">Thanks for stopping by!</p>\n</section>","commissions":"<h1 class=\"page-title\">Commissions</h1>\n<div class=\"commission-intro\"><h2>Commission information</h2><div class=\"image-placeholder commission-example\" role=\"img\" aria-label=\"Commission example placeholder\">IMAGE HERE</div></div>\n<ul class=\"service-lines\">\n<li><span class=\"service-index\" aria-hidden=\"true\"></span><span><span class=\"service-name\">CATEGORY HERE</span><span class=\"service-description\">DESCRIPTION HERE</span></span><span class=\"service-price\">PRICE HERE</span></li>\n<li><span class=\"service-index\" aria-hidden=\"true\"></span><span><span class=\"service-name\">CATEGORY HERE</span><span class=\"service-description\">DESCRIPTION HERE</span></span><span class=\"service-price\">PRICE HERE</span></li>\n<li><span class=\"service-index\" aria-hidden=\"true\"></span><span><span class=\"service-name\">CATEGORY HERE</span><span class=\"service-description\">DESCRIPTION HERE</span></span><span class=\"service-price\">PRICE HERE</span></li>\n</ul>","shop":"<h1 class=\"page-title\">Shop</h1>\n<div class=\"shop-intro\"><h2>Shop / Merchandise</h2><p>A little preview of my artwork and designs in physical form! See something you like? Head over to my actual shop to browse the full selection and find something to take home.</p></div>\n<div class=\"product-list\">\n<article class=\"product-row\"><div class=\"image-placeholder product-image\" role=\"img\" aria-label=\"Product image placeholder\">IMAGE HERE</div><div><h2 class=\"product-name\">TITLE HERE</h2><p class=\"product-desc\">DESCRIPTION HERE</p></div><span class=\"product-price\">PRICE HERE</span></article>\n<article class=\"product-row\"><div class=\"image-placeholder product-image\" role=\"img\" aria-label=\"Product image placeholder\">IMAGE HERE</div><div><h2 class=\"product-name\">TITLE HERE</h2><p class=\"product-desc\">DESCRIPTION HERE</p></div><span class=\"product-price\">PRICE HERE</span></article>\n</div>\n<a class=\"shop-link\" href=\"#\" aria-label=\"Shop link placeholder\">SHOP LINK HERE</a>","terms":"<h1 class=\"page-title\">Terms</h1>\n<div class=\"terms-page\">\n<p class=\"terms-kicker\">Please read before ordering</p>\n<p>By commissioning me, you agree to the following terms and conditions. Please take a moment to review them before submitting a request. If you have any questions or concerns, feel free to reach out before placing your order.</p>\n<section class=\"term-section\">\n<h2>00. Ordering &amp; Payment Methods</h2>\n<p>My preferred method for handling commissions is through <strong>VGen</strong>, which provides a convenient way to submit requests and manage commission orders.</p>\n<p>I also offer alternative payment arrangements for clients who prefer other payment methods. Requests for these arrangements can be submitted through my Alternative Payment Form.</p>\n<p><strong>Please note:</strong> The terms and policies outlined on this page apply to all commissions, whether placed through VGen or arranged through an alternative payment method.</p>\n<p>However, certain procedures, including payments, revisions, cancellations, and refunds, may differ depending on the ordering method. VGen orders are subject to applicable VGen platform policies, while alternative payment arrangements will follow the procedures outlined in the relevant sections below.</p>\n</section>\n<section class=\"term-section\">\n<h2>01. Artist Rights &amp; Intellectual Property</h2>\n<ul>\n<li>I retain full copyright and intellectual property rights over all commissioned artwork.</li>\n<li>I reserve the right to display, stream, post, and use completed commissions and works-in-progress (WIPs) on my social media and portfolios for promotional purposes.</li>\n<li>If you require a private commission or would prefer a delayed posting date, please notify me in advance.</li>\n<li>Feeding my artwork into AI datasets, generative AI models, machine learning tools, or minting any artwork as an NFT is strictly prohibited.</li>\n</ul>\n</section>\n<section class=\"term-section\">\n<h2>02. Artwork Usage &amp; Credit</h2>\n<ul>\n<li>You may crop or resize commissioned artwork for personal displays, such as profile pictures and banners.</li>\n<li>Tracing, painting over, altering, or removing my signature or watermark is not permitted without written permission.</li>\n<li>Personal use, including profile pictures, banners, personal prints, and gallery uploads, is included.</li>\n<li>Commercial Content rights require an additional <strong>35% fee</strong>.</li>\n<li>Commercial Merchandising rights require an additional <strong>50% fee</strong>.</li>\n<li>Commercial usage rights must be purchased upfront.</li>\n<li>Proper credit to <strong>@Xeniiye</strong> is required wherever the artwork is posted or used.</li>\n</ul>\n</section>\n<section class=\"term-section\">\n<h2>03. Payment &amp; Pricing</h2>\n<ul>\n<li>All listed prices are starting rates. Additional fees may apply for particularly complex character designs, poses, props, or other request details.</li>\n<li>Any applicable complexity fees will be determined and discussed with you before payment.</li>\n<li>Alternative payment methods include Cash App, Zelle, Apple Pay, Ko-fi, and other pre-approved alternatives.</li>\n<li>For alternative payment arrangements, payment can be made either:\n  <ul><li><strong>100% upfront</strong>, or</li><li><strong>50% upfront and 50% upon sketch approval.</strong></li></ul>\n</li>\n<li>Work will begin once the initial payment has been received.</li>\n<li>Final files will only be delivered after full payment has been completed.</li>\n<li>Unauthorized chargebacks or payment disputes will result in immediate commission cancellation, permanent blacklisting, and revocation of all usage rights, subject to applicable platform procedures.</li>\n</ul>\n</section>\n<section class=\"term-section\">\n<h2>04. Turnaround &amp; Revisions</h2>\n<ul>\n<li>Standard turnaround time is up to <strong>1 month</strong> from the date of initial payment.</li>\n<li>Rush Delivery is available for an additional <strong>$15.00</strong>.</li>\n<li>Up to <strong>3 free revisions</strong> are included during the sketch and base-color stages.</li>\n<li>Major structural changes requested after the lineart or rendering stage has begun will incur an additional fee.</li>\n<li>For VGen orders, revision requests and any applicable adjustments will also follow the platform's procedures.</li>\n</ul>\n</section>\n<section class=\"term-section\">\n<h2>05. Cancellations &amp; Refunds</h2>\n<h3>Artist cancellations</h3>\n<ul><li>If I am unable to complete your commission for any reason, you will receive a <strong>100% refund</strong>.</li></ul>\n<h3>Client cancellations</h3>\n<ul>\n<li>Before work begins: <strong>100% refund.</strong></li>\n<li>During the sketch stage, before the halfway point: <strong>50% refund.</strong></li>\n<li>After the halfway point, once lineart or rendering has begun: <strong>No refunds.</strong></li>\n<li>For VGen orders, cancellation and refund requests will be handled in accordance with the platform's applicable policies and procedures.</li>\n</ul>\n</section>\n<p class=\"terms-end\">By submitting a commission request, you acknowledge that you have read and agreed to these terms and conditions.</p>\n</div>","contact":"<h1 class=\"page-title\">Contact</h1><div class=\"contact-lines\"><div class=\"contact-line\">LINK HERE</div><div class=\"contact-line\">LINK HERE</div><div class=\"contact-line\">LINK HERE</div><div class=\"contact-line\">LINK HERE</div></div>","feedback":"<h1 class=\"page-title\">Feedback</h1><p class=\"feedback-intro\">INFO INFO INFO</p><div class=\"feedback-lines\"><div class=\"feedback-line\"><div class=\"image-placeholder feedback-image\">IMAGE HERE</div><p>TITLE HERE<br>INFO INFO INFO</p></div><div class=\"feedback-line\"><div class=\"image-placeholder feedback-image\">IMAGE HERE</div><p>TITLE HERE<br>INFO INFO INFO</p></div></div>"};
const content=document.querySelector("#pageContent");
const currentPage=document.querySelector("#currentPage");
const navButtons=[...document.querySelectorAll(".nav-link")];
let activePage="home",transitionTimer;
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function setActive(page){
  activePage=page;
  currentPage.textContent=pageNames[page];
  navButtons.forEach(button=>{
    const selected=button.dataset.page===page;
    button.classList.toggle("active",selected);
    if(selected)button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  });
  document.title=pageNames[page]+" | Xeniiye";
}
function showPage(page,updateHash=true){
  if(!pageNames[page]||page===activePage)return;
  clearTimeout(transitionTimer);
  content.classList.add("leaving");
  transitionTimer=window.setTimeout(()=>{
    content.innerHTML=pageContent[page];
    content.classList.remove("leaving");
    content.style.animation="none";
    requestAnimationFrame(()=>{content.style.animation="";});
    setActive(page);
    if(updateHash)history.replaceState(null,"","#"+page);
    window.scrollTo({top:0,behavior:reduceMotion?"instant":"smooth"});
  },reduceMotion?0:130);
}
document.addEventListener("click",event=>{
  const nav=event.target.closest("[data-page]");
  const shortcut=event.target.closest("[data-go]");
  if(nav)showPage(nav.dataset.page);
  if(shortcut)showPage(shortcut.dataset.go);
  if(event.target.closest("#replayIntro"))openIntro();
});
const initialPage=location.hash.slice(1);
if(pageNames[initialPage]){
  content.innerHTML=pageContent[initialPage];
  setActive(initialPage);
}else content.innerHTML=pageContent.home;

const audio=document.querySelector("#siteAudio");
const player=document.querySelector(".music-player");
const playButton=document.querySelector("#playPause");
const repeatButton=document.querySelector("#repeat");
const volume=document.querySelector("#volume");
const progress=document.querySelector("#progress");
audio.src="assets/music.mp3";
audio.loop=true;
audio.volume=Number(volume.value);
function setPlayerReady(ready){
  playButton.disabled=!ready;repeatButton.disabled=!ready;volume.disabled=!ready;progress.disabled=!ready;
}
function updateProgress(){
  if(Number.isFinite(audio.duration)&&audio.duration>0)progress.value=String(Math.round(audio.currentTime/audio.duration*1000));
}
audio.addEventListener("loadedmetadata",()=>setPlayerReady(true));
audio.addEventListener("canplay",()=>setPlayerReady(true));
audio.addEventListener("error",()=>{setPlayerReady(false);player.classList.remove("is-playing");playButton.classList.remove("is-playing");});
audio.addEventListener("timeupdate",updateProgress);
audio.addEventListener("play",()=>{player.classList.add("is-playing");playButton.classList.add("is-playing");playButton.setAttribute("aria-label","Pause");});
audio.addEventListener("pause",()=>{player.classList.remove("is-playing");playButton.classList.remove("is-playing");playButton.setAttribute("aria-label","Play");});
playButton.addEventListener("click",async()=>{
  if(audio.paused){try{await audio.play();}catch{setPlayerReady(false);}}
  else audio.pause();
});
repeatButton.addEventListener("click",()=>{audio.loop=!audio.loop;repeatButton.setAttribute("aria-pressed",String(audio.loop));});
volume.addEventListener("input",()=>{audio.volume=Number(volume.value);});
progress.addEventListener("input",()=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(progress.value)/1000;});
audio.load();

const introScreen=document.querySelector("#introScreen");
const introDialogue=document.querySelector("#introDialogue");
const introHeading=document.querySelector("#introHeading");
const introLine=document.querySelector("#introLine");
const introSteps=[
 {heading:"WELCOME...",line:"Hey, you're here!"},
 {heading:"Take a look around",line:"Explore my artwork, learn a little about me, or check out my commissions and shop."}
];
let introStep=0,introCloseTimer;
function openIntro(){
 clearTimeout(introCloseTimer);introStep=0;introScreen.hidden=false;
 introScreen.classList.remove("intro-leaving");introScreen.classList.add("intro-visible");updateIntro();
}
function updateIntro(){
 const step=introSteps[introStep];introHeading.textContent=step.heading;introLine.textContent=step.line;
 introDialogue.classList.remove("dialogue-change");requestAnimationFrame(()=>introDialogue.classList.add("dialogue-change"));
}
function advanceIntro(){
 if(introStep<introSteps.length-1){introStep++;updateIntro();}else closeIntro();
}
function closeIntro(){
 introScreen.classList.remove("intro-visible");introScreen.classList.add("intro-leaving");
 introCloseTimer=window.setTimeout(()=>{introScreen.hidden=true;introScreen.classList.remove("intro-leaving");},reduceMotion?0:240);
}
document.querySelector("#introAdvance").addEventListener("click",advanceIntro);
document.querySelector("#introSkip").addEventListener("click",closeIntro);
introDialogue.addEventListener("click",event=>{if(!event.target.closest("button"))advanceIntro();});
document.addEventListener("keydown",event=>{
 if(introScreen.hidden)return;
 if(event.key==="Escape")closeIntro();
 if(event.key==="Enter"&&!event.target.closest("button"))advanceIntro();
});
