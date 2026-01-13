const reviews = [
  { stars: 5, text: "初めて日本に来た私のため、役に立ちました。", name: "20代・女性" },
  { stars: 4, text: "写真と紹介など、もっとあったらもっといい感じと思います。", name: "30代・女性" },
  { stars: 5, text: "家族みんな大満足です。", name: "40代・主婦" }
];

const reviewForm = document.getElementById("reviewForm");
const voiceBox = document.getElementById("voiceForEach");

function renderReview() {
    voiceBox.innerHTML = ""; // clear

    reviews.forEach((review, index) => {
        const card = createCuteCard(review, index);
        voiceBox.appendChild(card);
    });
}

function createCuteCard(review, index) {
    // Create card container
    const card = document.createElement("div");
    card.className = "comment-card";

    // Stars
    const starDiv = document.createElement("div");
    starDiv.className = "comment-stars";
    starDiv.textContent = "★".repeat(review.stars) + "☆".repeat(5 - review.stars);

    // Text
    const textDiv = document.createElement("div");
    textDiv.className = "comment-text";
    textDiv.textContent = review.text;

    // Name
    const nameDiv = document.createElement("div");
    nameDiv.className = "comment-name";
    nameDiv.textContent = `(${review.name})`;

    // Delete button
    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "×";

    del.addEventListener("click", () => {
        reviews.splice(index, 1);
        renderReview();
    });

    // Attach
    card.append(del, starDiv, textDiv, nameDiv);

    return card;
}

function insertData(event) {
    event.preventDefault();

    const name = document.getElementById("userName").value;
    const stars = parseInt(document.getElementById("starRating").value);
    const text = document.getElementById("userComment").value;

    reviews.unshift({ stars, text, name });

    reviewForm.reset();
    renderReview();
}

reviewForm.addEventListener("submit", insertData);

// First display
renderReview();
