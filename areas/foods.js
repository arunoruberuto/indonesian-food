let items = document.querySelectorAll('.allowActive');
let containerFuild = document.querySelector('.container-fuild');

containerFuild.addEventListener('scroll', ()=>{
    items.forEach(item => {
        if(item.offsetTop - containerFuild.scrollTop < window.innerHeight*(3/4)){
            item.classList.add('active');
        }else{
            item.classList.remove('active');
        }
    })
})


  document.addEventListener('DOMContentLoaded', () => {

    function animateText(element) {
        const text = element.innerText;
        element.innerHTML = ''; 
  

        const letters = text.split('');
        const shuffledIndices = Array.from({ length: letters.length }, (_, i) => i);
 
        for (let i = shuffledIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
        }

        letters.forEach((letter, index) => {
            const span = document.createElement('span');
            span.innerText = letter;
            const delay = shuffledIndices[index] * 0.15;
            span.style.animationDelay = `${delay}s`;
            element.appendChild(span);
        });
    }
  
    const mainText = document.querySelector('.text-main');
    const subtitle = document.querySelector('.subtitle');
    animateText(mainText);
    animateText(subtitle);
  });
  
  document.addEventListener('DOMContentLoaded', () => {
    function handleBackClick(button) {
        const circle = document.createElement('div');
        circle.className = 'reveal-circle';
        document.body.appendChild(circle);
  
        const buttonRect = button.getBoundingClientRect();
        const centerX = buttonRect.left + buttonRect.width / 2;
        const centerY = buttonRect.top + buttonRect.height / 2;
        circle.style.left = `${centerX}px`;
        circle.style.top = `${centerY}px`;
  
        gsap.fromTo(
            circle,
            { scale: 50, opacity: 1 },
            { 
                scale: 0, 
                opacity: 0, 
                duration: 1,
                ease: 'power2.in',
                onComplete: () => {
                    window.location.href = '../../map.html'; 
                    circle.remove();
                }
            }
        );
  
        gsap.to(button, {
            scale: 1.1,
            duration: 0.3,
            yoyo: true,
            repeat: 1
        });
    }

    const backButton = document.querySelector('.mute-btn');
    backButton.addEventListener('click', () => handleBackClick(backButton));
  });