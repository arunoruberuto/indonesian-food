let map;

document.addEventListener('DOMContentLoaded', async () => {
    initializeMap();

    gsap.fromTo(
        '#map',
        { opacity: 0, scale: 0.8 },
        { 
            opacity: 1, 
            scale: 1, 
            duration: 1, 
            ease: 'power2.inOut',
            onComplete: loadMapData 
        }
    );
});

    const backButton = document.querySelector('.mute-btn');
    backButton.addEventListener('click', () => {
        const circle = document.createElement('div');
        circle.className = 'reveal-circle';
        document.body.appendChild(circle);

        const buttonRect = backButton.getBoundingClientRect();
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
                    window.location.href = 'index.html'; 
                    circle.remove(); 
                }
            }
        );

        gsap.to(backButton, {
            scale: 1.1,
            duration: 0.3,
            yoyo: true,
            repeat: 1
        });
    });

function initializeMap() {
    map = L.map('map', {
        minZoom: 5,
        maxZoom: 10,
        maxBounds: L.latLngBounds(L.latLng(-11, 94), L.latLng(12, 141)),
        zoomControl: false
    }).setView([-2.5489, 118.0149], 5);

    L.control.zoom({
        position: 'topright'
    }).addTo(map);

    L.tileLayer('https://{s}.tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=3GYgal5YlIPxAy4PKBbY56fLn53aCMZLSNQSqalswbumlHaBDFONvdA3Q9040jvF', {
        attribution: '<a href="https://www.jawg.io" target="_blank">© Jawg</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 22
    }).addTo(map);

    map.on('drag', () => map.panInsideBounds(map.options.maxBounds));
    map.on('zoomend', () => map.getZoom() < 5 && map.setZoom(5));
}

async function loadMapData() {
    let citiesData = [];
    try {
        const response = await fetch('cities.json');
        if (!response.ok) throw new Error('Network response was not ok');
        citiesData = await response.json();
        addCityMarkers(citiesData);
    } catch (error) {
        console.error('Error loading data:', error);
        document.body.innerHTML = '<p>Error loading data. Please check your cities.json file or refresh the page.</p>';
    }
}

function createPopupContent(city) {
    return `
        <div class="city-popup animate__animated animate__fadeInUp">
            <h3>${city.name}</h3>
            <p>${city.description}</p>
            <img src="${city.image}" alt="${city.name}">
            <button onclick="window.location.href='${city.url}'">
                See More
            </button>
        </div>
    `;
}

function addCityMarkers(citiesData) {
    citiesData.forEach((city) => {
        const marker = L.marker(city.coordinates, {
            icon: L.divIcon({
                className: 'custom-marker',
                iconSize: [30, 42],
                iconAnchor: [15, 42]
            })
        }).addTo(map);

        marker.bindPopup(createPopupContent(city));
    });
}