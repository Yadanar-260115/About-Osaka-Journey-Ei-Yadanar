// script.js
// モーダル + 自動スライド（日本語データ付き）
// 画像は Unsplash のキーワード画像を使っています（テスト用）。
// 実際の固定画像にする場合は data.images を適切なURLに差し替えてください。

const spots = [
  {
    id: 'osakacastle',
    title: '大阪城（大阪城）',
    thumb: 'https://source.unsplash.com/600x400/?osaka-castle',
    images: [
      'images/glico.jpg',
      'images/glico.jpg',
      'images/glico.jpg'
    ],
    
    desc: `大阪を代表する史跡で、豊臣秀吉が築いた城を起源とする天守閣と広大な公園から成ります。内部は資料展示や展望フロアがあり、最上階からは大阪市街の景色が一望できます。桜の季節は特に美しく、夜間ライトアップも人気です。`,
    citation: '出典：Wikipedia（Osaka Castle）  [oai_citation:0‡Wikipedia](https://en.wikipedia.org/wiki/Osaka_Castle?utm_source=chatgpt.com)'
  },
  {
    id: 'dotonbori',
    title: '道頓堀（道頓堀）',
    thumb: 'https://source.unsplash.com/600x400/?dotonbori',
    images: [
      'https://source.unsplash.com/1200x800/?dotonbori',
      'https://source.unsplash.com/1200x800/?glico-sign',
      'https://source.unsplash.com/1200x800/?takoyaki'
    ],
    desc: `道頓堀は難波の運河沿いに広がる繁華街で、ネオン看板やグリコのランナー看板がシンボルです。飲食店が立ち並び、たこ焼き・お好み焼きなどの大阪グルメを気軽に楽しめます。夜の賑わいと写真スポットが豊富です。`,
    citation: '出典：Wikipedia（Dōtonbori）  [oai_citation:1‡Wikipedia](https://en.wikipedia.org/wiki/D%C5%8Dtonbori?utm_source=chatgpt.com)'
  },
  {
    id: 'shinsaibashi',
    title: '心斎橋（心斎橋）',
    thumb: 'https://source.unsplash.com/600x400/?shinsaibashi',
    images: [
      'https://source.unsplash.com/1200x800/?shinsaibashi',
      'https://source.unsplash.com/1200x800/?shopping-street',
      'https://source.unsplash.com/1200x800/?japan-shopping'
    ],
    desc: `大阪を代表するショッピングエリア。アーケードや大きなデパート、ブランドショップ、若者文化のアメリカ村などが近接しており、買い物・散策に便利です。雨の日でも楽しめる利点があります。`,
    citation: '出典：Wikipedia（Shinsaibashi）  [oai_citation:2‡Wikipedia](https://en.wikipedia.org/wiki/Shinsaibashi?utm_source=chatgpt.com)'
  },
  {
    id: 'umeda-sky',
    title: '梅田スカイビル（Umeda Sky Building）',
    thumb: 'https://source.unsplash.com/600x400/?umeda-sky-building',
    images: [
      'https://source.unsplash.com/1200x800/?umeda-sky-building',
      'https://source.unsplash.com/1200x800/?osaka-night-view',
      'https://source.unsplash.com/1200x800/?observation-deck'
    ],
    desc: `２棟のタワーが上部で連結された特徴的な超高層ビル。空中庭園展望台からは360度の展望が楽しめ、夜景スポットとして人気です。建築デザインも観光名所の一つです。`,
    citation: '出典：Wikipedia（Umeda Sky Building）  [oai_citation:3‡Wikipedia](https://en.wikipedia.org/wiki/Umeda_Sky_Building?utm_source=chatgpt.com)'
  },
  {
    id: 'kaiyukan',
    title: '海遊館（Osaka Aquarium KAIYUKAN）',
    thumb: 'https://source.unsplash.com/600x400/?kaiyukan',
    images: [
      'https://source.unsplash.com/1200x800/?whale-shark',
      'https://source.unsplash.com/1200x800/?aquarium,osaka',
      'https://source.unsplash.com/1200x800/?underwater,tunnel'
    ],
    desc: `世界的にも有名な大型水族館で、ジンベエザメが泳ぐ大きな水槽が名物です。多層構成の展示で海洋生態系をテーマにした展示が連なります。親子連れや海洋生物好きにおすすめです。`,
    citation: '出典：Wikipedia（Osaka Aquarium Kaiyukan）  [oai_citation:4‡Wikipedia](https://en.wikipedia.org/wiki/Osaka_Aquarium_Kaiyukan?utm_source=chatgpt.com)'
  },
  {
    id: 'tsutenkaku',
    title: '通天閣（Tsūtenkaku）',
    thumb: 'https://source.unsplash.com/600x400/?tsutenkaku',
    images: [
      'https://source.unsplash.com/1200x800/?tsutenkaku',
      'https://source.unsplash.com/1200x800/?shinsekai',
      'https://source.unsplash.com/1200x800/?retro-tower'
    ],
    desc: `新世界のシンボルとなる展望塔。戦前に建てられた初代塔の流れを汲む歴史をもち、現在は復興された塔として地元のランドマークです。周辺にはレトロな飲食街が広がります。`,
    citation: '出典：Wikipedia（Tsūtenkaku）  [oai_citation:5‡Wikipedia](https://en.wikipedia.org/wiki/Ts%C5%ABtenkaku?utm_source=chatgpt.com)'
  },
  {
    id: 'kuromon',
    title: '黒門市場（Kuromon Ichiba）',
    thumb: 'https://source.unsplash.com/600x400/?kuromon-market',
    images: [
      'https://source.unsplash.com/1200x800/?japanese-market',
      'https://source.unsplash.com/1200x800/?fish-market',
      'https://source.unsplash.com/1200x800/?street-food,japan'
    ],
    desc: `「台所」として知られる市場で、新鮮な魚介類や食材を売る店が並びます。観光客向けの食べ歩き屋台も多く、食文化を気軽に体験できるエリアです。`,
    citation: '出典：Kuromon（公式／解説）  [oai_citation:6‡黒門市場](https://kuromon.com/en/history-en/?utm_source=chatgpt.com)'
  },
  {
    id: 'katsuoji',
    title: '勝尾寺（かつおうじ）',
    thumb: 'https://source.unsplash.com/600x400/?katsuoji',
    images: [
      'https://source.unsplash.com/1200x800/?katsuoji',
      'https://source.unsplash.com/1200x800/?daruma',
      'https://source.unsplash.com/1200x800/?japan-temple'
    ],
    desc: `箕面市にある歴史ある寺院で「勝ちダルマ」が有名。勝運や開運を祈願する参拝者が多く、季節ごとの自然景観も美しい寺です。`,
    citation: '出典：Wikipedia（勝尾寺）  [oai_citation:7‡Wikipedia](https://ja.wikipedia.org/wiki/%E5%8B%9D%E5%B0%BE%E5%AF%BA?utm_source=chatgpt.com)'
  },
  {
    id: 'hozenji',
    title: '法善寺（ほうぜんじ）',
    thumb: 'https://source.unsplash.com/600x400/?hozenji',
    images: [
      'https://source.unsplash.com/1200x800/?hozenji',
      'https://source.unsplash.com/1200x800/?moss-statue',
      'https://source.unsplash.com/1200x800/?hozenji-yokocho'
    ],
    desc: `難波にある浄土宗の寺で、苔むした「水掛不動（みずかけふどう）」が有名。法善寺横丁の風情ある路地と合わせて、落ち着いた参拝や縁起を願う人々に親しまれています。`,
    citation: '出典：Wikipedia（法善寺）  [oai_citation:8‡Wikipedia](https://en.wikipedia.org/wiki/H%C5%8Dzen-ji_%28Osaka%29?utm_source=chatgpt.com)'
  },
  {
    id: 'doguyasuji',
    title: '道具屋筋（千日前道具屋筋商店街）',
    thumb: 'https://source.unsplash.com/600x400/?kitchen-tools,japan',
    images: [
      'https://source.unsplash.com/1200x800/?kitchen-utensils',
      'https://source.unsplash.com/1200x800/?japanese-market,tools',
      'https://source.unsplash.com/1200x800/?cookware-shop'
    ],
    desc: `プロ用の調理器具や道具が並ぶ商店街。料理人や飲食店経営者に愛用される一方、家庭用の珍しい道具や土産も見つかります。台所文化を支える専門街です。`,
    citation: '出典：道具屋筋（公式）  [oai_citation:9‡doguyasuji.or.jp](https://www.doguyasuji.or.jp/?utm_source=chatgpt.com)'
  },
  {
    id: 'sumiyoshi',
    title: '住吉大社（Sumiyoshi Taisha）',
    thumb: 'https://source.unsplash.com/600x400/?sumiyoshi-taisha',
    images: [
      'https://source.unsplash.com/1200x800/?sumiyoshi-taisha',
      'https://source.unsplash.com/1200x800/?japanese-shrine',
      'https://source.unsplash.com/1200x800/?shrine-architecture'
    ],
    desc: `全国の住吉神社の総本社で、住吉造という古い神社建築様式で知られます。初詣の参拝客が多く、本殿群は国宝に指定されています。海の守りや航海安全の神としての信仰も深いです。`,
    citation: '出典：Wikipedia（住吉大社）  [oai_citation:10‡Wikipedia](https://en.wikipedia.org/wiki/Sumiyoshi-taisha?utm_source=chatgpt.com)'
  },
  {
    id: 'shitennoji',
    title: '四天王寺（Shitennō-ji）',
    thumb: 'https://source.unsplash.com/600x400/?shitennoji',
    images: [
      'https://source.unsplash.com/1200x800/?shitennoji',
      'https://source.unsplash.com/1200x800/?ancient-temple',
      'https://source.unsplash.com/1200x800/?japan-temple-old'
    ],
    desc: `聖徳太子建立と伝えられる日本最古級の寺院の一つ。長い歴史と何度も再建された建築を通じて、仏教文化と地域の歴史を伝えます。境内は広くゆったり散策できます。`,
    citation: '出典：Wikipedia（四天王寺）  [oai_citation:11‡Wikipedia](https://ja.wikipedia.org/wiki/%E5%9B%9B%E5%A4%A9%E7%8E%8B%E5%AF%BA?utm_source=chatgpt.com)'
  },
  {
    id: 'usj',
    title: 'ユニバーサル・スタジオ・ジャパン（USJ）',
    thumb: 'https://source.unsplash.com/600x400/?universal-studios-japan',
    images: [
      'https://source.unsplash.com/1200x800/?universal-studios-japan',
      'https://source.unsplash.com/1200x800/?super-nintendo-world',
      'https://source.unsplash.com/1200x800/?theme-park,japan'
    ],
    desc: `大阪の大型テーマパーク。ハリウッド系アトラクションに加え、スーパー・ニンテンドー・ワールド等の人気エリアがあり、国内外から多くの来場者を集めます。季節のパレードやイベントも魅力です。`,
    citation: '出典：Wikipedia（Universal Studios Japan）  [oai_citation:12‡Wikipedia](https://en.wikipedia.org/wiki/Universal_Studios_Japan?utm_source=chatgpt.com)'
  }
];

