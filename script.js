document.addEventListener('DOMContentLoaded', () => {
    const garden = document.getElementById('garden-floor');
    const bed = document.getElementById('flower-bed');
    const message = document.getElementById('message-box');

    function plantSunflower(x) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        
        // Random stem height para hindi pantay-pantay
        const randomHeight = Math.floor(Math.random() * 200) + 150; 
        // Random scale para may maliit at malaki
        const randomScale = (Math.random() * 0.5) + 0.7;

        flower.style.left = (x - 60) + 'px';
        flower.style.transform = `scale(${randomScale})`;

        flower.innerHTML = `
            <div class="head">
                <div class="petals"></div>
                <div class="flower-center"></div>
            </div>
            <div class="stem" style="height: ${randomHeight}px">
                <div class="leaf left"></div>
                <div class="leaf right"></div>
            </div>
        `;

        // Generate the 12 thick petals
        const petalsDiv = flower.querySelector('.petals');
        for (let i = 0; i < 12; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.style.transform = `rotate(${i * 30}deg)`;
            petalsDiv.appendChild(petal);
        }

        bed.appendChild(flower);
    }

    // Click anywhere to plant
    garden.addEventListener('mousedown', (e) => {
        plantSunflower(e.pageX);
        
        // Reveal message
        if (message.classList.contains('hidden')) {
            message.classList.remove('hidden');
        }
    });

    // Initial Flowers (Para hindi empty sa start)
    setTimeout(() => plantSunflower(window.innerWidth * 0.2), 300);
    setTimeout(() => plantSunflower(window.innerWidth * 0.8), 600);
});