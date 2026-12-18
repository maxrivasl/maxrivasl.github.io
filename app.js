let language = localStorage.getItem('mr-language') === 'en' ? 'en' : 'es';
let theme = localStorage.getItem('mr-theme') === 'light' ? 'light' : 'dark';
const currentProject = projects.find(project => project.id === document.body.dataset.project);

const t = key => translations[language][key];

function projectPath(project) {
    return `proyectos/${project.slug}/`;
}

function visual(project) {
    if (project.image) {
        const imagePath = currentProject && !/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(project.image)
            ? `../../${project.image}`
            : project.image;
        return `<div class="visual"><img src="${imagePath}" alt="${project.name}"></div>`;
    }
    const artwork = {
        frontend: `
            <rect x="25" y="20" width="250" height="145" rx="9"/>
            <path d="M25 46H275M87 46V165"/>
            <circle cx="39" cy="33" r="2"/>
            <circle cx="48" cy="33" r="2"/>
            <circle cx="57" cy="33" r="2"/>
            <rect x="101" y="60" width="72" height="38" rx="4"/>
            <rect x="183" y="60" width="78" height="38" rx="4"/>
            <rect x="101" y="109" width="160" height="42" rx="4"/>
            <path d="M37 66H72M37 84H65M37 102H70M112 140L143 126L175 134L205 118L247 130"/>
        `,
        backend: `
            <rect x="111" y="12" width="78" height="42" rx="5"/>
            <path d="M124 25H166M124 38H156M150 54V76M58 76H242M58 76V98M150 76V98M242 76V98"/>
            <rect x="22" y="98" width="72" height="47" rx="5"/>
            <rect x="114" y="98" width="72" height="47" rx="5"/>
            <rect x="206" y="98" width="72" height="47" rx="5"/>
            <path d="M42 113L34 121L42 129M74 113L82 121L74 129M54 132L63 110M132 113H168M132 123H168M132 133H158"/>
            <ellipse cx="242" cy="113" rx="21" ry="7"/>
            <path d="M221 113V132Q242 146 263 132V113M221 122Q242 136 263 122"/>
        `,
        unity: `
            <path d="M92 59H208Q233 59 244 87L260 129Q268 157 244 158Q232 158 218 142L200 123H100L82 142Q68 158 56 158Q32 157 40 129L56 87Q67 59 92 59Z"/>
            <path d="M92 78V112M75 95H109M150 59V39Q150 26 163 26H182"/>
            <circle cx="207" cy="81" r="7"/>
            <circle cx="223" cy="97" r="7"/>
            <circle cx="191" cy="97" r="7"/>
            <circle cx="207" cy="113" r="7"/>
            <path d="M132 100H143M157 100H168"/>
        `,
    };
    return `
        <div class="visual">
            <svg viewBox="0 0 300 185" role="img" aria-label="${t('illustration')}"
                fill="none" stroke="currentColor" stroke-width="1.7"
                stroke-linecap="round" stroke-linejoin="round">
                ${artwork[project.id]}
            </svg>
        </div>
    `;
}

function renderProjects() {
    const list = document.querySelector('#project-list');
    if (!list) return;

    list.innerHTML = projects.map((project, index) => `
        <article class="project" data-url="${projectPath(project)}">
            <div class="project-top">
                <span class="eyebrow">${t('category')} 0${index + 1}</span>
                <span>${project.visibility === 'public' ? '◉' : '▣'} ${t(project.visibility)}</span>
            </div>
            ${visual(project)}
            <h3>${project.name}</h3>
            <p class="muted">${project[language].description}</p>
            <div class="tags">${project.tech.map(tech => `<span>${tech}</span>`).join('')}</div>
            <div class="project-actions">
                <a class="primary card-link" href="${projectPath(project)}"
                    aria-label="${t('details')}: ${project.name}">${t('details')}</a>
                <a class="secondary repo-link github-link" href="${project.url}" target="_blank"
                    rel="noopener noreferrer">${t('repository')}</a>
            </div>
        </article>
    `).join('');
}

function handleProjectClick(event) {
    const card = event.target.closest('.project[data-url]');

    if (!card || event.target.closest('a, button')) return;

    window.location.assign(card.dataset.url);
}

