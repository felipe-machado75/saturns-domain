

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
    navigation.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );

});

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});



const starsContainer = document.getElementById("stars");

const numberOfStars = 100;

for (let i = 0; i < numberOfStars; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    const size = Math.random() * 2 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    star.style.animationDuration =
        Math.random() * 4 + 2 + "s";

    starsContainer.appendChild(star);

}



const sailorImage = document.getElementById("sailor-image");

sailorImage.addEventListener("load", function () {

    sailorImage.hidden = false;

    sailorImage.parentElement.classList.add("has-character");

});

sailorImage.addEventListener("error", function () {

    sailorImage.hidden = true;

    sailorImage.parentElement.classList.remove("has-character");

});

sailorImage.src = "images/sailor-saturn/sailor-saturn-hero.png";



const cosmicButton = document.getElementById("cosmic-button");

const cosmicMessage = document.getElementById("cosmic-message");

const messages = [
    "✦ Todo fim carrega um novo começo.",
    "♄ O universo está em constante transformação.",
    "✧ Até as estrelas precisam da escuridão para brilhar.",
    "☾ Crie seu próprio universo.",
    "✦ Entre a destruição e o renascimento, existe a esperança."
];

let currentMessage = 0;

cosmicButton.addEventListener("click", function () {

    cosmicMessage.textContent = messages[currentMessage];

    currentMessage++;

    if (currentMessage >= messages.length) {

        currentMessage = 0;

    }

});



const profileImage = document.getElementById("profile-image");

const profilePlaceholder = document.querySelector(
    ".profile-placeholder"
);

if (profileImage && profilePlaceholder) {

    profileImage.addEventListener("load", function () {

        profileImage.hidden = false;
        profilePlaceholder.hidden = true;

    });

    profileImage.addEventListener("error", function () {

        profileImage.hidden = true;
        profilePlaceholder.hidden = false;

    });

    profileImage.src = "images/profile/profile.png";

}



const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "reveal-pending"
                    );

                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0
        }

    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal-pending");

        revealObserver.observe(element);

    });

}

console.log("My Universe — Seção carregada!");


const filterButtons = document.querySelectorAll(
    ".filter-button"
);

const projectCards = document.querySelectorAll(
    ".project-card"
);

const projectCount = document.getElementById(
    "project-count"
);

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        let visibleProjects = 0;


        filterButtons.forEach(function (item) {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );


        projectCards.forEach(function (card) {

            const categories =
                card.dataset.category.split(" ");

            const shouldShow =
                selectedFilter === "all" ||
                categories.includes(selectedFilter);

            card.hidden = !shouldShow;

            if (shouldShow) {

                visibleProjects++;

                card.classList.remove(
                    "filter-animation"
                );

                void card.offsetWidth;

                card.classList.add(
                    "filter-animation"
                );

            }

        });


        projectCount.textContent =
            visibleProjects === 1
                ? "1 projeto encontrado"
                : visibleProjects +
                  " projetos encontrados";

    });

});



const projectImages = document.querySelectorAll(
    ".project-cover img"
);

projectImages.forEach(function (image) {

    image.addEventListener("load", function () {

        image.hidden = false;

        const symbol = image.parentElement.querySelector(
            ".cover-symbol"
        );

        if (symbol) {
            symbol.hidden = true;
        }

    });

    image.addEventListener("error", function () {

        image.hidden = true;

    });

    image.src = image.dataset.src;

});



