const translations = {
    "es": {
        "home": "Inicio",
        "projects": "Proyectos",
        "about": "Sobre mí",
        "contact": "Contacto",
        "role": "Estudiante de Ingeniería en Sistemas",
        "intro": "Transformando ideas en soluciones tecnológicas mediante el desarrollo de software y el aprendizaje continuo.",
        "explore": "Explorar proyectos",
        "identity": "Desarrollo de software & tecnología",
        "featured": "Proyectos destacados",
        "privateRepos": "Repositorios privados",
        "system": "Sistema integrado",
        "work": "MI TRABAJO",
        "projectIntro": "Dos componentes del sistema SPARE y un proyecto de desarrollo de videojuegos en Unity.",
        "profile": "MI PERFIL",
        "bio": "Soy estudiante de Ingeniería en Sistemas, interesado en el desarrollo de aplicaciones web, la integración frontend y backend y el desarrollo de videojuegos. Busco fortalecer mis conocimientos mediante proyectos académicos y prácticos.",
        "education": "Formación académica",
        "degree": "Ingeniería en Sistemas · En curso",
        "tech": "Tecnologías",
        "connect": "Conectemos",
        "contactText": "Conoce mi perfil y mi actividad de desarrollo en GitHub.",
        "projectDetail": "DETALLES DEL PROYECTO",
        "private": "Privado",
        "repository": "Repositorio",
        "details": "Ver detalles",
        "access": "Repositorio privado: se requiere acceso autorizado en GitHub.",
        "objective": "Objetivo",
        "features": "Características principales",
        "category": "PROYECTO",
        "illustration": "Ilustración conceptual",
        "talk": "Hablemos",
        "back": "← Volver a proyectos",
        "description": "Descripción",
        "problem": "El problema",
        "solution": "La solución",
        "learned": "Lo que aprendí",
        "participation": "Mi participación",
        "public": "Público",
        "publicAccess": "Repositorio público: código disponible en GitHub.",
        "publicRepos": "Repositorio público"
    },
    "en": {
        "home": "Home",
        "projects": "Projects",
        "about": "About",
        "contact": "Contact",
        "role": "Systems Engineering Student",
        "intro": "Turning ideas into technological solutions through software development and continuous learning.",
        "explore": "Explore projects",
        "identity": "Software development & technology",
        "featured": "Featured projects",
        "privateRepos": "Private repositories",
        "system": "Integrated system",
        "work": "MY WORK",
        "projectIntro": "Two components of the SPARE system and a game development project in Unity.",
        "profile": "MY PROFILE",
        "bio": "I am a Systems Engineering student interested in web development, frontend and backend integration, and game development. I aim to strengthen my skills through academic and practical projects.",
        "education": "Education",
        "degree": "Systems Engineering · In progress",
        "tech": "Technologies",
        "connect": "Let's connect",
        "contactText": "Explore my profile and development activity on GitHub.",
        "projectDetail": "PROJECT DETAILS",
        "private": "Private",
        "repository": "Repository",
        "details": "View details",
        "access": "Private repository: authorized GitHub access is required.",
        "objective": "Objective",
        "features": "Key features",
        "category": "PROJECT",
        "illustration": "Conceptual illustration",
        "talk": "Let's talk",
        "back": "← Back to projects",
        "description": "Description",
        "problem": "The problem",
        "solution": "The solution",
        "learned": "What I learned",
        "participation": "My contribution",
        "public": "Public",
        "publicAccess": "Public repository: source available on GitHub.",
        "publicRepos": "Public repository"
    }
};

