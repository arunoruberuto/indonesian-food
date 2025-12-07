let circle = document.querySelector('.circle');
let slider = document.querySelector('.slider');
let list = document.querySelector('.list');
let prev = document.getElementById('prev');
let next = document.getElementById('next');
let items = document.querySelectorAll('.list .item');
let count = items.length;
let active = 1;
let leftTransform = 0;
let width_item = items[active].offsetWidth;

document.addEventListener('DOMContentLoaded', () => {
    gsap.fromTo(
        '.slider',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power2.inOut' }
    );

    gsap.from('.content', {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.5,
        ease: 'power2.out'
    });

    gsap.from('.circle', {
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        delay: 0.3,
        ease: 'power2.out'
    });
});

const startButton = document.getElementById('start-button');
startButton.addEventListener('click', () => {
    const circle = document.createElement('div');
    circle.className = 'reveal-circle';
    document.body.appendChild(circle);

    const buttonRect = startButton.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    circle.style.left = `${centerX}px`;
    circle.style.top = `${centerY}px`;

    gsap.to(circle, {
        scale: 50,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => {
            window.location.href = 'map.html';
        }
    });

    gsap.to(startButton, {
        scale: 1.1,
        duration: 0.3,
        yoyo: true,
        repeat: 1
    });
});

next.onclick = () => {
    active = active >= count - 1 ? count - 1 : active + 1;
    runCarousel();
}
prev.onclick = () => {
    active = active <= 0 ? active : active - 1;
    runCarousel();
}
function runCarousel() {
    prev.style.display = (active == 0) ? 'none' : 'block';
    next.style.display = (active == count - 1) ? 'none' : 'block';

    let old_active = document.querySelector('.item.active');
    if (old_active) old_active.classList.remove('active');
    items[active].classList.add('active');

    leftTransform = width_item * (active - 1) * -1;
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