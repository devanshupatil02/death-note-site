/* =========================================
   PAGE LOADER
========================================= */

const pageLoader =
    document.getElementById("pageLoader");


window.addEventListener("load", () => {

    setTimeout(() => {

        pageLoader.classList.add("loaded");

    }, 700);

});


/* =========================================
   CURSOR GLOW
========================================= */

const cursorGlow =
    document.getElementById("cursorGlow");


window.addEventListener(
    "mousemove",
    (event) => {

        cursorGlow.style.left =
            `${event.clientX}px`;

        cursorGlow.style.top =
            `${event.clientY}px`;

    }
);


/* =========================================
   HEADER
========================================= */

const header =
    document.getElementById("header");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 40) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================
   SCROLL PROGRESS
========================================= */

const scrollProgress =
    document.getElementById(
        "scrollProgress"
    );


window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            window.scrollY;


        const pageHeight =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        const progress =
            (scrollTop / pageHeight) * 100;


        scrollProgress.style.width =
            `${progress}%`;

    }
);


/* =========================================
   MOBILE MENU
========================================= */

const menuButton =
    document.getElementById(
        "menuButton"
    );

const navMenu =
    document.getElementById(
        "navMenu"
    );


menuButton.addEventListener(
    "click",
    () => {

        const active =
            navMenu.classList.toggle(
                "active"
            );


        menuButton.setAttribute(
            "aria-expanded",
            active
        );

    }
);


/* Close menu after navigation */

document
    .querySelectorAll(
        ".nav-menu a"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });


/* =========================================
   TYPING EFFECT
========================================= */

const typingText =
    document.getElementById(
        "typingText"
    );


const words = [

    "digital experiences",

    "responsive websites",

    "interactive interfaces",

    "useful products"

];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {

    const word =
        words[wordIndex];


    if (!deleting) {

        characterIndex++;

    } else {

        characterIndex--;

    }


    typingText.textContent =
        word.substring(
            0,
            characterIndex
        );


    let speed =
        deleting
            ? 45
            : 75;


    if (
        !deleting &&
        characterIndex ===
            word.length
    ) {

        speed = 1400;

        deleting = true;

    }


    if (
        deleting &&
        characterIndex === 0
    ) {

        deleting = false;

        wordIndex =
            (wordIndex + 1)
            % words.length;

        speed = 350;

    }


    setTimeout(
        typeEffect,
        speed
    );

}


typeEffect();


/* =========================================
   THEME
========================================= */

const themeButton =
    document.getElementById(
        "themeButton"
    );


const savedTheme =
    localStorage.getItem(
        "portfolio-theme"
    );


if (savedTheme === "light") {

    document.body.classList.add(
        "light-theme"
    );

    themeButton.textContent =
        "☀";

}


themeButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-theme"
        );


        const isLight =
            document.body.classList.contains(
                "light-theme"
            );


        localStorage.setItem(
            "portfolio-theme",
            isLight
                ? "light"
                : "dark"
        );


        themeButton.textContent =
            isLight
                ? "☀"
                : "☾";

    }
);


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".section-header, " +
        ".about-main, " +
        ".stats-grid, " +
        ".skills-list, " +
        ".tech-grid, " +
        ".project-card, " +
        ".contact-container"
    );


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    element => {

        element.classList.add(
            "reveal"
        );

        revealObserver.observe(
            element
        );

    }
);


/* =========================================
   SKILL ANIMATION
========================================= */

const skillsList =
    document.querySelector(
        ".skills-list"
    );


const skillObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        skillsList.classList.add(
                            "animated"
                        );

                        skillObserver.unobserve(
                            skillsList
                        );

                    }

                }
            );

        },
        {
            threshold: 0.3
        }
    );


skillObserver.observe(
    skillsList
);


/* =========================================
   COUNTER ANIMATION
========================================= */

const statNumbers =
    document.querySelectorAll(
        "[data-target]"
    );


function animateCounter(element) {

    const target =
        Number(
            element.dataset.target
        );


    let current = 0;


    const duration = 1200;

    const increment =
        target /
        (duration / 16);


    function update() {

        current += increment;


        if (current >= target) {

            element.textContent =
                target === 100
                    ? "100%"
                    : `${target}+`;

            return;

        }


        element.textContent =
            Math.floor(current);


        requestAnimationFrame(
            update
        );

    }


    update();

}


const statsObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        statNumbers.forEach(
                            number => {

                                animateCounter(
                                    number
                                );

                            }
                        );


                        statsObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.5
        }
    );


const statsGrid =
    document.querySelector(
        ".stats-grid"
    );


statsObserver.observe(
    statsGrid
);


/* =========================================
   PROJECT FILTER
========================================= */

