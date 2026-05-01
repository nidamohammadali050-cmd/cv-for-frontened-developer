const portfolioData = {
    name: "Nida Ali",
    role: "Student & Front-End Learner",
    intro:
        "I design clean, engaging web experiences and enjoy turning class concepts into practical projects. This portfolio highlights my strengths, sample work, and the creative direction I want to keep building.",
    about:
        "I am a motivated student focused on improving my HTML, CSS, and JavaScript skills. I enjoy building responsive interfaces, learning new techniques, and creating projects that feel both useful and visually polished.",
    stats: [
        { value: "06+", label: "Practice Projects" },
        { value: "03", label: "Core Skills" },
        { value: "100%", label: "Learning Mindset" },
        { value: "24/7", label: "Curiosity Level" }
    ],
    skills: [
        {
            category: "HTML",
            title: "Semantic Structure",
            description: "Building accessible page sections with clear content hierarchy and clean markup."
        },
        {
            category: "CSS",
            title: "Responsive Styling",
            description: "Creating layouts that adapt smoothly across desktop, tablet, and mobile screens."
        },
        {
            category: "JavaScript",
            title: "Interactive UI",
            description: "Using arrays, objects, and DOM methods to render content and add behavior."
        }
    ],
    projects: [
        {
            type: "Class Project",
            title: "Portfolio Landing Page",
            description:
                "A polished one-page portfolio with layered backgrounds, responsive cards, and dynamic content rendering using JavaScript.",
            tags: ["HTML", "CSS", "JavaScript"]
        },
        {
            type: "Practice Work",
            title: "Array Exercises",
            description:
                "JavaScript practice focused on arrays, sorting, slicing, joining strings, and displaying information in the browser.",
            tags: ["Arrays", "Logic", "Browser Output"]
        },
        {
            type: "UI Exploration",
            title: "Student Dashboard Concept",
            description:
                "A concept layout for organizing subjects, assignments, and deadlines in a clear visual interface.",
            tags: ["Layout", "Cards", "Planning"]
        },
        {
            type: "Next Goal",
            title: "Interactive Portfolio Upgrade",
            description:
                "A future version of this site with a contact form, filtered projects, and stronger personal branding.",
            tags: ["Future Plan", "UX", "JavaScript"]
        }
    ],
    timeline: [
        {
            period: "2026",
            title: "Building Strong Front-End Foundations",
            description: "Practicing core web technologies and turning assignments into portfolio-ready work."
        },
        {
            period: "Current Focus",
            title: "Responsive Design and Clean Code",
            description: "Improving visual quality, layout structure, and JavaScript confidence through regular project work."
        }
    ],
    contact: {
        email: "nidamohammadali050@gmail.com",
        phone: "+92 3155063331",
        location: "Karachi, Pakistan"
    }
};

const app = document.getElementById("app");

const createStats = (stats) =>
    stats
        .map(
            (stat) => `
                <article class="stat">
                    <strong>${stat.value}</strong>
                    <p>${stat.label}</p>
                </article>
            `
        )
        .join("");

const createSkills = (skills) =>
    skills
        .map(
            (skill, index) => `
                <article class="skill-card reveal delay-${Math.min(index + 1, 4)}">
                    <span>${skill.category}</span>
                    <h3>${skill.title}</h3>
                    <p>${skill.description}</p>
                </article>
            `
        )
        .join("");

const createProjects = (projects) =>
    projects
        .map(
            (project, index) => `
                <article class="project-card reveal delay-${Math.min(index + 1, 4)}">
                    <span>${project.type}</span>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <ul class="project-tags">
                        ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
                    </ul>
                </article>
            `
        )
        .join("");

const createTimeline = (timeline) =>
    timeline
        .map(
            (item, index) => `
                <article class="timeline-item reveal delay-${Math.min(index + 1, 4)}">
                    <span>${item.period}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </article>
            `
        )
        .join("");

app.innerHTML = `
    <section class="hero">
        <article class="hero-card reveal delay-1">
            <span class="eyebrow">Creative Student Profile</span>
            <h1>${portfolioData.name}</h1>
            <h2>${portfolioData.role}</h2>
            <p>${portfolioData.intro}</p>
            <div class="hero-actions">
                <a class="button primary" href="#projects">View Projects</a>
                <a class="button secondary" href="#contact">Contact Me</a>
            </div>
        </article>

        <div class="hero-side">
            <section class="panel reveal delay-2" id="about">
                <h2>About Me</h2>
                <p>${portfolioData.about}</p>
                <div class="stat-grid">
                    ${createStats(portfolioData.stats)}
                </div>
            </section>

            <section class="panel reveal delay-3">
                <h2>Why This Portfolio Works</h2>
                <p>
                    It uses JavaScript data structures to generate portfolio sections dynamically,
                    showing both presentation skills and the assignment concepts behind the scenes.
                </p>
            </section>
        </div>
    </section>

    <section class="section" id="skills">
        <div class="section-head reveal">
            <div>
                <h2>Skills</h2>
                <p>A simple snapshot of the strengths I am developing through coursework and personal practice.</p>
            </div>
        </div>
        <div class="skills-grid">
            ${createSkills(portfolioData.skills)}
        </div>
    </section>

    <section class="section" id="projects">
        <div class="section-head reveal">
            <div>
                <h2>Featured Projects</h2>
                <p>Sample work that reflects my current level and the kind of interfaces I enjoy building.</p>
            </div>
        </div>
        <div class="projects-grid">
            ${createProjects(portfolioData.projects)}
        </div>
    </section>

    <section class="section">
        <div class="section-head reveal">
            <div>
                <h2>Journey</h2>
                <p>A quick view of where I am now and what I am actively improving next.</p>
            </div>
        </div>
        <div class="timeline">
            ${createTimeline(portfolioData.timeline)}
        </div>
    </section>

    <section class="section" id="contact">
        <div class="contact-box">
            <article class="panel reveal delay-1">
                <h2>Let's Connect</h2>
                <p>
                    I am open to class collaborations, practice projects, and opportunities to keep learning through real work.
                </p>
                <div class="contact-links">
                    <a href="mailto:${portfolioData.contact.email}">${portfolioData.contact.email}</a>
                    <a href="tel:${portfolioData.contact.phone.replace(/\s+/g, "")}">${portfolioData.contact.phone}</a>
                    <a href="#">${portfolioData.contact.location}</a>
                </div>
            </article>

           
        </div>
    </section>
`;
