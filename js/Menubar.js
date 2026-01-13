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