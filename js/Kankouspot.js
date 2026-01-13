const spots = [
    {
        id: "osakajo",
        title: "大阪城",
        images: [
            "images/osakajo under tree.jpg",
            "images/osakajo night view from away.jpg",
            "images/osakajo river sakura.jpg",
            "images/osakajo castle between sakura.jpg",
            "images/osakajo street shop.jpg"
        ],
        desc: "大阪の象徴として知られる名城。",
        detail: "豊臣秀吉が築いた名城で、展望台からは大阪市内を一望できる大人気スポット。"
    },
    {
        id: "shinsaibashi",
        title: "心斎橋",
        images: [
            "images/shinsaibashi.jpg",
            "images/shinsaibashifewpeople.jpg",
            "images/shinsaibashi electric light.jpg",
        ],
        desc: "ショッピングとグルメの中心地。",
        detail: "心斎橋筋商店街は大阪で最もにぎやかなショッピングストリート。"
    },
    {
        id: "dotonbori",
        title: "道頓堀",
        images: [
            "images/glico.jpg",
            "images/dotonburi1.jpg",
            "images/dotonburi3.jpg",
        ],
        desc: "グリコ看板で有名な観光地。",
        detail: "ネオン街とグリコ看板で知られる大阪ミナミの中心。"
    },
    {
        id: "usj",
        title: "ユニバ",
        images: [
            "images/universal ball.jpg",
            "images/universal mario.jpg",
            "images/universal road view.jpg",
            "images/universe store outside.jpg",
        ],
        desc: "大阪の大人気テーマパーク。",
        detail: "映画の世界を体験できるテーマパーク。最新アトラクションが豊富。"
    },
    {
        id: "umedasky",
        title: "梅田スカイビル",
        images: [
            "images/skybuilding.jpg",
            "images/umedaskybuilding.jpg",
            "images/umeda between building.jpg",
            "images/umedaskybuilding1.jpg"
        ],
        desc: "空中庭園からの絶景。",
        detail: "360度パノラマが楽しめる展望スポット。"
    },
    {
        id: "tsutenkaku",
        title: "通天閣",
        images: [
            "images/tsutenka front.jpg",
            "images/tsutenka double.jpg",
            "images/tsutenka expo.jpg"
        ],
        desc: "新世界の象徴。",
        detail: "レトロな雰囲気とビリケン像で人気の展望塔。"
    },
    {
        id: "kaiyukan",
        title: "海遊館",
        images: [
            "images/walphin.jpg",
            "images/white suimu.jpg",
            "images/red suimu.jpg",
            "images/kaiyukan.jpg",
            "images/kaiyukan1.jpg"

        ],
        desc: "世界最大級の水族館。",
        detail: "ジンベエザメが泳ぐ巨大水槽が有名。"
    },
    {
        id: "katsuoji",
        title: "勝尾寺",
        images: [
            "images/katsuojitemple.jpg",
            "images/tsuoji.jpg",
            "images/katsuoji katsu with tree.jpg",
        ],
        desc: "勝運祈願の寺。",
        detail: "だるまで有名な勝運スポット。"
    },
    {
        id: "sumiyoshi",
        title: "住吉大社",
        images: [
            "images/sumiyoshi.jpg",
            "images/sumiyoshi1.jpg",
            "images/sumiyoshi2.jpg",
        ],
        desc: "太鼓橋が美しい神社。",
        detail: "日本最古級の神社で、太鼓橋が象徴的。"
    },
    {
        id: "shitennoji",
        title: "四天王寺",
        images: [
            "images/shitennoji.jpg",
            "images/shitennoji1.jpg",
            "images/shitennoji2.jpg"
        ],
        desc: "日本最古の寺院の一つ。",
        detail: "聖徳太子が形勢の不利を打開するために、自ら四天王像を彫りもし、この戦いに勝利したら、四天王を安置する寺院を建立しこの世の全ての人々を救済する」と誓願され、勝利の後その誓いを果すために、建立されました"
    },
    {
        id: "americamura",
        title: "アメリカ村",
        images: [
            "images/americamura.jpg",
            "images/americamura1.jpg",
            "images/americamura2.jpg",
            "images/americamura3.jpg"
        ],
        desc: "若者文化の発信地。",
        detail: "ファッションとカルチャーが集まるエリア。"
    },
    {
        id: "kuromon",
        title: "黒門市場",
        images: [
            "images/kuromon.jpg",
            "images/kuromon1.jpg",
            "images/kuromon2.jpg",
            "images/kuromon3.jpg",
            "images/kuromon4.jpg"
        ],
        desc: "大阪の台所。",
        detail: "新鮮な魚介と食べ歩きで人気の市場。"
    },
    {
        id: "hozenji",
        title: "法善寺",
        images: [
            "images/hozenji.jpg",
            "images/hozenjitemple.jpg",
            "images/hosenji.jpg",
            "images/hosenji1.jpg",
            "images/hosenji2.jpg"
        ],
        desc: "水掛不動で有名。",
        detail: "苔むした不動明王に水をかけて祈願する寺。"
    },
    {
        id: "dougu",
        title: "道具屋筋",
        images: [
            "images/douguyasuji.jpg",
            "images/douguyasuji1.jpg",
            "images/douguyasuji2.jpg",
            "images/douguyasuji3.jpg"

        ],
        desc: "料理道具の専門商店街。",
        detail: "食品サンプルや調理器具で有名な商店街。"
    }
];

