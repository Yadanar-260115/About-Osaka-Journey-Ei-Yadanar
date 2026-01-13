// データ（日本語の説明 + 画像配列）
// 画像は例。好みの画像URLに差し替えてください。
const spots = {
  osakacastle: {
    title: "大阪城（Osaka Castle）",
    desc: "豊臣秀吉が築いた大阪の象徴。天守閣の展望と四季の景色、特に桜が人気です。",
    facts: ["アクセス：天満橋／森ノ宮からバス・徒歩","おすすめ：桜の季節、展示見学"],
    images: [
      "https://source.unsplash.com/1200x800/?osaka,castle",
      "https://source.unsplash.com/1200x800/?osaka,castle,park",
      "https://source.unsplash.com/1200x800/?osaka,castle,cherry"
    ]
  },

  shinsaibashi: {
    title: "心斎橋（Shinsaibashi）",
    desc: "大型のショッピングストリート。ブランド店からローカル店まで揃う買い物天国。",
    facts: ["アクセス：心斎橋駅直結","おすすめ：ショッピング・カフェ巡り"],
    images: [
      "https://source.unsplash.com/1200x800/?shinsaibashi,osaka",
      "https://source.unsplash.com/1200x800/?-shopping-street,japan",
      "https://source.unsplash.com/1200x800/?shopping,arcade"
    ]
  },

  americamura: {
    title: "アメリカ村（American Mura）",
    desc: "ストリートカルチャーの中心。古着屋やカフェ、ストリートアートが魅力。",
    facts: ["アクセス：心斎橋から徒歩","おすすめ：フォトスポット・古着探し"],
    images: [
      "https://source.unsplash.com/1200x800/?america-mura,osaka",
      "https://source.unsplash.com/1200x800/?street-fashion,japan",
      "https://source.unsplash.com/1200x800/?harajuku-style"
    ]
  },

  tsutenkaku: {
    title: "通天閣（Tsutenkaku）",
    desc: "新世界エリアのランドマーク。展望台やビリケン像など、大阪らしい雰囲気が楽しめます。",
    facts: ["アクセス：動物園前／恵美須町","おすすめ：夜のネオン・通天閣展望"],
    images: [
      "https://source.unsplash.com/1200x800/?tsutenkaku,osaka",
      "https://source.unsplash.com/1200x800/?shinsekai,osaka",
      "https://source.unsplash.com/1200x800/?japan,tower"
    ]
  },

  kuromon: {
    title: "黒門市場（Kuromon Market）",
    desc: "新鮮な海鮮や食べ歩きグルメが充実。観光客にも地元にも愛される市場です。",
    facts: ["アクセス：日本橋駅が便利","おすすめ：海鮮の食べ歩き"],
    images: [
      "https://source.unsplash.com/1200x800/?market,kuromon",
      "https://source.unsplash.com/1200x800/?japanese-market",
      "https://source.unsplash.com/1200x800/?seafood,market"
    ]
  },

  umeda: {
    title: "梅田スカイビル（Umeda Sky Building）",
    desc: "空中庭園展望台からの夜景は圧巻。モダンな建築も見どころ。",
    facts: ["アクセス：梅田駅から徒歩","おすすめ：夜景、写真撮影"],
    images: [
      "https://source.unsplash.com/1200x800/?umeda,skybuilding",
      "https://source.unsplash.com/1200x800/?city,night,view",
      "https://source.unsplash.com/1200x800/?observation,deck"
    ]
  },

  kaiyukan: {
    title: "海遊館（Kaiyukan）",
    desc: "大水槽に泳ぐジンベエザメなど、迫力ある海の生物を観察できます。",
    facts: ["アクセス：大阪港駅からすぐ","おすすめ：子連れに最適"],
    images: [
      "https://source.unsplash.com/1200x800/?aquarium,kaiyukan",
      "https://source.unsplash.com/1200x800/?whale-shark",
      "https://source.unsplash.com/1200x800/?ocean,tank"
    ]
  },

  katsuoji: {
    title: "勝尾寺（Katsuo-ji）",
    desc: "勝運で知られる寺。境内にあるたくさんの『勝ちダルマ』が名物です。",
    facts: ["アクセス：箕面方面からバス","おすすめ：御朱印、勝負事の祈願"],
    images: [
      "https://source.unsplash.com/1200x800/?temple,japan",
      "https://source.unsplash.com/1200x800/?daruma,temple",
      "https://source.unsplash.com/1200x800/?shrine,mountain"
    ]
  }
};

// DOM
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalFacts = document.getElementById('modalFacts');
const slider = document.getElementById('slider');

let slideTimer = null;
let slideIndex = 0;
let currentSlides = [];
let isPaused = false;

// カードをクリックしてモーダルを開く
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('click', ()=>{
    const id = card.dataset.id;
    openModal(id);
  });
});

// モーダルを開く関数
function openModal(id){
  const data = spots[id];
  if(!data) return;

  // タイトル・説明
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  // facts
  modalFacts.innerHTML = '';
  data.facts.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    modalFacts.appendChild(li);
  });

  // スライダー画像をセット
  slider.innerHTML = '';
  currentSlides = data.images.map((src, idx)=>{
    const img = document.createElement('img');
    img.src = src;
    img.alt = data.title + ' 写真 ' + (idx+1);
    if(idx===0) img.classList.add('active');
    slider.appendChild(img);
    return img;
  });
  slideIndex = 0;
  startSlider();

  // 表示
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');

  // キー操作（ESCで閉じる）
  document.addEventListener('keydown', escHandler);
}

// スライダー開始
function startSlider(){
  stopSlider();
  slideTimer = setInterval(()=>{
    if(isPaused) return;
    nextSlide();
  }, 3000);
  // ホバーで一時停止
  slider.addEventListener('mouseenter', ()=> isPaused = true);
  slider.addEventListener('mouseleave', ()=> isPaused = false);
}

// 停止
function stopSlider(){
  if(slideTimer) { clearInterval(slideTimer); slideTimer = null; }
}

// 次のスライド
function nextSlide(){
  if(currentSlides.length===0) return;
  currentSlides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + 1) % currentSlides.length;
  currentSlides[slideIndex].classList.add('active');
}

// モーダル閉じる
function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
  stopSlider();
  slider.innerHTML = '';
  document.removeEventListener('keydown', escHandler);
}

// ESC キーハンドラ
function escHandler(e){
  if(e.key === 'Escape') closeModal();
}

modalClose.addEventListener('click', closeModal);

// クリックでモーダル外を閉じる
modal.addEventListener('click', (e)=>{
  if(e.target === modal) closeModal();
});

// アクセシビリティ：フォーカス制御（簡易）
document.addEventListener('focusin', (e)=>{
  if(modal.classList.contains('show') && !modal.contains(e.target)){
    modalClose.focus();
  }
});