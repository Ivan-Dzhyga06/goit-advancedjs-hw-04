import{a as L,S as b,i}from"./assets/vendor-CNqCr-V-.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const h of s.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&a(h)}).observe(document,{childList:!0,subtree:!0});function p(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(t){if(t.ep)return;t.ep=!0;const s=p(t);fetch(t.href,s)}})();const v="53253736-a3cf91f55509a87605f2e1ca6",w="https://pixabay.com/api/";async function m(r,e,p){const a={key:v,q:r,image_type:"photo",orientation:"horizontal",safesearch:!0,page:e,per_page:p};return(await L.get(w,{params:a})).data}function g(r){return r.map(e=>`
      <li class="gallery-item">
        <a href="${e.largeImageURL}" class="gallery-link">
          <img src="${e.webformatURL}" alt="${e.tags}" />
        </a>

        <div class="info">
          <p><b>Likes:</b> ${e.likes}</p>
          <p><b>Views:</b> ${e.views}</p>
          <p><b>Comments:</b> ${e.comments}</p>
          <p><b>Downloads:</b> ${e.downloads}</p>
        </div>
      </li>
    `).join("")}function S(){return new b(".gallery-link",{captions:!0,captionsData:"alt",captionDelay:250})}const q=document.querySelector("#search-form"),d=document.querySelector("#gallery"),u=document.querySelector("#loader"),o=document.querySelector("#load-more");let c="",n=1;const f=15;let y=0,l=null;q.addEventListener("submit",async r=>{if(r.preventDefault(),c=r.target.query.value.trim(),!c){i.error({message:"Enter search query!",position:"topRight"});return}d.innerHTML="",n=1,o.classList.add("hidden"),u.classList.remove("hidden");try{const e=await m(c,n,f);if(y=e.totalHits,e.hits.length===0){i.warning({message:"No results, try different search!",position:"topRight"});return}d.insertAdjacentHTML("beforeend",g(e.hits)),l&&l.destroy(),l=S(),e.hits.length===f&&o.classList.remove("hidden")}catch{i.error({message:"Server error, try again!",position:"topRight"})}finally{u.classList.add("hidden")}});o.addEventListener("click",async()=>{n+=1,u.classList.remove("hidden"),o.classList.add("hidden");try{const r=await m(c,n,f);d.insertAdjacentHTML("beforeend",g(r.hits)),l.refresh(),R(),n*f>=y?(i.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}),o.classList.add("hidden")):o.classList.remove("hidden")}catch{i.error({message:"Server error, try again!",position:"topRight"})}finally{u.classList.add("hidden")}});function R(){const r=d.firstElementChild.getBoundingClientRect();window.scrollBy({top:r.height*2,behavior:"smooth"})}
//# sourceMappingURL=index.js.map