// --- DOM 生成 ---
const spotsEl = document.getElementById('spots');
spots.forEach(s => {
  const card = document.createElement('article');
  card.className = 'card';
  card.tabIndex = 0;
  card.innerHTML = `
    < img loading="lazy" src="${s.thumb}" alt="${s.title}">
    <div class="card-body">
      <h3>${s.title}</h3>
      <p>${s.desc.slice(0,110)}…</p >
    </div>
  `;
  card.addEventListener('click', ()=> openModal(s));
  card.addEventListener('keypress', (e)=> { if(e.key==='Enter') openModal(s); });
  spotsEl.appendChild(card);
});

// --- モーダル / カルーセル 制御 ---
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalCitation = document.getElementById('modalCitation');
const carouselImage = document.querySelector('.carousel-image');
const modalClose = document.getElementById('modalClose');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSpot=null;
let currentIndex=0;
let autoTimer = null;
const AUTO_INTERVAL = 4000; // 4秒で自動切替

function openModal(spot){
  currentSpot = spot;
  currentIndex = 0;
  modalTitle.textContent = spot.title;
  modalText.textContent = spot.desc;
  modalCitation.innerHTML = spot.citation;
  carouselImage.src = spot.images[currentIndex];
  carouselImage.alt = `${spot.title} 写真 ${currentIndex+1}`;
  modal.setAttribute('aria-hidden','false');
  startAuto();
  document.body.style.overflow='hidden';
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  stopAuto();
  document.body.style.overflow='';
}

