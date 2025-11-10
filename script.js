document.addEventListener("DOMContentLoaded", function () {

    const logButtons = document.querySelectorAll('.log button');

    const addHoverEffect = (elements) => {
        elements.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'scale(1.1)';
                item.style.transition = 'transform 0.2s ease';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'scale(1)';
            });
        });
    };

    addHoverEffect(document.querySelectorAll('.text1 h4'));

    
    const text2H1s = document.querySelectorAll('.text2 h1');
    const texts = [
        "Win more deals.",
        "Pitch."
    ];

    function typeWriter(element, text, index, onComplete) {
    
        const textContent = text.substring(0, index);
        element.innerHTML = `${textContent}<span class="typing-cursor"></span>`;

        if (index < text.length) {
            setTimeout(() => typeWriter(element, text, index + 1, onComplete), 100);
        } else if (onComplete) {
            
            element.innerHTML = textContent;
            onComplete();
        } else {
            
            element.innerHTML = `${textContent}<span class="typing-cursor"></span>`;
        }
    }

    function startTypewriter() {
        text2H1s.forEach(h1 => h1.innerHTML = ''); 
        typeWriter(text2H1s[0], texts[0], 0, () => {
            typeWriter(text2H1s[1], texts[1], 0);
        });
    }

    startTypewriter();

    
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    
    const jumpImages = document.querySelectorAll('.img3, .img4, .img5, .img6');

    jumpImages.forEach(img => {
        img.style.animation = 'jump 3s ease-in-out infinite';
    });
});