document.addEventListener('DOMContentLoaded', () => {
    let circle = document.querySelector('.circle');
    let slider = document.querySelector('.slider');
    let list = document.querySelector('.list');
    let prev = document.getElementById('prev');
    let next = document.getElementById('next');
    let items = document.querySelectorAll('.list .item');
    let count = items.length;
    let active = 0; 
    let width_item = items[active].offsetWidth;
  
    next.onclick = () => {
      active = active >= count - 1 ? count - 1 : active + 1;
      runCarousel();
    };
  
    prev.onclick = () => {
      active = active <= 0 ? 0 : active - 1;
      runCarousel();
    };
  
    function runCarousel() {
      prev.style.display = (active == 0) ? 'none' : 'block';
      next.style.display = (active == count - 1) ? 'none' : 'block';
  
      let old_active = document.querySelector('.item.active');
      if (old_active) old_active.classList.remove('active');
      items[active].classList.add('active');

      let sliderWidth = slider.offsetWidth;
      let itemWidth = width_item;
      let leftTransform = (sliderWidth / 2) - (itemWidth * active) - (itemWidth / 2);
      list.style.transform = `translateX(${leftTransform}px)`;
    }
  
    runCarousel();

    let textCircle = circle.innerText.split('');
    circle.innerText = '';
    textCircle.forEach((value, key) => {
      let newSpan = document.createElement("span");
      newSpan.innerText = value;
      let rotateThisSpan = (360 / textCircle.length) * (key + 1);
      newSpan.style.setProperty('--rotate', rotateThisSpan + 'deg');
      circle.appendChild(newSpan);
    });
  });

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
                  window.location.href = '../map.html'; 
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