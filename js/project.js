// 打字机动画
const text = `大阪は日本の関西地方にあるにぎやかな大都市、日本の本州に位置する大規模な港湾都市、まだは東京に次ぐ日本第2の経済都市です。
近代的な建築物、ナイトライフ、そしてボリュームたっぷりの屋台料理とも知られています。住吉大社は、日本最古の神社の一つです。
たこ焼きやお好み焼きなど「食い倒れの町」として有名で、大阪城や道頓堀、USJなど観光スポットもたくさんあります。
人々は明るくて、ユーモアがあり、初めて訪れる人にもとても親切です。`;

let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.getElementById("typing-text").textContent += text.charAt(i);
        i++;
        setTimeout(typingEffect, 80);
    }
}

window.addEventListener("load", typingEffect);


// 樱花动画
const sakuraContainer = document.querySelector('.sakura');

for (let i = 0; i < 15; i++) {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    petal.style.width = Math.random() * 12 + 8 + 'px';
    petal.style.height = petal.style.width;
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = Math.random() * 4 + 6 + 's';
    petal.style.animationDelay = Math.random() * 5 + 's';
    sakuraContainer.appendChild(petal);
}