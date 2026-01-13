const spotInfo = {
  osaka: {
    title: "大阪城（Osaka Castle）",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/2/23/Osaka_Castle_02bs3200.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Osaka_Castle_Park_2023.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/b/b6/Osaka_Castle_illuminated.jpg"
    ],
    text: "大阪城は日本三大名城の一つで、豊臣秀吉によって築かれました。16世紀に築城されたあと、幾度かの修復を経て、主要な歴史的建造物となっています。堀と梅、桃、桜の木々が美しい公園に囲まれています。春には桜が満開となり、多くの観光客でにぎわいます。天守閣からは大阪市街を一望でき、夜にはライトアップされた姿が幻想的です。歴史と自然が融合する大阪の象徴的存在です。"
  },

  "shinsaibashi_dotonbori": {
    title: "心斎橋（Shinsaibashi）/ 道頓堀（Dōtonbori）",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/6/6f/Dotonbori_Osaka_Japan.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/89/Dotonbori_Glico_Sign.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Dotonbori_night_Osaka.jpg"
    ],
    text: "心斎橋は大阪のショッピングストリートとして有名で、若者から観光客まで幅広く人気があります。道頓堀にはグリコの看板やかに道楽の巨大なカニがあり、食べ歩きの聖地として有名です。大阪ミナミの活気を象徴するエリアです。"
  },

  usj: {
    title: "ユニバーサル・スタジオ・ジャパン（USJ）",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/1/12/Universal_Studios_Japan_Entrance.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/a/a5/USJ_Harry_Potter_area.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/e/ea/Super_Nintendo_World_USJ_Entrance.jpg"
    ],
    text: "USJは大阪を代表するテーマパークで、ハリウッド映画の世界を体験できます。「ハリー・ポッター」や「スーパーマリオ」などのエリアが人気で、アトラクションは迫力満点！家族や友達、カップルにも大人気の観光スポットです。"
  },

  shinsaibashi: {
    title: "心斎橋（Shinsaibashi）",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Shinsaibashi_Suji_Osaka_Japan.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/81/Shinsaibashi_suji_at_night.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/2/22/Shinsaibashi_signs.jpg"
    ],
    text: "心斎橋は大阪のショッピングストリートとして有名で、ファッションブランドやカフェが並ぶ活気に満ちたエリアです。"
  },

  yasaka: {
    title: "八坂神社（Yasaka Shrine）",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/3/32/Yasaka_Shrine_main_gate.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/8c/Yasaka_Shrine_Kyoto_Lanterns.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/4/4d/Yasaka_Shrine_Night.jpg"
    ],
    text: "八坂神社は厄除けと良縁祈願で知られ、美しい朱色の本殿が特徴です。お祭りや初詣の時期には参拝客で賑わいます。"
  }
};

let slideIndex = 0;
let slideTimer;

function openModal(spot) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-body");

  const s = spotInfo[spot];
  if (!s) return;

  const slides = s.images
    .map((url, i) => `< img src="${url}" class="${i === 0 ? "active" : ""}">`)
    .join("");

  content.innerHTML = `
    <h2>${s.title}</h2>
    <div class="slideshow">${slides}</div>
    <p>${s.text}</p >
  `;

  modal.style.display = "block";

  const imgs = document.querySelectorAll(".slideshow img");
  slideIndex = 0;

  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    imgs[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % imgs.length;
    imgs[slideIndex].classList.add("active");
  }, 2500);
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  clearInterval(slideTimer);
  document.getElementById("modal-body").innerHTML = "";
}

window.onclick = function (event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) closeModal();
};