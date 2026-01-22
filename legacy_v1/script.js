/* 
   Project Data Source 
*/
const projectsData = [
    // Freelance Projects
    {
        id: "blesty",
        title: "Blesty Studio",
        category: "Freelance",
        description: "A portfolio website for a design studio called 'Blesty Studio'. Features a dark, sleek, and artistic design to showcase their creative work.",
        stack: ["HTML", "CSS", "JS", "Animation"],
        links: { code: "#", live: "#" }, // Adding placeholder for code if not available, requested 'View Code' for all
        images: ["assets/blesty.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: true
    },
    {
        id: "shantha",
        title: "Shantha Aluminium",
        category: "Freelance",
        description: "A professional business website for 'Shantha Aluminium' shop, showcasing their products like windows and doors. Clean blue-and-white industrial theme.",
        stack: ["HTML", "CSS", "Bootstrap"],
        links: { code: "#", live: "#" },
        images: ["assets/shantha.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: true
    },
    {
        id: "autointelii",
        title: "Autointelii",
        category: "Freelance (Startup)",
        description: "Developed parts of the website for 'Autointelii', an IT startup. Focused on a modern tech vibe with network animations and responsive layout.",
        stack: ["React", "CSS", "Git"],
        links: { code: "#", live: "#" },
        images: ["assets/autointelii.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: true
    },
    {
        id: "huamanlly",
        title: "Huamanlly Textile",
        category: "Freelance",
        description: "Major contribution to the 'Huamanlly' textile company website. Implemented an elegant, soft design emphasizing sustainability and natural fabrics.",
        stack: ["SCSS", "JS", "Responsive"],
        links: { code: "#", live: "#" },
        images: ["assets/huamanlly.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: true
    },
    {
        id: "blacmelo",
        title: "Blacmelo Clothing",
        category: "Shopify Management",
        description: "Ongoing management for Blacmelo Clothing's Shopify store. Tasks include product updates, inventory management, and theme customizations.",
        stack: ["Shopify", "Liquid", "E-commerce"],
        links: { code: "#", live: "#" },
        images: ["assets/detail-mobile.png", "assets/detail-code.png", "assets/detail-ui.png", "assets/detail-mobile.png"],
        isFreelance: true
    },

    // Normal / Personal Projects
    {
        id: "donorhub",
        title: "Donorhub",
        category: "Final Year Project",
        description: "A community platform connecting donors, recipients, and NGOs. Features email automation, dashboard for tracking donations, and user management.",
        stack: ["Java", "SQL", "Web"],
        links: { code: "#", live: "#" },
        images: ["assets/donorhub.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: false
    },
    {
        id: "prompt-gen",
        title: "Prompt Generator",
        category: "Web Tool",
        description: "A tool that generates prompts based on user needs using an API. Users enter an API key and get customized prompts.",
        stack: ["JS", "API Integration"],
        links: { code: "#", live: "#" },
        images: ["assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png", "assets/detail-code.png"],
        isFreelance: false
    },
    {
        id: "weather",
        title: "Weather App",
        category: "Web App",
        description: "A responsive weather application providing real-time forecasts using OpenWeatherMap API.",
        stack: ["JS", "Fetch API", "CSS"],
        links: { code: "#", live: "#" },
        images: ["assets/detail-ui.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: false
    },
    {
        id: "calculator",
        title: "Calculator",
        category: "Web Tool",
        description: "A functional calculator with a clean UI, handling basic arithmetic operations.",
        stack: ["HTML", "CSS", "JS"],
        links: { code: "#", live: "#" },
        images: ["assets/detail-ui.png", "assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png"],
        isFreelance: false
    },
    {
        id: "form-valid",
        title: "Form Validation",
        category: "Practice",
        description: "A registration form showcasing robust client-side validation using JavaScript.",
        stack: ["JS", "Regex", "DOM"],
        links: { code: "#", live: "#" },
        images: ["assets/detail-code.png", "assets/detail-mobile.png", "assets/detail-ui.png", "assets/detail-code.png"],
        isFreelance: false
    }
];

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupTheme();
    setupAnimations();

    if (window.location.pathname.includes('project-details.html')) {
        loadProjectDetails();
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        setupContactForm(contactForm);
    }
});

function setupTheme() {
    const toggles = document.querySelectorAll('.theme-toggle');
    const body = document.body;
    const iconClassMoon = 'ph-moon';
    const iconClassSun = 'ph-sun';

    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) body.classList.add('dark-theme');
    updateIcons(isDark);

    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const currentTheme = body.classList.contains('dark-theme') ? 'dark' : 'light';
            localStorage.setItem('theme', currentTheme);
            updateIcons(currentTheme === 'dark');
        });
    });

    function updateIcons(isDark) {
        toggles.forEach(btn => {
            const icon = btn.querySelector('i');
            if (isDark) {
                icon.classList.replace(iconClassMoon, iconClassSun);
            } else {
                icon.classList.replace(iconClassSun, iconClassMoon);
            }
        });
    }
}