function showIndex(i){
  if(!currentSpot) return;
  currentIndex = (i + currentSpot.images.length) % currentSpot.images.length;
  carouselImage.src = currentSpot.images[currentIndex];
  carouselImage.alt = `${currentSpot.title} 写真 ${currentIndex+1}`;
}

function next(){
  showIndex(currentIndex+1);
}
function prev(){
  showIndex(currentIndex-1);
}
function startAuto(){
  stopAuto();
  autoTimer = setInterval(()=> next(), AUTO_INTERVAL);
}
function stopAuto(){
  if(autoTimer){ clearInterval(autoTimer); autoTimer=null; }
}

// イベント
modalClose.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);
prevBtn.addEventListener('click', ()=>{ prev(); startAuto(); });
nextBtn.addEventListener('click', ()=>{ next(); startAuto(); });

// キーボード対応
document.addEventListener('keydown', (e)=>{
  if(modal.getAttribute('aria-hidden')==='false'){
    if(e.key==='Escape') closeModal();
    if(e.key==='ArrowRight') { next(); startAuto(); }
    if(e.key==='ArrowLeft') { prev(); startAuto(); }
  }
});

// クリックで閉じる（背景部分）
document.getElementById('modalClose').addEventListener('click', closeModal);

// 画像クリックすると手動で次へ
carouselImage.addEventListener('click', ()=>{ next(); startAuto(); });

/* 初期フォーカス角度：アクセシビリティ向上のためモーダルに開いたら close ボタンにフォーカス */
modal.addEventListener('transitionend', ()=>{
  if(modal.getAttribute('aria-hidden')==='false'){
    modalCloseBtn.focus();
  }
});