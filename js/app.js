// ===== app.js (full) =====
// (Enhanced SPA with multi-level routing + Flat List pages for Food & Souvenirs)

const CONTACT = window.CONTACT;
const CITIES  = window.CITY_REGISTRY;

const FAVORITES_KEY = 'guide.favorites.v2';
function loadFav(){ try{return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]')}catch(e){return []} }
function saveFav(list){ localStorage.setItem(FAVORITES_KEY, JSON.stringify(list)); }
function isFav(id){ return loadFav().some(x=>x.id===id); }
function toggleFav(rec){
  const list = loadFav();
  const idx = list.findIndex(x=>x.id===rec.id);
  if(idx>-1){ list.splice(idx,1); } else { list.push(rec); }
  saveFav(list); showToast('已更新收藏');
  route();
}

const app = document.getElementById("app");

// ---------- Router ----------
function route(){
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//,"").split("/").filter(Boolean);

  if(parts.length===0){ renderHome(); return; }
  if(parts[0]==='favorites'){ renderFavorites(); return; }
  if(parts[0]==='tips'){ renderTips(); return; }
  if(parts[0]==='contact'){ renderContact(); return; }

  const cityId = parts[0];
  const city = CITIES.find(c=>c.id===cityId);
  if(!city){ renderNotFound(); return; }

  // City root
  if(parts.length===1){ renderCity(city); return; }

  // Flat list pages (NEW)
  if (parts.length===2 && (parts[1]==='food-flat' || parts[1]==='souvenirs-flat')) {
    const cat = parts[1]==='food-flat' ? 'food' : 'souvenirs';
    renderFlatList(city, cat);
    return;
  }

  // Category
  const category = parts[1];
  if(parts.length===2){ renderCategory(city, category); return; }

  // Item detail (legacy)
  const itemId = parts[2];
  renderItemDetail(cityId, category, itemId);
}
window.addEventListener("hashchange", route);
window.addEventListener("load", ()=>{route(); bindDrawer();});

// ---------- Utils ----------
function copyText(txt){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>showToast('已复制'));
  }else{
    const ta=document.createElement("textarea");
    ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(e){}
    document.body.removeChild(ta); showToast('已复制');
  }
}
function showToast(msg){
  const t=document.getElementById("toast");
  t.textContent = msg || 'Copié ✅';
  t.classList.add("show");
  clearTimeout(showToast._tid);
  showToast._tid=setTimeout(()=>t.classList.remove("show"),1200);
}
function bindDrawer(){
  const btn = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');
  const mask = document.getElementById('drawer-backdrop');
  function open(){drawer.classList.add('open'); mask.classList.add('show'); drawer.setAttribute('aria-hidden','false');}
  function close(){drawer.classList.remove('open'); mask.classList.remove('show'); drawer.setAttribute('aria-hidden','true');}
  if(btn){
    btn.addEventListener('click',()=>{drawer.classList.contains('open')?close():open();});
  }
  if(mask){ mask.addEventListener('click',close); }
  if(drawer){ drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',close)); }
}

// ---------- Home ----------
function renderHome(){
  app.innerHTML = `
    <section class="hero container"> 
      <h1>Bienvenue en Chine !</h1>
      <p>Salut ! Moi, c’est <b>Shangyu</b>.</p>
      <p>Voici un petit guide que j’ai préparé pour toi pour voyager en Chine.</p>
      <p>Tu y trouveras mes recommandations pour visiter <b>Hangzhou</b>, <b>Shanghai</b> et <b>Suzhou</b> — des idées de lieux à découvrir, des restaurants, des spécialités locales et plein de bonnes adresses gourmandes. Je te partage aussi quelques astuces utiles pour voyager en Chine.</p>
      <p>Si tu rencontres le moindre problème, n’hésite pas à me contacter !</p>
      <p>J’espère que tu profiteras pleinement de ton séjour dans la belle région du <b>Jiangnan</b>🌸.</p>
    </section>
    <section class="container">
      <div class="sectionTitle">Villes</div>
      <div class="grid grid-3">
        ${CITIES.map(c=>`
          <a class="card cityCard ${c.theme}" href="#/${c.id}">
            <div class="cityBanner"></div>
            <div class="title">${c.nameFr} <span class="muted mini">${c.nameCn}</span></div>
            <div class="muted mini">${c.intro}</div>
            <div class="spacer"></div>
            <div class="chips">${c.keywords.slice(0,3).map(k=>`<span class="chip">${k}</span>`).join("")}</div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

// ---------- Shared UI ----------
function citySwitcher(currentId){
  return `
    <div class="switcher">
      <label class="mini muted">Ville</label>
      <select id="citySel" class="select">
        ${CITIES.map(c=>`<option value="${c.id}" ${c.id===currentId?'selected':''}>${c.nameFr}</option>`).join('')}
      </select>
    </div>`;
}

// ---------- City ----------
function renderCity(city){
  const imgs = (city.heroImages && city.heroImages.length ? city.heroImages : ["image/hz2.jpg"]);

  app.innerHTML = `
    <!-- Hero slider -->
    <div class="hero-wrap">
      <div class="hero-slider" id="heroSlider" tabindex="0" aria-label="city-hero-slider">
        ${imgs.map(src=>`<div class="hero-slide" style="background-image:url('${src}')"></div>`).join("")}
      </div>
      <div class="hero-overlay">
        <h1 class="hero-title">${city.nameFr} <span class="cn">${city.nameCn}</span></h1>
        ${city.quote ? `<div class="hero-quote">${city.quote}</div>` : ""}
      </div>
      ${imgs.length>1 ? `
        <button class="hero-arrow left"  id="heroPrev" aria-label="previous">‹</button>
        <button class="hero-arrow right" id="heroNext" aria-label="next">›</button>
        <div class="hero-dots" id="heroDots">
          ${imgs.map((_,i)=>`<span class="hero-dot ${i===0?'active':''}" data-i="${i}"></span>`).join("")}
        </div>
      `:``}
    </div>

    <!-- Toolbar -->
    <div class="toolbar">
      ${citySwitcher(city.id)}
      <div class="weather">${city.weatherPlaceholder || ""}</div>
    </div>

    <section class="container">
      <div class="spacer"></div>

      <div class="grid grid-2">
        <a class="card" href="#/${city.id}/attractions">
          <div class="title">Attractions <span class="muted mini">景点</span></div>
          <div class="muted mini">Sites emblématiques et lieux incontournables.</div>
        </a>
        <a class="card" href="#/${city.id}/restaurants">
          <div class="title">Restaurants <span class="muted mini">餐厅</span></div>
          <div class="muted mini">Chinoise / Occidentale / Autres</div>
        </a>
        <a class="card" href="#/${city.id}/shopping">
          <div class="title">Shopping <span class="muted mini">购物</span></div>
          <div class="muted mini">Malls et centres commerciaux.</div>
        </a>
        <a class="card" href="#/${city.id}/food">
          <div class="title">Cuisine locale <span class="muted mini">美食</span></div>
          <div class="muted mini">Spécialités et plats traditionnels。</div>
        </a>
        <a class="card" href="#/${city.id}/souvenirs">
          <div class="title">Produits typiques <span class="muted mini">特产</span></div>
          <div class="muted mini">Souvenirs et produits locaux。</div>
        </a>
      </div>

      <div class="spacer"></div>

      <div class="card">
        ${city.introLong ? `<div class="longtext">${city.introLong.replace(/\n/g,'<br>')}</div>` : ""}
      </div>
    </section>
  `;

  // City switch
  const sel = document.getElementById('citySel');
  if (sel) sel.addEventListener('change',()=>location.hash = `#/${sel.value}`);

  // Hero logic
  const slider = document.getElementById('heroSlider');
  const dots   = Array.from(document.querySelectorAll('#heroDots .hero-dot'));
  const prev   = document.getElementById('heroPrev');
  const next   = document.getElementById('heroNext');

  if(slider){
    const gap = 8;
    const slideWidth = () => slider.getBoundingClientRect().width;
    const currentIndex = () => {
      const idx = Math.round(slider.scrollLeft / (slideWidth() + gap));
      return Math.min(Math.max(idx, 0), Math.max(imgs.length - 1, 0));
    };
    const updateDots = (i) => { dots.forEach((d,idx)=> d.classList.toggle('active', idx===i)); };
    const goTo = (index) => {
      const safe = Math.min(Math.max(index, 0), imgs.length - 1);
      slider.scrollTo({ left: safe * (slideWidth() + gap), behavior: 'smooth' });
      updateDots(safe); restartAutoplay();
    };
    slider.addEventListener('scroll', ()=>{
      if(slider._ticking) return;
      slider._ticking = true;
      requestAnimationFrame(()=>{ slider._ticking = false; updateDots(currentIndex()); });
    });
    dots.forEach(d=> d.addEventListener('click', ()=> goTo(parseInt(d.dataset.i,10))));
    if(prev) prev.addEventListener('click', ()=> goTo(currentIndex()-1));
    if(next) next.addEventListener('click', ()=> goTo(currentIndex()+1));

    if (window._heroAuto) { clearInterval(window._heroAuto); window._heroAuto = null; }
    const prefersReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasMultiple = imgs.length > 1;

    function startAutoplay(){
      if (!hasMultiple || prefersReduce) return;
      window._heroAuto = setInterval(()=>{
        const nextIdx = (currentIndex() + 1) % imgs.length;
        slider.scrollTo({ left: nextIdx * (slideWidth() + gap), behavior: 'smooth' });
      }, 10000);
    }
    function stopAutoplay(){ if (window._heroAuto){ clearInterval(window._heroAuto); window._heroAuto = null; } }
    function restartAutoplay(){ stopAutoplay(); startAutoplay(); }
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    slider.addEventListener('touchstart', stopAutoplay, {passive:true});
    slider.addEventListener('touchend', startAutoplay, {passive:true});
    document.addEventListener('visibilitychange', ()=>{ if (document.hidden) stopAutoplay(); else startAutoplay(); });
    startAutoplay();
  }

  wireCopyButtons();
}

// ---------- Category ----------
function renderCategory(city, category){
  const conf = city.categories[category];
  const __isFood = category==="food";

  // Poster-first rendering for Cuisine locale (food) — independent from conf.items / food.js
  if(category==="food"){
    const _conf = conf || {};
    const poster =
      city.id==="hangzhou" ? (window.HZ_FOOD_POSTER||null) :
      city.id==="shanghai" ? (window.SH_FOOD_POSTER||null) :
      city.id==="suzhou"   ? (window.SZ_FOOD_POSTER||null) : null;

    if(poster){
      const all = [].concat(poster.featured||[]).concat(poster.others||[]);

      const itemHTML = (item)=>{
        const chips = (item.ingredients||[]).map(s=>`<span class="chip">${s}</span>`).join("");
        const restInline = (item.restaurants||[]).map(n=>`
          <span class="rest-inline"><span class="rest-name">${n}</span><button class="copy" data-copy="${n}">📋</button></span>
        `).join(" ");
        const img = item.image ? `<div class="food-imgbox"><img class="food-img" src="${item.image}" alt="${item.cn||''}" loading="lazy" /></div>` : "";
        return `
          <div class="card food-card">
            <div class="food-col-img">${img}</div>
            <div class="food-col-text">
              <div class="food-titleline">
                <span class="cn">${item.cn||''}</span>
                ${item.cn?`<button class="copy" data-copy="${item.cn}">📋</button>`:""}
                ${item.py ? `<span class="py">(${item.py})</span>` : ""}
              </div>
              ${chips ? `<div class="food-chipline">${chips}</div>` : ""}
              ${item.fr ? `<div class="food-desc">${item.fr}</div>` : ""}
              ${item.avis ? `<div class="food-avis">☁️ ${item.avis}</div>` : ""}
              ${restInline ? `<div class="food-restline"><span class="label">Restaurants recommandés:</span> ${restInline}</div>` : ""}
            </div>
          </div>
        `;
      };

      const title = _conf?.title || "Cuisine locale";
      app.innerHTML = `
        <div class="container">
          <div class="row">
            
            <a class="btn" href="#/${city.id}">← Retour aux catégories</a>

            <div class="spacer"></div>
            <div class="mini muted">${city.nameFr} · ${title}</div>
          </div>
        </div>
        <section class="container">
          <div class="flat-title">${title}</div>
          <div class="flat-list">
            ${all.map(itemHTML).join('')}
          </div>
        </section>
      `;
      return;
    }
  }
if(!conf){ renderNotFound(); return; }

  let items = Array.isArray(conf.items) ? conf.items.slice() : [];

  // only restaurants provide filter
  let filterHTML = "";
  if (category === "restaurants") {
    const types = Array.from(new Set(items.map(i => i.category).filter(Boolean)));
    filterHTML = `
      <div class="row">
        <label class="mini muted">类别</label>
        <select id="filterType" class="select">
          <option value="">全部</option>
          ${types.map(t=>`<option value="${t}">${t}</option>`).join("")}
        </select>
      </div>`;
  }

  // Attractions sorting
  if (category === "attractions") {
    const TOP = ["xihu","lingyin","qinghefang","taiziwan","xixi","longjing"];
    const tenSceneKey = "westlake-ten";
    const topSet = new Set(TOP);
    const top = [], normal = [], ten = [];
    for (const it of items) {
      if (topSet.has(it.id)) top.push(it);
      else if (it.group === tenSceneKey) ten.push(it);
      else normal.push(it);
    }
    normal.sort((a,b)=> (b.popular||0) - (a.popular||0));
    items = [
      ...TOP.map(id => top.find(x=>x && x.id===id)).filter(Boolean),
      ...normal,
      ...ten
    ];
  }

  const buildList = (arr)=>{
    if(category==='food' && city.id==='hangzhou'){
      // Render the poster cards exactly once
      return `<div class="list">${itemCardLink(city, category, {__once:true})}</div>`;
    }
    return `
    <div class="list">
      ${arr.map(item=>itemCardLink(city, category, item)).join("")}
    </div>`;
  };

  // Optional shortcut buttons to Flat pages for food & souvenirs
  const flatLinks = `
    ${category==='food' ? `<div class="row mini"><a class="btn" href="#/${city.id}/food-flat">📄 查看扁平清单</a></div>` : '' }
    ${category==='souvenirs' ? `<div class="row mini"><a class="btn" href="#/${city.id}/souvenirs-flat">📄 查看扁平清单</a></div>` : '' }
  `;

  app.innerHTML = `
    <div class="toolbar">
      <div class="toolbar-top">
        <a class="btn" href="#/${city.id}">← ${city.nameFr}</a>
        ${citySwitcher(city.id)}
      </div>
      <div class="toolbar-bottom">
        ${filterHTML}
        <div class="weather">${city.weatherPlaceholder || ""}</div>
      </div>
    </div>
    <section class="container">
      <div class="sectionTitle">${city.nameFr} · ${conf.title}</div>
      ${__isFood?"":flatLinks}
      ${items.length ? buildList(items) : `<div class="emptystate">Pas encore de contenu ici. Ajoutez vos recommandations !</div>`}
    </section>`;

  const sel = document.getElementById('citySel');
  if (sel) sel.addEventListener('change',()=>location.hash = `#/${sel.value}/${category}`);

  const filterSel = document.getElementById('filterType');
  if (filterSel) {
    filterSel.addEventListener('change', ()=>{
      const val = filterSel.value;
      const filtered = val ? items.filter(i=>i.category===val) : items;
      const section = document.querySelector("section.container");
      section.innerHTML =
        `<div class="sectionTitle">${city.nameFr} · ${conf.title}</div>` +
        flatLinks +
        (filtered.length ? buildList(filtered) : `<div class="emptystate">暂无该分类数据</div>`);
      wireCopyButtons();
    });
  }

  wireCopyButtons();
}

// ---------- Icon helper ----------
function iconForType(type){
  if(!type) return {emoji:"📍", label:"—"};
  const t = String(type).toLowerCase();
  if (t.includes("自然") || t.includes("nature"))   return {emoji:"🌿", label:"自然"};
  if (t.includes("人文") || t.includes("culture"))  return {emoji:"🏛️", label:"人文"};
  if (t.includes("现代") || t.includes("moderne"))  return {emoji:"🏙️", label:"现代"};
  return {emoji:"📍", label:type};
}

// ---------- Card builders ----------
function itemCardLink(city, category, item){
  const id = `${city.id}:${category}:${item.cn}`;
  const favActive = isFav(id);
  const favBtn0 = `<button class="favbtn" data-fav-id="${id}">${favActive?'★Favori':'☆Favori'}</button>`;
  const href0 = `#/${city.id}/${category}/${item.id||encodeURIComponent(item.cn)}`;

  
  /* CITY FOOD CARDS (non-clickable, image-left text-right, 5-line order) */
  if(category==="food"){
    const poster = (city.id==="hangzhou") ? (window.HZ_FOOD_POSTER||null)
                 : (city.id==="shanghai") ? (window.SH_FOOD_POSTER||null)
                 : (city.id==="suzhou") ? (window.SZ_FOOD_POSTER||null)
                 : null;

    if(poster){
      // Ensure we only emit once per city/category even if itemCardLink is called multiple times
      window.__FOOD_POSTER_EMITTED = window.__FOOD_POSTER_EMITTED || {};
      const key = city.id + ":food";
      if(window.__FOOD_POSTER_EMITTED[key]) return "";
      window.__FOOD_POSTER_EMITTED[key] = true;

      const all = [].concat(poster.featured||[]).concat(poster.others||[]);

      return all.map(item=>{
        const chips = (item.ingredients||[]).map(s=>`<span class="chip">${s}</span>`).join("");
        const restInline = (item.restaurants||[]).map(n=>`
          <span class="rest-inline"><span class="rest-name">${n}</span><button class="copy" data-copy="${n}">📋</button></span>
        `).join(" ");

        const img = item.image ? `<div class="food-imgbox"><img class="food-img" src="${item.image}" alt="${item.cn||''}" loading="lazy" /></div>` : "";

        return `
          <div class="card food-card">
            <div class="food-col-img">${img}</div>
            <div class="food-col-text">
              <div class="food-titleline">
                <span class="cn">${item.cn||''}</span>
                ${item.cn?`<button class="copy" data-copy="${item.cn}">📋</button>`:""}
                ${item.py ? `<span class="py">(${item.py})</span>` : ""}
              </div>
              ${chips ? `<div class="food-chipline">${chips}</div>` : ""}
              ${item.fr ? `<div class="food-desc">${item.fr}</div>` : ""}
              ${item.avis ? `<div class="food-avis">☁️ ${item.avis}</div>` : ""}
              ${restInline ? `<div class="food-restline"><span class="label">Restaurants recommandés:</span> ${restInline}</div>` : ""}
            </div>
          </div>
        `;
      }).join("");
    }
  }

if(category==="attractions"){
    const href = `#/${city.id}/${category}/${item.id||encodeURIComponent(item.cn)}`;
    const favId = `${city.id}:${category}:${item.cn}`;
    const favActive = isFav(favId);
    const favBtn = `<button class="favbtn" data-fav-id="${favId}">${favActive ? '★ Favori' : '☆ Favori'}</button>`;
    const sceneClass = item.group === 'westlake-ten' ? 'scene-ten' : '';
    const lingTeaClass = item.group === 'lingyin-longjing' ? 'zone-lingtea' : '';
    const mark = item.group === 'westlake-ten' ? '（Lac de l’Ouest）' : '';
    const typeLabel = item.type || item.category || "—";
    const imgSrc = item.image || (item.detail && item.detail.img);
    const img = imgSrc ? `<img class="attraction-thumb" src="${imgSrc}" alt="${item.fr} ${item.cn}" loading="lazy" />` : '';
    const oneline = item.note || item.desc || "";

    return `
      <a class="card attraction-card ${sceneClass} ${lingTeaClass}" href="${href}">
        <div class="row">
          <div class="title">
            ${item.fr}
            <span class="cn">${item.cn}</span>
            <button class="copy" data-copy="${item.cn}" title="复制中文名">📋</button>
            <span class="py">(${item.py || ""})</span>
            ${mark}
          </div>
        </div>
        <div class="attraction-meta">
          <span class="type-label">${typeLabel}</span>
          ${favBtn}
        </div>
        ${img}
        ${oneline ? `<div class="attraction-desc">${oneline}</div>` : ''}
        <div class="attraction-footer">
          <span>⏱ ${item.duration || "—"}</span>
          <span>·</span>
          <span>🎫 ${item.ticket || "—"}</span>
        </div>
      </a>
    `;
  }

  if(category==="restaurants"){
    return `<a class="card" href="${href0}">
      <div class="row">
        <div class="title">${item.fr} <span class="cn">${item.cn}</span> <span class="py">(${item.py})</span></div>
        ${favBtn0}
      </div>
      <div class="row mini muted">
        <span>${(item.tags||[]).join(" · ")||item.category||"—"}</span> · 
        <span>Prix: ${item.price||"—"}</span> · 
        <span>Horaires: ${item.open||"—"}</span> · 
        <span>Réservation: ${item.reserve||"—"}</span>
      </div>
      ${item.dish ? `<div class="mini">Plat recommandé: ${item.dish.fr} <span class="cn">${item.dish.cn}</span> <span class="py">(${item.dish.py})</span></div>` : ""}
    </a>`;
  }

  if(category==="shopping"){
    return `<a class="card" href="${href0}">
      <div class="row">
        <div class="title">${item.fr} <span class="cn">${item.cn}</span> <span class="py">(${item.py||''})</span></div>
        <span class="tag">${item.type||"—"}</span>${favBtn0}
      </div>
      <div class="muted mini">${item.note||""}</div>
    </a>`;
  }

  if(category==="food"){
    return `<div class="card">
      <div class="row">
        <div class="title">${item.fr} <span class="cn">${item.cn}</span> <span class="py">(${item.py})</span> 
          <button class="copy" data-copy="${item.cn}" title="Copier">📋</button>
        </div>
        ${favBtn0}
      </div>
      <div class="muted mini">${item.tip||""}</div>
    </div>`;
  }

  if(category==="souvenirs"){
    return `<div class="card">
      <div class="row">
        <div class="title">${item.fr} <span class="cn">${item.cn}</span> <span class="py">(${item.py})</span> 
          <button class="copy" data-copy="${item.cn}" title="Copier">📋</button>
        </div>
        ${favBtn0}
      </div>
    </div>`;
  }

  return `<div class="card">—</div>`;
}

// ---------- Detail ----------
function renderItemDetail(cityId, category, itemId){
  const city = CITIES.find(c=>c.id===cityId);
  const conf = city?.categories?.[category];
  const item = conf?.items?.find(i => (i.id || encodeURIComponent(i.cn)) === itemId);
  if(!item){ renderNotFound(); return; }

  app.innerHTML = `
    <div class="toolbar">
      <div class="row">
        <a class="btn" href="#/${cityId}/${category}">← Retour</a>
        <div class="weather">${city.weatherPlaceholder || ""}</div>
      </div>
    </div>
    <section class="container">
      <div class="card">
        <div class="title">${item.fr} <span class="cn">${item.cn||''}</span> <span class="py">(${item.py||''})</span></div>
        ${item.detail?.img?`<img class="detail-img" src="${item.detail.img}" alt="">`:''}
        <div class="muted mini">${item.detail?.intro || item.note || ""}</div>
        <div class="spacer"></div>
        <div class="badges">
          ${item.detail?.address?`<span class="badge">📍 ${item.detail.address}</span>`:''}
          ${item.detail?.open?`<span class="badge">🕒 ${item.detail.open}</span>`:''}
          ${item.detail?.transport?`<span class="badge">🚇 ${item.detail.transport}</span>`:''}
          ${item.detail?.metro?`<span class="badge">🚇 ${item.detail.metro}</span>`:''}
          ${item.price?`<span class="badge">💰 ${item.price}</span>`:''}
          ${item.reserve?`<span class="badge">📞 ${item.reserve}</span>`:''}
        </div>
        ${item.dish?`<div class="spacer"></div><div class="mini">Plat recommandé: ${item.dish.fr} <span class="cn">${item.dish.cn}</span> <span class="py">(${item.dish.py})</span></div>`:''}
        ${item.detail?.tips?.length?`<div class="spacer"></div><div class="mini">Tips: ${item.detail.tips.join(' · ')}</div>`:''}
      </div>
    </section>
  `;
  wireCopyButtons();
}

// ---------- Favorites ----------
function renderFavorites(){
  const fav = loadFav();
  const currentCity = 'hangzhou';
  const citySelect = citySwitcher(currentCity);
  app.innerHTML = `
    <div class="toolbar">
      ${citySelect}
      <div class="legend">
        <span class="badge"><span class="dot attraction"></span> 景点</span>
        <span class="badge"><span class="dot restaurant"></span> 餐厅</span>
        <a class="btn" href="#/">← Accueil</a>
      </div>
    </div>
    <section class="container">
      <div class="sectionTitle">Favoris · 收藏（地图+列表）</div>
      <div class="mapwrap">
        <div id="favmap">${renderFavMap(fav)}</div>
        <div>
          ${fav.length?`<div class="list">${fav.map(f=>`
            <div class="card">
              <div class="row">
                <div class="title">${f.nameFr} <span class="cn">${f.nameCn}</span> <span class="py">(${f.pinyin||''})</span></div>
                <button class="favbtn" data-fav-id="${f.id}">★ 已收藏（点击移除）</button>
              </div>
              <div class="mini muted">${f.cityName} · ${f.category}${f.geo?` · <code>${f.geo.lat}, ${f.geo.lng}</code>`:""}</div>
            </div>`).join('')}</div>`:
          `<div class="emptystate">暂无收藏。去各城市页把喜欢的餐厅/景点加入收藏吧～</div>`}
        </div>
      </div>
    </section>`;
  const sel = document.getElementById('citySel');
  if(sel){
    sel.addEventListener('change',()=>{
      const favAll = loadFav();
      const filtered = favAll.filter(f=>f.cityId===sel.value);
      document.getElementById('favmap').innerHTML = renderFavMap(filtered);
      const listHtml = filtered.length?`<div class="list">${filtered.map(f=>`
        <div class="card"><div class="row"><div class="title">${f.nameFr} <span class="cn">${f.nameCn}</span> <span class="py">(${f.pinyin||''})</span></div><button class="favbtn" data-fav-id="${f.id}">★ 已收藏（点击移除）</button></div><div class="mini muted">${f.cityName} · ${f.category}${f.geo?` · <code>${f.geo.lat}, ${f.geo.lng}</code>`:""}</div></div>`).join('')}</div>`:`<div class="emptystate">该城市暂无收藏。</div>`;
      document.querySelector('.mapwrap > div:nth-child(2)').innerHTML = listHtml;
      attachFavHandlers();
    });
  }
  attachFavHandlers();
}

function renderFavMap(points){
  const pts = points.filter(p=>p.geo && typeof p.geo.lat==='number' && typeof p.geo.lng==='number');
  if(!pts.length){
    return `<div class="mapbox">暂无坐标数据（给收藏添加 geo:{lat,lng}）</div>`;
  }
  const pad = 20, W = 800, H = 420;
  const lats = pts.map(p=>p.geo.lat), lngs = pts.map(p=>p.geo.lng);
  const minLat=Math.min(...lats), maxLat=Math.max(...lats);
  const minLng=Math.min(...lngs), maxLng=Math.max(...lngs);
  const spanLat = Math.max(1e-6, maxLat - minLat);
  const spanLng = Math.max(1e-6, maxLng - minLng);
  const proj = (lat, lng)=>{
    const x = pad + ( (lng - minLng) ) / spanLng * (W - pad*2);
    const y = pad + ( (maxLat - lat) ) / spanLat * (H - pad*2);
    return {x,y};
  };
  const circles = pts.map(p=>{
    const {x,y} = proj(p.geo.lat, p.geo.lng);
    const color = p.category==='attractions' ? '#2563eb' : (p.category==='restaurants' ? '#16a34a' : '#111');
    return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${color}" opacity="0.9"/><title>${p.nameFr} (${p.nameCn})</title></g>`;
  }).join('');
  return `
    <div class="mapbox">
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-label="favoris-map">
        <rect x="0" y="0" width="${W}" height="${H}" fill="#f8fafc"/>
        <g>${circles}</g>
      </svg>
    </div>
  `;
}

// ---------- Tips / Contact / 404 ----------
function renderTips(){
  app.innerHTML = `
    <div class="toolbar">${citySwitcher('hangzhou')}<div class="row"><span class="mini muted">Astuces utiles pour voyager</span></div></div>
    <section class="container">
      <div class="sectionTitle">Tips · 小贴士</div>
      <div class="list">
        <div class="card"><b>Paiement</b><br><span class="mini muted">Alipay/WeChat Pay, cartes bancaires internationales parfois limitées.</span></div>
        <div class="card"><b>Transport</b><br><span class="mini muted">Gaode/高德地图 pour la navigation, Didi pour taxis.</span></div>
        <div class="card"><b>Connexion</b><br><span class="mini muted">eSIM/Carte locale recommandée。</span></div>
      </div>
    </section>`;
  const sel = document.getElementById('citySel');
  if(sel) sel.addEventListener('change',()=>location.hash = `#/${sel.value}`);
}
function renderContact(){
  app.innerHTML = `
    <section class="container">
      <div class="sectionTitle">Contact</div>
      <p style="line-height:1.6;margin-bottom:24px;">
        Si tu rencontres le moindre souci — un problème de paiement, si tu ne te sens pas bien et que tu as besoin d’acheter des médicaments, si tu ne sais pas quel restaurant choisir, ou même si tu as besoin d’un coup de main pour te disputer — ou simplement si tu veux me raconter quelque chose d’amusant ou partager tes découvertes, n’hésite surtout pas à me contacter !<br><br>
        Tu peux m’ajouter sur <b>WeChat</b> ou <b>WhatsApp</b> et m’écrire à tout moment.😆
      </p>

      <div class="grid grid-2">
        <div class="card contactCard">
          <div class="title">WeChat</div>
          <div class="row mini">
            <b>ID:</b> <span>${CONTACT.wechatId}</span>
            <button class="copy" data-copy="${CONTACT.wechatId}">📋 Copier</button>
          </div>
          <div class="spacer"></div>
          ${CONTACT.wechatQR
            ? `<img src="${CONTACT.wechatQR}" alt="QR WeChat" />`
            : `<div class="emptystate mini">Ajoutez une image QR (CONTACT.wechatQR)</div>`}
        </div>

        <div class="card contactCard">
          <div class="title">WhatsApp</div>
          <div class="row mini">
            <b>Numéro:</b> <span>${CONTACT.whatsapp}</span>
            <button class="copy" data-copy="${CONTACT.whatsapp}">📋 Copier</button>
          </div>
          <div class="spacer"></div>
          ${CONTACT.whatsappQR
            ? `<img src="${CONTACT.whatsappQR}" alt="QR WhatsApp" />`
            : `<div class="emptystate mini">Ajoutez une image QR (CONTACT.whatsappQR)</div>`}
        </div>
      </div>
    </section>`;
  wireCopyButtons();
}
function renderNotFound(){
  app.innerHTML = `<section class="container"><div class="emptystate">Page introuvable. <a class="btn" href="#/">Retour à l’accueil</a></div></section>`;
}

// ---------- Handlers ----------
function wireCopyButtons(){
  app.querySelectorAll("[data-copy]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.preventDefault();
      e.stopPropagation();
      const txt = btn.getAttribute("data-copy");
      copyText(txt);
    });
  });
  attachFavHandlers();
}
function attachFavHandlers(){
  app.querySelectorAll('[data-fav-id]').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-fav-id');
      const [cityId, category, key] = id.split(':');
      const city = CITIES.find(c=>c.id===cityId);
      const item = (city?.categories?.[category]?.items||[]).find(x=>x.cn===key);
      if(!item) return;
      toggleFav({ id, cityId, cityName: city.nameFr, category, nameFr:item.fr, nameCn:item.cn, pinyin:item.py, geo: item.geo||null });
    })
  })
}