const projectList = document.querySelector('#project-list');
if (projectList) {
    projectList.addEventListener('click', handleProjectClick);
}

function renderDetail() {
    if (!currentProject) return;
    const project = currentProject;
    const detail = project[language];
    document.querySelector('#detail-content').innerHTML = `
        <p class="eyebrow">${t('projectDetail')}</p>
        <h1>${project.name}</h1>
        ${visual(project)}
        ${project.video ? `
            <section class="game-demo">
                <h2>${language === 'es' ? 'Demostración del juego' : 'Gameplay demo'}</h2>
                <video controls playsinline preload="metadata" poster="../../${project.image}">
                    <source src="../../${project.video}" type="video/mp4">
                </video>
            </section>
        ` : ''}
        <div class="detail-grid">
            <div class="detail-main">
                <section>
                    <h2>${t('description')}</h2>
                    <p>${detail.description}</p>
                </section>
                <section>
                    <h2>${t('problem')}</h2>
                    <p>${detail.problem}</p>
                </section>
                <section>
                    <h2>${t('solution')}</h2>
                    <p>${detail.solution}</p>
                </section>
                <section>
                    <h2>${t('features')}</h2>
                    <ul class="feature-list">
                        ${detail.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </section>
                <section>
                    <h2>${t('learned')}</h2>
                    <p>${detail.learned}</p>
                </section>
            </div>
            <aside class="detail-sidebar">
                <section class="detail-panel">
                    <h2>${t('participation')}</h2>
                    <p>${detail.participation}</p>
                </section>
                <section class="detail-panel">
                    <h2>${t('tech')}</h2>
                    <div class="tags">${project.tech.map(tech => `<span>${tech}</span>`).join('')}</div>
                </section>
                <section class="detail-panel">
                    <p class="muted">${t(project.visibility === 'public' ? 'publicAccess' : 'access')}</p>
                    <a class="primary github-link" href="${project.url}" target="_blank"
                        rel="noopener noreferrer">${t('repository')}</a>
                </section>
            </aside>
        </div>
    `;
}

function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i]').forEach(element => {
        element.textContent = t(element.dataset.i);
    });
    document.querySelector('#language').textContent = language === 'es' ? 'EN' : 'ES';
    renderProjects();
    renderDetail();
}

function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('#theme');
    button.textContent = theme === 'dark' ? '☀' : '☾';
    button.setAttribute('aria-label', language === 'es' ? 'Cambiar tema' : 'Switch theme');
    button.title = button.getAttribute('aria-label');
}

function cleanNavigation() {
    const url = new URL(window.location.href);
    const section = !currentProject && url.hash
        ? document.getElementById(url.hash.slice(1))
        : null;

    if (url.pathname.endsWith('/index.html')) {
        url.pathname = url.pathname.slice(0, -'index.html'.length);
    }

    if (!currentProject) {
        url.hash = '';
    }

    if (url.href !== window.location.href) {
        window.history.replaceState(window.history.state, '', url);
    }

    if (currentProject) return;

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

            const target = document.getElementById(link.hash.slice(1));
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'instant'
                    : 'smooth'
            });
        });
    });

    if (section) {
        section.scrollIntoView({ behavior: 'instant' });
    }
}

function updateNavigation() {
    const links = document.querySelectorAll('.navlinks a');
    if (currentProject) return;
    const sections = [...links].map(link => document.querySelector(link.hash));
    let active = 0;
    sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= 160) active = index;
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
        active = sections.length - 1;
    }
    links.forEach((link, index) => {
        link.classList.toggle('active', index === active);
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}

document.querySelector('#language').addEventListener('click', () => {
    language = language === 'es' ? 'en' : 'es';
    localStorage.setItem('mr-language', language);
    applyLanguage();
    applyTheme();
});

document.querySelector('#theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mr-theme', theme);
    applyTheme();
});

window.addEventListener('scroll', updateNavigation, { passive: true });
document.querySelector('#year').textContent = new Date().getFullYear();
applyTheme();
applyLanguage();
cleanNavigation();
updateNavigation();