function loadProjectDetails() {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('id');

    if (!projectId) {
        document.querySelector('.details-content').innerHTML = '<p class="center">Project not found.</p>';
        return;
    }

    const project = projectsData.find(p => p.id === projectId);

    if (project) {
        document.getElementById('p-title').textContent = project.title;
        document.getElementById('p-category').textContent = project.category;
        document.getElementById('p-desc').textContent = project.description;

        const stackContainer = document.getElementById('p-stack');
        stackContainer.innerHTML = project.stack.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

        const linksContainer = document.getElementById('p-links');
        let linksHtml = '';
        // Always ensuring links exist for demo purposes per request "GitHub link with live demo"
        // In real scenario check if they exist.
        const codeLink = project.links.code || "#";
        const liveLink = project.links.live || "#";

        linksHtml += `<a href="${codeLink}" class="btn btn-outline" target="_blank"><i class="ph ph-github-logo"></i> View Code</a>`;
        linksHtml += `<a href="${liveLink}" class="btn btn-primary" target="_blank"><i class="ph ph-arrow-square-out"></i> Live Demo</a>`;

        linksContainer.innerHTML = linksHtml;

        const galleryContainer = document.getElementById('p-gallery');
        galleryContainer.className = 'project-gallery-layout';

        let imgHtml = '';
        if (project.images && project.images.length >= 1) {
            // Main Image
            const mainImg = project.images[0];
            imgHtml += `
            <div class="main-image-wrapper">
                <img id="mainProjectImg" src="${mainImg}" alt="${project.title} Main View" style="transition: opacity 0.5s ease;">
            </div>
            `;

            // Sub Images (next 3)
            imgHtml += `<div class="sub-images-grid">`;
            for (let i = 1; i < 4; i++) {
                const subImg = project.images[i] || project.images[0]; // Fallback to main if not enough
                imgHtml += `
                <div class="sub-image-wrapper">
                    <img src="${subImg}" alt="${project.title} Detail ${i}">
                </div>
                `;
            }
            imgHtml += `</div>`;

            // Start Slideshow
            setTimeout(() => {
                const imgElement = document.getElementById('mainProjectImg');
                if (imgElement && project.images.length > 1) {
                    let idx = 0;
                    setInterval(() => {
                        idx = (idx + 1) % project.images.length;
                        imgElement.style.opacity = '0';
                        setTimeout(() => {
                            imgElement.src = project.images[idx];
                            imgElement.style.opacity = '1';
                        }, 500);
                    }, 3000);
                }
            }, 100);

        } else {
            // Fallback
            imgHtml = `<div class="detail-img-wrapper" style="height:300px; display:flex; align-items:center; justify-content:center; background:var(--code-bg); color:#777;">
                <div style="text-align:center;">
                    <i class="ph ph-image" style="font-size:3rem;"></i><br>
                    <span>No Preview Available</span>
                </div>
             </div>`;
        }
        galleryContainer.innerHTML = imgHtml;

    } else {
        document.querySelector('.details-content').innerHTML = '<h2 class="center">Project not found</h2><div class="center"><a href="index.html" class="btn btn-primary">Go Home</a></div>';
    }
}

function setupNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('ph-list', 'ph-x');
            } else {
                icon.classList.replace('ph-x', 'ph-list');
            }
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileToggle.querySelector('i').classList.replace('ph-x', 'ph-list');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#') && document.querySelector(targetId)) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        });
    });

    const scrollTopBtn = document.getElementById('scrollToTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.style.display = 'flex';
                scrollTopBtn.offsetHeight;
                scrollTopBtn.style.opacity = '1';
            } else {
                scrollTopBtn.style.opacity = '0';
                setTimeout(() => {
                    if (scrollTopBtn.style.opacity === '0') scrollTopBtn.style.display = 'none';
                }, 300);
            }
        });
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
}

function setupAnimations() {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section:not(.animate-in)').forEach((section) => {
        section.classList.add('hidden-state');
        observer.observe(section);
    });
}

function setupContactForm(form) {
    const formStatus = document.getElementById('formStatus');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;
        setTimeout(() => {
            formStatus.textContent = 'Message sent successfully! (Demo)';
            formStatus.className = 'form-status success';
            form.reset();
            btn.innerText = originalText;
            btn.disabled = false;
            setTimeout(() => { formStatus.textContent = ''; }, 5000);
        }, 1500);
    });
}
