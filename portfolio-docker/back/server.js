const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../front')));

const messages = [
    "Docker simplifie le déploiement d'applications ! 🚀",
    "Les conteneurs sont légers et portables ! 📦",
    "Docker Compose orchestre vos services ! 🎼",
    "Build once, run anywhere avec Docker ! 🌍",
    "Les images Docker sont comme des recettes de cuisine ! 👨‍🍳",
    "Docker isole vos applications de manière sécurisée ! 🔒"
];


app.get('/', (req, res) => {
    res.json({
        message: "🐳 API Backend Docker - Serveur opérationnel",
        version: "1.0.0",
        endpoints: [
            "GET /api/time - Obtenir l'heure du serveur",
            "GET /api/message - Message aléatoire sur Docker",
            "GET /api/info - Informations du serveur"
        ]
    });
});

app.get('/api/time', (req, res) => {
    const now = new Date();
    res.json({
        timestamp: now.toISOString(),
        date: now.toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        time: now.toLocaleTimeString('fr-FR'),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
});

app.get('/api/message', (req, res) => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    res.json({
        message: randomMessage,
        category: "Docker Tips",
        timestamp: new Date().toISOString()
    });
});

app.get('/api/info', (req, res) => {
    res.json({
        server: "Node.js Express API",
        version: process.version,
        platform: process.platform,
        architecture: process.arch,
        uptime: `${Math.floor(process.uptime())} secondes`,
        memory: {
            total: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB`,
            used: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`
        },
        environment: process.env.NODE_ENV || 'development',
        containerized: process.env.DOCKER_CONTAINER ? 'Oui 🐳' : 'Non'
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', uptime: process.uptime() });
});

app.use((req, res) => {
    res.status(404).json({
        error: "Route non trouvée",
        path: req.path
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('='.repeat(50));
    console.log('Serveur Backend démarré avec succès !');
    console.log(`Port: ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
});