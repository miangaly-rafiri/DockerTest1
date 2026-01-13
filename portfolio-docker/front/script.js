const API_URL = 'http://localhost:3000/api';

// Fonction utilitaire pour afficher les résultats
function displayResult(elementId, data, isError = false) {
    const resultBox = document.getElementById(elementId);
    if (!resultBox) return;
    
    resultBox.className = 'result-box ' + (isError ? 'error' : 'success');
    
    if (typeof data === 'object') {
        resultBox.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } else {
        resultBox.textContent = data;
    }
}

// Fonction pour appeler l'API
async function callAPI(endpoint, elementId) {
    try {
        displayResult(elementId, '⏳ Chargement...');
        
        const response = await fetch(`${API_URL}${endpoint}`);
        
        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        displayResult(elementId, data, false);
        
    } catch (error) {
        console.error('Erreur API:', error);
        displayResult(
            elementId, 
            `❌ Erreur: ${error.message}\n\nAssurez-vous que le backend est démarré sur le port 4000.`, 
            true
        );
    }
}

// Page d'accueil - Bouton "Obtenir l'heure du serveur"
const btnGetTime = document.getElementById('btnGetTime');
if (btnGetTime) {
    btnGetTime.addEventListener('click', () => {
        callAPI('/time', 'apiResult');
    });
}

// Page d'accueil - Bouton "Message aléatoire"
const btnGetMessage = document.getElementById('btnGetMessage');
if (btnGetMessage) {
    btnGetMessage.addEventListener('click', () => {
        callAPI('/message', 'apiResult');
    });
}

// Page "À propos" - Bouton "Infos serveur"
const btnServerInfo = document.getElementById('btnServerInfo');
if (btnServerInfo) {
    btnServerInfo.addEventListener('click', () => {
        callAPI('/info', 'serverInfo');
    });
}

// Animation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Application chargée avec succès !');
    console.log('🐳 Application Dockerisée - Frontend prêt');
    
    // Animation des cartes au scroll
    const cards = document.querySelectorAll('.stat-card, .tech-card, .about-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease-out';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => observer.observe(card));
});