const projectDetails = {

    reveste: {

        title: "Reveste",

        category: "Projeto acadêmico",

        description:
            "O Reveste é uma proposta de aplicativo " +
            "de compra e venda de roupas usadas. " +
            "Seu objetivo é facilitar a busca e o " +
            "anúncio de peças, conectando pessoas " +
            "interessadas em moda sustentável. " +
            "O projeto envolve pesquisa de usuários, " +
            "arquitetura da informação, wireframes " +
            "e prototipagem de interfaces.",

        tags: [
            "Figma",
            "Miro",
            "UI/UX",
            "Wireframes",
            "Prototipagem"
        ]

    },

    design: {

        title: "Design Lab",

        category: "Design e criatividade",

        description:
            "Uma coleção de estudos e explorações " +
            "criativas relacionadas ao design de " +
            "interfaces, experiência do usuário " +
            "e desenvolvimento de soluções visuais.",

        tags: [
            "Figma",
            "Miro",
            "UI Design",
            "UX Design"
        ]

    },

    saturn: {

        title: "Saturn's Domain",

        category: "Projeto pessoal e acadêmico",

        description:
            "Um portfólio digital inspirado na " +
            "Sailor Saturno, desenvolvido com HTML, " +
            "CSS e JavaScript. O projeto combina " +
            "uma identidade visual cósmica e elegante " +
            "com responsividade, acessibilidade " +
            "e interações digitais.",

        tags: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsividade",
            "GitHub Pages — planejado"
        ]

    }

};



const projectModal = document.getElementById(
    "project-modal"
);

const modalTitle = document.getElementById(
    "modal-title"
);

const modalCategory = document.getElementById(
    "modal-category"
);

const modalDescription = document.getElementById(
    "modal-description"
);

const modalTags = document.getElementById(
    "modal-tags"
);

const projectLinks = document.querySelectorAll(
    ".project-link"
);

let lastProjectButton = null;

projectLinks.forEach(function (button) {

    button.addEventListener("click", function () {

        const projectId = button.dataset.project;

        const project = projectDetails[projectId];

        if (!project) {
            return;
        }

        lastProjectButton = button;

        modalTitle.textContent = project.title;

        modalCategory.textContent = project.category;

        modalDescription.textContent =
            project.description;

        modalTags.replaceChildren();

        project.tags.forEach(function (tag) {

            const tagElement =
                document.createElement("span");

            tagElement.textContent = tag;

            modalTags.appendChild(tagElement);

        });

        projectModal.showModal();

        document.body.style.overflow = "hidden";

    });

});



document.getElementById(
    "close-project-modal"
).addEventListener("click", function () {

    projectModal.close();

});

document.getElementById(
    "modal-return"
).addEventListener("click", function () {

    projectModal.close();

});



projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {

        projectModal.close();

    }

});



projectModal.addEventListener("close", function () {

    document.body.style.overflow = "";

    if (lastProjectButton) {

        lastProjectButton.focus();

    }

});

console.log("Constellations — Seção carregada!");


const hobbyButtons = document.querySelectorAll(
    ".hobby-toggle"
);



function setHobbyState(button, isOpen) {

    const detailsId = button.getAttribute(
        "aria-controls"
    );

    const details = document.getElementById(
        detailsId
    );

    if (!details) {
        return;
    }

    button.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    details.hidden = !isOpen;

    const symbol = button.querySelector(
        ".toggle-symbol"
    );

    if (symbol) {

        symbol.textContent = isOpen ? "−" : "+";
        button.firstChild.textContent = isOpen ? "Recolher interesse " : "Explorar interesse ";

    }

}



hobbyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const isOpen =
            button.getAttribute("aria-expanded")
            === "true";


        hobbyButtons.forEach(function (otherButton) {

            setHobbyState(otherButton, false);

        });


        setHobbyState(button, !isOpen);

    });

});



const hobbyImages = document.querySelectorAll(
    ".hobby-cover img"
);

hobbyImages.forEach(function (image) {

    image.addEventListener("load", function () {

        image.hidden = false;

        const placeholder =
            image.parentElement.querySelector(
                ".hobby-cover-symbol"
            );

        if (placeholder) {

            placeholder.hidden = true;

        }

    });

    image.addEventListener("error", function () {

        image.hidden = true;

    });

    image.src = image.dataset.src;

});



const hotaruImage = document.getElementById(
    "hotaru-image"
);

if (hotaruImage) {

    hotaruImage.addEventListener("load", function () {

        hotaruImage.hidden = false;

        const placeholder =
            document.querySelector(
                ".inspiration-placeholder"
            );

        if (placeholder) {

            placeholder.hidden = true;

        }

    });

    hotaruImage.addEventListener("error", function () {

        hotaruImage.hidden = true;

    });

    hotaruImage.src = hotaruImage.dataset.src;

}

