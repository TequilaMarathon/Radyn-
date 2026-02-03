// Definice scén pro Tour Mód
// Klíče 'scene0', 'scene1' atd. slouží jako ID pro funkci loadScene
const tourConfig = {
    "default": {
        "firstScene": "scene0", // Startovní scéna
        "autoLoad": true,
        "compass": false,
        "showControls": true,
        "sceneFadeDuration": 1000 // Plynulý přechod
    },
    "scenes": {
        "scene0": {
            "title": "1. Severozápadní strana",
            "panorama": "SZ.jpg"
        },
        "scene1": {
            "title": "2. Západní strana",
            "panorama": "bok_lavka.jpg"
        },
        "scene2": {
            "title": "3. Jihozápadní strana",
            "panorama": "JZ.jpg"
        },
        "scene3": {
            "title": "4. Jihovýchodní strana",
            "panorama": "zezadu.jpg"
        },
        "scene4": {
            "title": "5. Pohled z pařezu",
            "panorama": "parez.jpg"
        },
        "scene5": {
            "title": "6. Vstup na lávku",
            "panorama": "1.jpg"
        },
        "scene6": {
            "title": "7. Lávka",
            "panorama": "2.jpg"
        },
        "scene7": {
            "title": "8. Vnitřní pohled",
            "panorama": "3.jpg"
        }
    }
};

let viewer;

document.addEventListener('DOMContentLoaded', () => {
    // Inicializace prohlížeče s konfigurací Tour
    viewer = pannellum.viewer('panorama', tourConfig);

    // Smooth scroll pro odkazy (zachováno)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Funkce volaná tlačítky z HTML
function switchScene(index) {
    // Zde používáme loadScene, jak jsi chtěl
    // Sestavíme ID scény (např. 'scene0', 'scene1'...)
    const sceneId = 'scene' + index;
    
    viewer.loadScene(sceneId); 

    // Obarvení tlačítek
    const buttons = document.querySelectorAll('.loc-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (buttons[index]) {
        buttons[index].classList.add('active');
    }
}