const projects = [
    {
        "id": "frontend",
        "name": "SPARE — Frontend",
        "url": "https://github.com/uees-ucom351-po2-2026/spare-frontend",
        "image": "",
        "tech": [
            "Angular",
            "TypeScript",
            "HTML",
            "CSS"
        ],
        "es": {
            "description": "Interfaz web del sistema SPARE, orientada a la interacción de usuarios con el módulo de gestión.",
            "objective": "Proporcionar una interfaz web organizada para acceder a las funcionalidades del sistema SPARE.",
            "features": [
                "Estructura de navegación y layout responsive.",
                "Inicio de sesión y recuperación de contraseña.",
                "Interfaces de gestión de usuarios y formularios con validaciones.",
                "Servicios compartidos y preparación para la integración con la API."
            ],
            "problem": "El módulo de gestión requería una interfaz común para organizar el acceso de los usuarios y las operaciones administrativas, evitando flujos dispersos y facilitando la navegación según el perfil de cada usuario.",
            "solution": "El equipo desarrolló una aplicación Angular con componentes reutilizables, formularios reactivos y servicios compartidos. Durante la fase inicial se trabajó con un prototipo frontend y datos simulados; posteriormente se avanzó en la integración con el backend.",
            "participation": "Desarrollo del módulo de Gestión. Trabajé en el layout protegido, menú de usuario, inicio de sesión, recuperación de contraseña mediante AuthService y formulario de usuarios. También contribuí a las integraciones, documentación y pruebas de los componentes asignados.",
            "learned": "Aprendí a estructurar componentes Angular, utilizar formularios reactivos y servicios de autenticación, documentar integraciones pendientes y colaborar mediante ramas y commits de Git."
        },
        "en": {
            "description": "SPARE web interface, focused on user interaction with the management module.",
            "objective": "Provide an organized web interface for accessing SPARE system functionality.",
            "features": [
                "Responsive layout and navigation.",
                "Login and password recovery.",
                "User management interfaces and form validation.",
                "Shared services and preparation for API integration."
            ],
            "problem": "The management module needed a consistent interface to organize user access and administrative operations, making navigation easier for different user profiles.",
            "solution": "The team developed an Angular application with reusable components, reactive forms and shared services. The initial development phase focused on a frontend prototype and mock data; backend integration followed in a later phase.",
            "participation": "Development of the Management module. I worked on the protected layout, user menu, login, password recovery using AuthService and the user form. I also contributed to integration, documentation and testing of the assigned components.",
            "learned": "I learned to structure Angular components, use reactive forms and authentication services, document pending integrations and collaborate through Git branches and commits."
        },
        "slug": "spare-frontend",
        "visibility": "private"
    },
    {
        "id": "backend",
        "name": "SPARE API Gestión",
        "url": "https://github.com/uees-ucom351-po2-2026/spare-api-gestion",
        "image": "",
        "tech": [
            "NestJS",
            "TypeScript",
            "PostgreSQL",
            "TypeORM"
        ],
        "es": {
            "description": "API REST del módulo de gestión de SPARE, responsable de la lógica de negocio y la persistencia de datos.",
            "objective": "Proporcionar servicios para las operaciones del módulo de gestión y su integración con el frontend.",
            "features": [
                "Autenticación, roles y validación de operaciones.",
                "Gestión de períodos, mallas, requisitos y docentes.",
                "Importaciones masivas CSV con validación y bitácora.",
                "Recuperación de contraseña y servicios para el panel.",
                "Persistencia relacional y pruebas automatizadas."
            ],
            "problem": "El módulo de gestión necesitaba aplicar reglas de negocio y seguridad de forma consistente, validar las operaciones académicas y controlar los datos recibidos desde el frontend.",
            "solution": "El equipo desarrolló una API REST con NestJS, TypeORM y PostgreSQL. La lógica de negocio se incorporó en reglas, servicios y validaciones, con pruebas automatizadas para verificar los comportamientos esperados.",
            "participation": "Integrante responsable de reglas de seguridad del Módulo de Gestión, en la rama grupo-1-max. Implementé G1-B10 (reglas de seguridad), G1-B11 (reglas académicas), G1-B12 (importaciones CSV y bitácora) y G1-B13 (recuperación segura de contraseña y panel). Incorporé validaciones en servicios y pruebas automatizadas; B10 y B11 incluyeron 10 y 27 pruebas unitarias, respectivamente.",
            "learned": "Aprendí a implementar reglas de negocio en NestJS, validar relaciones y requisitos académicos, trabajar con TypeORM y PostgreSQL, y verificar servicios mediante pruebas unitarias y de integración."
        },
        "en": {
            "description": "REST API for the SPARE management module, responsible for business logic and data persistence.",
            "objective": "Provide services for management operations and frontend integration.",
            "features": [
                "Authentication, roles and operation validation.",
                "Management of academic periods, curricula, prerequisites and teachers.",
                "Bulk CSV imports with validation and audit logs.",
                "Password recovery and dashboard services.",
                "Relational persistence and automated testing."
            ],
            "problem": "The management module needed consistent business and security rules, validation of academic operations and control of data received from the frontend.",
            "solution": "The team developed a REST API with NestJS, TypeORM and PostgreSQL. Business logic was implemented through rules, services and validation, with automated tests to verify expected behavior.",
            "participation": "Team member responsible for security rules in the Management module, working on the grupo-1-max branch. I implemented G1-B10 (security rules), G1-B11 (academic rules), G1-B12 (CSV imports and audit logs) and G1-B13 (secure password recovery and dashboard). I added service validation and automated tests; B10 and B11 included 10 and 27 unit tests respectively.",
            "learned": "I learned to implement business rules in NestJS, validate academic relationships and prerequisites, work with TypeORM and PostgreSQL, and verify services through unit and integration tests."
        },
        "slug": "spare-api-gestion",
        "visibility": "private"
    },
    {
        "id": "unity",
        "name": "Juego - Unity",
        "slug": "juego-unity",
        "visibility": "public",
        "url": "https://github.com/maxrivasl/Proyecto-Unity/tree/main",
        "image": "assets/unity-juego.jpg",
        "tech": [
            "Unity 6.2",
            "C#",
            "Rigidbody2D",
            "Unity UI",
            "URP 2D"
        ],
        "es": {
            "description": "Endless Runner 2D de plataformas flotantes con estética pixel art. El personaje avanza automáticamente, salta, dispara y recoge monedas para aumentar su puntuación.",
            "objective": "Desarrollar un videojuego interactivo de desplazamiento continuo.",
            "problem": "Coordinar el movimiento, las colisiones, la generación continua de elementos y la puntuación en un escenario dinámico.",
            "solution": "Implementé scripts en C# para separar las responsabilidades del jugador, los proyectiles, la cámara, la generación de elementos y el marcador.",
            "features": [
                "Avance automático y salto con Espacio.",
                "Disparo de proyectiles con E.",
                "Plataformas flotantes, enemigos y monedas generados aleatoriamente.",
                "Puntuación incrementada al recoger monedas.",
                "Animación por sprites y cámara de seguimiento.",
                "Reinicio de la escena al morir y limpieza de objetos."
            ],
            "participation": "Desarrollé el videojuego en Unity y C#, integrando las mecánicas del personaje, los proyectiles, las físicas 2D, las escenas, los prefabs y el sistema de puntuación. Realicé pruebas de jugabilidad en el editor.",
            "learned": "Aprendí a coordinar físicas, colisiones, corrutinas, generación aleatoria de objetos y actualización de la interfaz mediante scripts independientes."
        },
        "en": {
            "description": "A 2D endless runner with floating platforms and pixel art. The character moves automatically, jumps, shoots and collects coins to increase the score.",
            "objective": "Develop an interactive continuous-scrolling game.",
            "problem": "Coordinate movement, collisions, continuous object spawning and scoring in a dynamic environment.",
            "solution": "I implemented C# scripts separating player, projectile, camera, spawning and score responsibilities.",
            "features": [
                "Automatic movement and jumping with Space.",
                "Projectile shooting with E.",
                "Randomly spawned floating platforms, enemies and coins.",
                "Score increases when collecting coins.",
                "Sprite animation and camera tracking.",
                "Scene restart on death and object cleanup."
            ],
            "participation": "I developed the game in Unity and C#, integrating player mechanics, projectiles, 2D physics, scenes, prefabs and scoring. I tested gameplay in the editor.",
            "learned": "I learned to coordinate physics, collisions, coroutines, random object spawning and UI updates using independent scripts."
        },
        "video": "assets/unity-demo.mp4"
    }
];