const filterButtons =
    document.querySelectorAll(
        ".filter-button"
    );


const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                const filter =
                    button.dataset.filter;


                projectCards.forEach(
                    card => {

                        const category =
                            card.dataset.category;


                        if (
                            filter === "all" ||
                            category === filter
                        ) {

                            card.classList.remove(
                                "hide"
                            );

                        } else {

                            card.classList.add(
                                "hide"
                            );

                        }

                    }
                );

            }
        );

    }
);


/* =========================================
   PROJECT DATA
========================================= */

const projects = {

    portfolio: {

        category: "FRONTEND",

        title:
            "Developer Portfolio",

        description:
            "A modern developer portfolio built to present projects, skills and experience through a responsive and interactive interface.",

        tech: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        live:
            "#",

        github:
            "#"

    },


    taskmanager: {

        category: "WEB APP",

        title:
            "Task Manager",

        description:
            "A productivity application for creating, managing and completing tasks with a clean and responsive interface.",

        tech: [
            "JavaScript",
            "DOM",
            "LocalStorage"
        ],

        live:
            "#",

        github:
            "#"

    },


    landing: {

        category: "UI / UX",

        title:
            "Product Landing Page",

        description:
            "A conversion-focused landing page designed around strong visual hierarchy, responsive layouts and clear calls to action.",

        tech: [
            "HTML",
            "CSS",
            "Responsive Design"
        ],

        live:
            "#",

        github:
            "#"

    }

};


/* =========================================
   PROJECT MODAL
========================================= */

const modal =
    document.getElementById(
        "projectModal"
    );


const modalClose =
    document.getElementById(
        "modalClose"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalCategory =
    document.getElementById(
        "modalCategory"
    );


const modalDescription =
    document.getElementById(
        "modalDescription"
    );


const modalTech =
    document.getElementById(
        "modalTech"
    );


const modalLive =
    document.getElementById(
        "modalLive"
    );


const modalGithub =
    document.getElementById(
        "modalGithub"
    );


const projectButtons =
    document.querySelectorAll(
        "[data-project]"
    );


function openProject(
    projectId
) {

    const project =
        projects[projectId];


    if (!project) return;


    modalCategory.textContent =
        project.category;


    modalTitle.textContent =
        project.title;


    modalDescription.textContent =
        project.description;


    modalTech.innerHTML =
        "";


    project.tech.forEach(
        tech => {

            const span =
                document.createElement(
                    "span"
                );


            span.textContent =
                tech;


            modalTech.appendChild(
                span
            );

        }
    );


    modalLive.href =
        project.live;


    modalGithub.href =
        project.github;


    modal.classList.add(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "modal-open"
    );

}


function closeProject() {

    modal.classList.remove(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "modal-open"
    );

}


projectButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const projectId =
                    button.dataset.project;


                openProject(
                    projectId
                );

            }
        );

    }
);


modalClose.addEventListener(
    "click",
    closeProject
);


document
    .querySelector(
        ".modal-backdrop"
    )
    .addEventListener(
        "click",
        closeProject
    );


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeProject();

        }

    }
);


/* =========================================
   CONTACT FORM
========================================= */

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            );


        const email =
            document.getElementById(
                "email"
            );


        const message =
            document.getElementById(
                "message"
            );


        const nameError =
            document.getElementById(
                "nameError"
            );


        const emailError =
            document.getElementById(
                "emailError"
            );


        const messageError =
            document.getElementById(
                "messageError"
            );


        const formStatus =
            document.getElementById(
                "formStatus"
            );


        nameError.textContent =
            "";


        emailError.textContent =
            "";


        messageError.textContent =
            "";


        formStatus.textContent =
            "";


        formStatus.className =
            "form-status";


        let valid = true;


        /* Name */

        if (
            name.value.trim().length < 2
        ) {

            nameError.textContent =
                "Please enter your name.";

            valid = false;

        }


        /* Email */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(
                email.value.trim()
            )
        ) {

            emailError.textContent =
                "Enter a valid email address.";

            valid = false;

        }


        /* Message */

        if (
            message.value.trim().length < 10
        ) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            valid = false;

        }


        if (!valid) {

            formStatus.textContent =
                "Please fix the errors above.";

            formStatus.classList.add(
                "error"
            );

            return;

        }


        formStatus.textContent =
            "Message validated successfully.";

        formStatus.classList.add(
            "success"
        );


        contactForm.reset();

    }
);


/* =========================================
   PROJECT 3D TILT
========================================= */

projectCards.forEach(
    card => {

        card.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth < 900
                ) return;


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                        centerY) * -2;


                const rotateY =
                    ((x - centerX) /
                        centerX) * 2;


                card.style.transform =
                    `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    }
);