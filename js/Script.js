function searchFood() {
            let input = document.getElementById("search").value.toLowerCase();
            let cards = document.getElementsByClassName("card");

            for (let c of cards) {
                let text = c.innerText.toLowerCase();
                c.style.display = text.includes(input) ? "block" : "none";
            }
        }