// ---------- NEW: Flat List renderer ----------
function renderFlatList(city, category){
  const conf = city?.categories?.[category];
  const items = Array.isArray(conf?.items) ? conf.items : [];

  const titleMap = {
    food: 'Cuisine locale · 扁平清单',
    souvenirs: '特产 / 伴手礼 · 扁平清单'
  };
  const title = titleMap[category] || 'Liste';

  const itemHTML = (it)=>`
    <div class="flat-item">
      <div class="name">
        ${it.fr || ''} <span class="cn">${it.cn || ''}</span>
        ${it.py ? `<span class="py">(${it.py})</span>`:''}
      </div>
      <div class="meta">
        ${it.type ? `<span>${it.type}</span>`:''}
        ${it.price ? `<span>💰 ${it.price}</span>`:''}
        ${it.detail?.open ? `<span>🕒 ${it.detail.open}</span>`:''}
      </div>
      ${(it.image || it.detail?.img) ? `<img src="${it.image || it.detail.img}" alt="${(it.fr||'') + ' ' + (it.cn||'')}">` : ''}
      ${(it.note || it.desc) ? `<div class="desc">${it.note || it.desc}</div>` : ''}
    </div>`;

  app.innerHTML = `
    <div class="flat-toolbar">
      <div class="row">
        <a class="btn" href="#/${city.id}/${category}">← 返回分类页</a>
        <div class="spacer"></div>
        <div class="mini muted">${city.nameFr} · ${_conf?.title || ''}</div>
      </div>
    </div>
    <section class="container">
      <div class="flat-title">${title}</div>
      <div class="flat-list">
        ${items.map(itemHTML).join('')}
      </div>
    </section>
  `;
}