// --- 生成首页卡片 ---
const container = document.getElementById("spotList");
spots.forEach(s => {
    container.innerHTML += `
        <div class="card" onclick="openModal('${s.id}')">
            <img src="${s.images[0]}">
            <div class="card-title">${s.title}</div>
            <div class="card-desc">${s.desc}</div>
        </div>
    `;
});

// --- 模态框 + 自动轮播 ---
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

let currentIndex = 0;
let currentSpotImages = [];
let interval;

function openModal(id) {
    const spot = spots.find(s => s.id === id);

    modalTitle.textContent = spot.title;
    modalText.textContent = spot.detail;
    currentSpotImages = spot.images;
    currentIndex = 0;

    renderSlider();
    startAutoSlide();

    modal.style.display = "block";
}

// --- 显示当前图片 ---
function renderSlider() {
    document.getElementById("modalImgArea").innerHTML = `
        <div class="slider">
            <img class="slide active" src="${currentSpotImages[currentIndex]}" />
            <div class="arrow left" onclick="prevSlide()">&#10094;</div>
            <div class="arrow right" onclick="nextSlide()">&#10095;</div>
        </div>
    `;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % currentSpotImages.length;
    renderSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + currentSpotImages.length) % currentSpotImages.length;
    renderSlider();
}

// 自动轮播
function startAutoSlide() {
    clearInterval(interval);
    interval = setInterval(() => {
        nextSlide();
    }, 3500); // 3.5秒自动切换
}

closeModal.onclick = () => {
    modal.style.display = "none";
    clearInterval(interval);
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        clearInterval(interval);
    }
};


// // 景点数据
// const spots = {
//     osakacastle: {
//         title: "大阪城",
//         images: ["images/osakajo night view.jpg", "images/osakajo river sakura.jpg"],
//         text: "大阪の象徴である歴史的なお城。桜の季節が特に人気。"
//     },
//     dotonbori: {
//         title: "道頓堀",
//         images: ["images/glico.jpg", "img/dotonbori_2.jpg"],
//         text: "グリコの看板で有名な大阪の繁華街。食べ歩きスポットとしても人気。"
//     },
//     usj: {
//         title: "ユニバーサル・スタジオ・ジャパン",
//         images: ["img/usj_1.jpg", "img/usj_2.jpg", "img/usj_3.jpg"],
//         text: "世界的テーマパーク。マリオエリアやハリーポッターが大人気。"
//     },
//     shinsaibashi: {
//         title: "心斎橋",
//         images: ["img/shinsaibashi_1.jpg", "img/shinsaibashi_2.jpg"],
//         text: "大阪最大のショッピングエリア。若者に人気。"
//     },
//     tsutenkaku: {
//         title: "通天閣",
//         images: ["img/tsutenkaku_1.jpg", "img/tsutenkaku_2.jpg"],
//         text: "大阪のシンボル。新世界エリアも有名。"
//     },
//     kaiyukan: {
//         title: "海遊館",
//         images: ["img/kaiyukan_1.jpg", "img/kaiyukan_2.jpg"],
//         text: "世界最大級の水族館。ジンベエザメが名物。"
//     }
// };

// // 模态框元素
// const modal = document.getElementById("modal");
// const modalTitle = document.getElementById("modalTitle");
// const modalText = document.getElementById("modalText");
// const sliderImage = document.getElementById("sliderImage");
// const closeBtn = document.getElementById("closeBtn");

// let currentImages = [];
// let index = 0;

// // 点击景点卡片
// document.querySelectorAll(".spot-card").forEach(card => {
//     card.addEventListener("click", () => {
//         const key = card.dataset.spot;
//         const data = spots[key];

//         modalTitle.textContent = data.title;
//         modalText.textContent = data.text;
//         currentImages = data.images;
//         index = 0;

//         sliderImage.src = currentImages[index];

//         modal.style.display = "flex";

//         startSlider();
//     });
// });

// // 点击关闭
// closeBtn.onclick = () => {
//     modal.style.display = "none";
//     stopSlider();
// };

// // 自動轮播
// let timer = null;

// function startSlider() {
//     timer = setInterval(() => {
//         index = (index + 1) % currentImages.length;
//         sliderImage.src = currentImages[index];
//     }, 2000);
// }

// function stopSlider() {
//     clearInterval(timer);
// }