console.log("Beyond the Orbit — Seção carregada!");


const connectionSettings = {

    github: "https://github.com/felipe-machado75",

    linkedin: "https://www.linkedin.com/in/jo%C3%A3o-felipe-machado-8504ab3b3/",

    instagram: "https://www.instagram.com/felip4xw/",

    email: "joaofelipe7542@gmail.com"

};



const socialLinks = document.querySelectorAll(
    ".social-link"
);

socialLinks.forEach(function (link) {

    const platform = link.dataset.social;

    const url = connectionSettings[platform];

    if (url && url.startsWith("https://")) {

        link.href = url;

        link.textContent = "Visitar perfil ↗";

    } else {

        link.removeAttribute("href");

        link.textContent = "Perfil em breve";

    }

});



const contactEmail = document.getElementById(
    "contact-email"
);

const sendEmailButton = document.getElementById(
    "send-email"
);

const copyEmailButton = document.getElementById(
    "copy-email"
);

const copyFeedback = document.getElementById(
    "copy-feedback"
);

const personalEmail = connectionSettings.email.trim();

if (personalEmail) {

    contactEmail.textContent = personalEmail;

    sendEmailButton.href =
        "mailto:" + personalEmail;

    sendEmailButton.hidden = false;

    copyEmailButton.disabled = false;

}



let copyFeedbackTimer;

copyEmailButton.addEventListener(
    "click",
    async function () {

        if (!personalEmail) {
            return;
        }

        try {

            await navigator.clipboard.writeText(
                personalEmail
            );

            copyFeedback.textContent =
                "✦ E-mail copiado com sucesso!";

        } catch (error) {

            copyFeedback.textContent =
                "Não foi possível copiar. " +
                "Selecione o e-mail manualmente.";

        }

        clearTimeout(copyFeedbackTimer);

        copyFeedbackTimer = setTimeout(
            function () {

                copyFeedback.textContent = "";

            },
            3000
        );

    }
);



const footerYear = document.getElementById(
    "current-year"
);

footerYear.textContent =
    new Date().getFullYear();



const backToTopButton = document.getElementById(
    "back-to-top"
);

function updateBackToTop() {

    backToTopButton.hidden =
        window.scrollY < 500;

}

backToTopButton.addEventListener(
    "click",
    function () {

        const prefersReducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        window.scrollTo({

            top: 0,

            behavior: prefersReducedMotion
                ? "instant"
                : "smooth"

        });

    }
);



const connectionSections = Array.from(
    document.querySelectorAll("main section[id]")
);

const sectionNavigationLinks =
    document.querySelectorAll(".navigation a");

function updateActiveSection() {

    const headerHeight =
        document.querySelector(".header").offsetHeight;

    const scrollPosition =
        window.scrollY + headerHeight + 40;

    let activeSectionId = "inicio";

    connectionSections.forEach(function (section) {

        if (section.offsetTop <= scrollPosition) {

            activeSectionId = section.id;

        }

    });


    const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (reachedBottom) {

        activeSectionId = "contato";

    }

    sectionNavigationLinks.forEach(function (link) {

        const isActive =
            link.getAttribute("href") ===
            "#" + activeSectionId;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}



let connectionScrollScheduled = false;

function scheduleConnectionUpdate() {

    if (connectionScrollScheduled) {
        return;
    }

    connectionScrollScheduled = true;

    requestAnimationFrame(function () {

        updateBackToTop();

        updateActiveSection();

        connectionScrollScheduled = false;

    });

}

window.addEventListener(
    "scroll",
    scheduleConnectionUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    scheduleConnectionUpdate
);

window.addEventListener(
    "load",
    scheduleConnectionUpdate
);

updateBackToTop();

updateActiveSection();



console.log("Connection — Seção carregada!");


console.log("Saturn's Domain — Versão 1.0");
