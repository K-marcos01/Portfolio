/*  MODULE : GESTION DES MODALES (ÉTUDES DE CAS)  */
export function initModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');
    const triggerBtns = document.querySelectorAll('.btn-case-study');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body-content');
    let lastFocused = null;

    // Contenus des études de cas : uniquement ce qui est réellement présent dans le code
    const caseStudies = {
        pep: {
            title: "Étude de cas : Portail d'interventions (PEP)",
            content: `
                <h3>Contexte</h3>
                <p>Les petites entreprises de service ont besoin de planifier leurs interventions et de produire des devis, et leurs clients veulent suivre l'avancement et échanger avec les intervenants. PEP réunit ces besoins dans une seule plateforme. Le projet est au stade de prototype.</p>
                <h3>Architecture et choix techniques</h3>
                <ul>
                    <li><strong>API :</strong> NestJS et TypeScript, avec Prisma comme ORM sur PostgreSQL et des migrations versionnées.</li>
                    <li><strong>Sécurité :</strong> authentification JWT, mots de passe hachés avec bcrypt, rôles (prestataire, client, administrateur) contrôlés côté serveur, validation des données entrantes.</li>
                    <li><strong>Workflow des devis :</strong> statuts encadrés (brouillon, envoyé, accepté, en cours, terminé) avec historique des changements, et un taux de TVA par ligne de devis.</li>
                    <li><strong>Interface :</strong> React et TypeScript (Vite), avec routes protégées selon le rôle.</li>
                    <li><strong>Outillage :</strong> Docker Compose pour l'environnement local, CI GitHub Actions, documentation du besoin et des user stories.</li>
                </ul>
                <h3>Prévu</h3>
                <p>Génération des devis en PDF, notifications par e-mail et tests automatisés du workflow de statuts.</p>
            `
        },
        pointeresto: {
            title: "Étude de cas : PointeResto",
            content: `
                <h3>Contexte</h3>
                <p>Un annuaire des restaurants de Pointe-Noire où l'on consulte les menus, note les plats, met des restaurants en favoris et laisse des commentaires. Les restaurateurs disposent d'un espace pour gérer leur fiche. Le projet est en cours de développement et déjà déployé en ligne.</p>
                <p><a href="https://k-marcos01.github.io/PointeResto/" target="_blank" rel="noopener">Ouvrir la démo en ligne</a>. Les comptes de démonstration sont indiqués dans le README du dépôt.</p>
                <h3>Architecture et choix techniques</h3>
                <ul>
                    <li><strong>Back-end :</strong> PHP 8.3 sans framework, API REST à point d'entrée unique, avec une architecture MVC écrite pour le projet.</li>
                    <li><strong>Données :</strong> PostgreSQL 16 (requêtes préparées PDO, transactions) et cache Redis avec repli sur fichiers si Redis est absent, invalidé à chaque écriture.</li>
                    <li><strong>Accès :</strong> jetons signés (HS256) et rôles distincts (client, restaurateur). En production, l'API refuse de signer des jetons sans secret configuré, et le tableau de bord vérifie que l'établissement appartient bien au restaurateur avant toute modification.</li>
                    <li><strong>Médias :</strong> envoi d'images avec vérification du type de fichier.</li>
                    <li><strong>Qualité :</strong> suite de tests automatisés, plan de tests rédigé, pipeline CI/CD GitHub Actions (contrôle de la syntaxe PHP, vérifications de sécurité, tests sur PostgreSQL et Redis, construction de l'image Docker).</li>
                    <li><strong>Déploiement :</strong> front-end sur GitHub Pages, API en conteneur Docker sur Render, base PostgreSQL sur Neon.</li>
                </ul>
            `
        },
        etool: {
            title: "Étude de cas : E-Tool",
            content: `
                <h3>Contexte</h3>
                <p>Une marketplace artisanale avec des boutiques, des produits, un panier et des commandes. La version actuelle est en cours d'amélioration.</p>
                <h3>Points techniques</h3>
                <ul>
                    <li><strong>Commandes :</strong> créées dans une transaction ACID. Les produits sont verrouillés (SELECT ... FOR UPDATE) dans un ordre déterministe, trié par identifiant, pour limiter les interblocages. Les prix et les stocks sont recalculés côté serveur.</li>
                    <li><strong>Sécurité :</strong> requêtes préparées PDO natives, protection CSRF, échappement des sorties contre le XSS, cookies de session durcis (HttpOnly, SameSite), mots de passe hachés et dossiers sensibles bloqués au niveau du serveur.</li>
                    <li><strong>Qualité :</strong> tests automatisés sur PostgreSQL 16 et pipeline GitHub Actions : contrôle de la syntaxe PHP, schéma SQL exécuté deux fois pour vérifier qu'il est rejouable, tests, puis vérifications HTTP de base.</li>
                    <li><strong>Conteneurisation :</strong> Docker et Docker Compose avec un point de contrôle de santé, base PostgreSQL locale ou hébergée sur Neon.</li>
                </ul>
                <h3>Limites connues</h3>
                <p>Le paiement n'est pas relié à un vrai prestataire (les modes de paiement sont indicatifs) et les messages de contact sont conservés en session plutôt qu'en base.</p>
            `
        },
        mediconnect: {
            title: "Étude de cas : Mediconnect",
            content: `
                <h3>Contexte et mon rôle</h3>
                <p>Plateforme de téléconsultation réalisée en équipe. J'ai coordonné le groupe et développé la partie back-end d'inscription et de connexion des utilisateurs.</p>
                <h3>Stack</h3>
                <p>PHP, JavaScript et MySQL. Le projet est au stade de prototype.</p>
                <h3>Ce que je ferais ensuite</h3>
                <ul>
                    <li>Valider toutes les données côté serveur et renforcer la gestion des sessions.</li>
                    <li>Contrôler les droits d'accès par rôle, notamment pour les comptes de médecins.</li>
                    <li>Implémenter l'accès au dossier par QR code, prévu mais pas encore réalisé.</li>
                </ul>
            `
        },
        medscope: {
            title: "Étude de cas : MedScope (projet de soutenance)",
            content: `
                <h3>Contexte</h3>
                <p>Une plateforme d'entraînement et d'examens blancs destinée aux étudiants en santé. Le projet est en phase de conception et son code source est confidentiel : je ne présente ici que la démarche.</p>
                <h3>Livrables actuels</h3>
                <ul>
                    <li>Cahier des charges et analyse des besoins.</li>
                    <li>Règles métier et modélisation des données (MySQL et MongoDB), avec schéma SQL.</li>
                    <li>Diagrammes UML, dont les cas d'usage.</li>
                    <li>Organisation du travail en Kanban avec GitFlow.</li>
                </ul>
                <h3>Prévu</h3>
                <p>Développement en PHP avec Symfony et conteneurisation avec Docker.</p>
            `
        }
    };

    function openModal(projectKey) {
        const data = caseStudies[projectKey];
        if (!data) return;
        modalTitle.textContent = data.title;
        modalBody.innerHTML = data.content;
        lastFocused = document.activeElement;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }

    triggerBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(btn.getAttribute('data-project'));
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}
