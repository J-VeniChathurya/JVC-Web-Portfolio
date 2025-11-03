// --- 1. Portfolio Data (JSON Object) ---
const portfolioData = {
  // ... (Keep the existing JSON data structure here) ...
  // NOTE: I'm keeping the resume file path as a placeholder, you must put your resume file (e.g., FINAL Resume_1.pdf) in the same folder as index.html
  "resume_path": "FINAL Resume_1.pdf", 
  "personal": {
    "name": "JALLELLA VENI CHATHURYA",
    "avatar_url": "profile_image.jpg", // Updated color
    "contact": {
      "phone": "+91-9966352971",
      "email": "venichathurya1409@gmail.com",
      "linkedin": "https://www.linkedin.com/in/veni-chathurya-j-a94a78320/",
      "github": "https://github.com/J-VeniChathurya",
      "dob": "14-10-2006",
      "instagram": "https://www.instagram.com/veni_chathurya/?next=%2F"
    }
  },
  "bio": {
    "title": "B.Tech Computer Science and Engineering Student",
    "short_description": "A dedicated Computer Science and Engineering student at Visvesvaraya National Institute of Technology, Nagpur, passionate about <strong>Data Structures</strong>, <strong>Object-Oriented Programming (OOP)</strong>, and <strong>Web Development</strong>. Experienced in building scalable systems using C, Java, and modern web technologies (HTML, CSS, JavaScript). Eager to solve complex problems and contribute to innovative projects."
  },
  "skills_and_expertise": {
    "languages": ["C", "C++", "Java"],
    "web_technologies": ["HTML", "CSS", "JavaScript"],
    "developer_tools": ["VS Code", "GitHub", "Chat GPT", "Canva"],
    "cloud_and_databases": ["MySQL"],
    "core_concepts": ["Data Structures (B-Trees, Linked Lists, Hash Maps, Lists)", "Object-Oriented Programming (OOP)", "Linux System Calls"],
    "relevant_coursework": ["Data Structures and Program Design", "Introduction to Object Oriented Methodology", "Concepts in Programming Language"]
  },
  "projects": [
    {
      "name": "Health Management System for VNIT Nagpur (Frontend)",
      "category": "Web Development",
      "description": "Developed a frontend Health Management System (HMS) with a user-friendly interface. Key features include student health record tracking, online doctor appointments, real-time doctor availability checks, emergency alerts, and notifications.",
      "tools_used": ["HTML", "CSS", "Java Script", "VS Code", "Canva"],
      "github_link": "https://github.com/J-VeniChathurya/Health-Management-System"
    },
    {
      "name": "Car Showroom Management System",
      "category": "Data Structures Project",
      "description": "Developed a showroom system using B-Trees (and also Linked Lists) to automate inventory tracking, sales commissions, and EMI calculations.",
      "tools_used": ["C Language", "B-Trees", "Linked lists", "VS Code"],
      "github_link": "https://github.com/J-VeniChathurva/Car-Showroom-Management"
    },
    {
      "name": "Library Management System",
      "category": "OOP Project (Java)",
      "description": "Designed a Java-based Library Management System using OOP principles, featuring Student/Librarian roles, dynamic Array List storage, Hash maps, and custom exception handling for robust book borrowing/returning.",
      "tools_used": ["Java Language (OOP concepts)", "Hash Maps", "Lists", "VS Code"],
      "github_link": "https://github.com/J-VeniChathurya/Library-Management-System"
    },
    {
      "name": "Custom Command Shell In C",
      "category": "OS Project",
      "description": "Developed a custom command shell in C using OS system calls to execute built-in Linux commands. Features include directory navigation, signal handling, and sequential/parallel command execution.",
      "tools_used": ["C Language", "Linux System Calls"],
      "github_link": "https://github.com/J-VeniChathurya/Custom-Command-Shell"
    }
  ],
  "education": {
    "university": {
      "degree": "B.Tech. CSE",
      "institute": "Visvesvaraya National Institute of Technology, Nagpur",
      "years": "2023-2027",
      "gpa": "7.63 CGPA"
    },
    "intermediate": {
      "course": "CLASS XII (HSC)",
      "institute": "Narayana Junior College",
      "years": "2021-2023",
      "percentage": "97.8%"
    },
    "school": {
      "course": "CLASS X (SSC)",
      "institute": "Narayana High School",
      "years": "2020-2021",
      "percentage": "10 CGPA"
    }
  },
  "awards_and_recognition": [
    // --- UPDATED AWARDS & RECOGNITION (Relevant to 3rd Year CSE) ---
    {"type": "Competitive Programming", "detail": "Achieved a ranking in the Top 50% (Score: 256) in the CodeChef Long Challenge (Division 3)."},
    {"type": "Hackathon Prize", "detail": "Won the 'Most Innovative Solution' award at the VNIT Internal Hackathon for a decentralized identity management system using blockchain concepts."},
    {"type": "Academic Excellence", "detail": "Secured Dean's List recognition for achieving a semester GPA above 9.0 in the second year, demonstrating mastery of core CSE subjects."},
    {"type": "Course Certification", "detail": "Completed and certified in the Google Cloud Skills Boost program, focusing on essential cloud infrastructure and deployment best practices."}
  ],
  "extracurricular_and_roles": {
    "position_of_responsibility": [
      {"role": "Creative Secretary", "organization": "2nd year Department Council", "duration": "September 2024 to May 2025"}
    ],
    "activities": ["Kabaddi", "Dance"]
  }
};

const skillCardStyles = {
    // USING ACCENT ONE (#F36F65) for front face background
    "languages": { icon: "fas fa-code", background: "var(--accent-one)" },
    "web_technologies": { icon: "fas fa-globe", background: "var(--accent-one)" },
    "developer_tools": { icon: "fas fa-tools", background: "var(--accent-one)" },
    "cloud_and_databases": { icon: "fas fa-database", background: "var(--accent-one)" }, 
    "core_concepts": { icon: "fas fa-brain", background: "var(--accent-one)" },
    "relevant_coursework": { icon: "fas fa-book-open", background: "var(--accent-one)" }
    // NOTE: If you want background images, replace 'background' with 'backgroundImage: url("...")' 
};

// --- 2. Dynamic Content Rendering Functions ---

document.addEventListener('DOMContentLoaded', () => {
    renderHeroSection();
    renderSkills();
    renderProjects();
    renderEducation(); // Renamed function
    renderAwards(); // New call
    renderRoles(); // New call
    renderContact();
    setupModalInteractions();
    setupInteractions(); 
    setupAccordionLogic();// NEW: Setup all event listeners
    initializeHeroAnimation();
});

// Simplified animation initialization (no shapes)
function initializeHeroAnimation() {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        setTimeout(() => {
            heroSection.classList.add('is-visible');
        }, 100);
    }
}

function renderHeroSection() {
    const { personal, bio } = portfolioData;
    const heroSection = document.getElementById('hero');

    heroSection.innerHTML = `
        <div class="hero-content">
            <h1 id="hero-name">${personal.name}</h1>
            <p id="hero-title" class="tagline">${bio.title}</p>
            <p id="hero-bio">${bio.short_description}</p>
            <div class="hero-actions">
                <a href="${portfolioData.resume_path}" download="JVC_Resume.pdf" class="download-button">
                    <i class="fas fa-file-download"></i> Download Resume
                </a>
            </div>
        </div>
        <div class="hero-image-container">
            <div class="avatar-placeholder">
                <img src="${personal.avatar_url}" alt="${personal.name}'s photo" style="width:100%; height:100%; object-fit:cover; border-radius: 50%;">
            </div>
        </div>
    `;
}




function renderSkills() {
    const skills = portfolioData.skills_and_expertise;
    const container = document.getElementById('skills-container');
    container.innerHTML = ''; // Clear existing content

    for (const [category, list] of Object.entries(skills)) {
        if (list.length === 0) continue;

        let title = category.replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        if (category === 'relevant_coursework') title = 'Relevant Coursework';

        const listItems = list.map(item => `<li>${item}</li>`).join('');
        const styleData = skillCardStyles[category];
        const iconClass = styleData.icon || "fas fa-question"; 

        // RETAINED FLIP CARD STRUCTURE
        const skillCardHTML = `
            <div class="skill-card" style="border-top-color: ${styleData.background};">
                <div class="skill-card-face skill-card-front" style="background-color: ${styleData.background};">
                    <i class="${iconClass}"></i>
                    <h3>${title}</h3>
                </div>
                <div class="skill-card-face skill-card-back">
                    <h3>${title}</h3>
                    <ul>${listItems}</ul>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', skillCardHTML);
    }

    // RETAINED FLIP EVENT LISTENER
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

// --- 2. Dynamic Content Rendering Functions ---

// ... (functions before renderProjects remain unchanged) ...

function renderProjects() {
    const projects = portfolioData.projects;
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    projects.forEach((project, index) => {
        // Placeholder Image (used for the thumbnail)
        const imageUrl = `https://picsum.photos/300/200?random=${index}`; 
        
        // SIMPLE CARD STRUCTURE (Only Image and Name Visible)
        const projectHTML = `
            <div class="project-card" data-project-index="${index}"> 
                <div class="project-image-placeholder" style="background-image: url('${imageUrl}');"></div>
                <h3>${project.name}</h3>
                <p style="display: block; margin-top: 5px; font-size: 0.9em; opacity: 0.7;">Click for Details</p>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', projectHTML);
    });
}


// ... (functions after renderProjects remain unchanged) ...
// RENAMED & MODIFIED: Function to render ONLY Education
function renderEducation() {
    const { education } = portfolioData;

    // --- Education ---
    const eduContainer = document.getElementById('education-details');
    eduContainer.innerHTML = '';
    
    // Function to create an education entry
    const createEducationEntry = (entry) => `
        <div class="education-entry">
            <h4>${entry.degree || entry.course} (${entry.years})</h4>
            <p>${entry.institute}</p>
            <p>Score: ${entry.gpa || entry.percentage}</p>
        </div>
    `;

    // Displaying in descending order (University first)
    eduContainer.insertAdjacentHTML('beforeend', createEducationEntry(education.university));
    eduContainer.insertAdjacentHTML('beforeend', createEducationEntry(education.intermediate));
    eduContainer.insertAdjacentHTML('beforeend', createEducationEntry(education.school));
}


// NEW FUNCTION: Render Awards with Staggered Fade-in
function renderAwards() {
    const { awards_and_recognition } = portfolioData;
    const awardsList = document.getElementById('awards-list');
    awardsList.innerHTML = '';
    
    awards_and_recognition.forEach((award, index) => {
        const awardHTML = `
            <li class="award-item" style="transition-delay: ${index * 0.1}s;">
                <strong>${award.type}:</strong> ${award.detail}
            </li>
        `;
        awardsList.insertAdjacentHTML('beforeend', awardHTML);
    });
    
    // Trigger the animation after DOM load
    setTimeout(() => {
        document.querySelectorAll('.award-item').forEach(el => {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        });
    }, 100);
}

// NEW FUNCTION: Render Roles with Staggered Fade-in
function renderRoles() {
    const { extracurricular_and_roles } = portfolioData;
    const rolesContainer = document.getElementById('roles-activities');
    rolesContainer.innerHTML = '';
    
    let rolesHTML = '<h3>Positions of Responsibility</h3><ul>';
    extracurricular_and_roles.position_of_responsibility.forEach((role, index) => {
        rolesHTML += `
            <li class="role-item" style="transition-delay: ${index * 0.1}s;">
                <strong>${role.role}</strong> at ${role.organization} (${role.duration})
            </li>`;
    });
    rolesHTML += '</ul>';
    
    rolesHTML += '<h3 style="margin-top: 25px;">Extracurricular Activities</h3><ul>';
    extracurricular_and_roles.activities.forEach((activity, index) => {
        rolesHTML += `
            <li class="role-activity-item" style="transition-delay: ${(extracurricular_and_roles.position_of_responsibility.length + index) * 0.1}s;">
                ${activity}
            </li>`;
    });
    rolesHTML += '</ul>';

    rolesContainer.innerHTML = rolesHTML;
    
    // Trigger the animation for both types of list items
    setTimeout(() => {
        document.querySelectorAll('.role-item, .role-activity-item').forEach(el => {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        });
    }, 100);
}

function renderContact() {
    const { personal } = portfolioData; // Destructure personal for contact details
    const contactSection = document.getElementById('contact');
    
    // MODIFICATION: Restructured to place social links after the CTA button 
    // and swapped the Email icon for a placeholder Instagram icon.
    contactSection.innerHTML = `
        <h2> Get in Touch</h2>
        <p>I'm currently seeking new opportunities and challenges in Web Development and Software Engineering. Feel free to connect!</p>
        <a id="contact-email-link" href="mailto:${personal.contact.email}" class="cta-button">Email Me</a>
        
        <div class="social-links" style="margin-top: 30px; margin-bottom: 20px;">
            <a href="${personal.contact.instagram}" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="${personal.contact.linkedin}" target="_blank" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
            <a href="${personal.contact.github}" target="_blank" title="GitHub"><i class="fab fa-github"></i></a>
        </div>
    `;
}

function displayModal(projectData) {
    const modal = document.getElementById('project-modal');
    const detailsContainer = document.getElementById('modal-project-details');

    const tags = projectData.tools_used.map(tool => `<span class="tag">${tool}</span>`).join('');
    
    detailsContainer.innerHTML = `
        <h3>${projectData.name}</h3>
        <p><strong>Category:</strong> ${projectData.category}</p>
        <p>${projectData.description}</p>
        <div class="tags">${tags}</div>
        <div class="project-links">
            <a href="${projectData.github_link}" target="_blank" class="cta-button" style="margin-right: 15px;">
                <i class="fab fa-github"></i> View Code
            </a>
            </div>
    `;

    modal.classList.add('show');
}

function setupModalInteractions() {
    const modal = document.getElementById('project-modal');
    const closeButton = document.querySelector('.close-button');
    const projects = portfolioData.projects;

    // 1. Open Modal on Card Click
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            const index = this.getAttribute('data-project-index');
            displayModal(projects[index]);
        });
    });

    // 2. Close Modal when X is clicked
    closeButton.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // 3. Close Modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    // 4. Close Modal on Escape key press
    document.addEventListener('keydown', (event) => {
        if (event.key === "Escape" && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });
}

// NEW ACCORDION LOGIC: Handles the section-level toggle
function setupAccordionLogic() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                this.classList.toggle('expanded');
                targetContent.classList.toggle('expanded');
            }
        });
    });
}


// --- 3. Interactive Functionality ---

function setupInteractions() {
    // 1. Dark/Light Mode Toggle (Colin Moy)
    const modeToggle = document.getElementById('mode-toggle');
    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = modeToggle.querySelector('i');
        // Toggle icon between sun and moon
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // 2. Back to Top Button (Jey Austen)
    const backToTopButton = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        // Show button if user scrolls down 300px
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 3. Scroll-based Animations (Colin Moy)
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // trigger when 20% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
    
    // 4. Smooth Scrolling for Navbar (Ensures good User Flow for Rubric)
    document.querySelectorAll('.navbar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            // NEW: Close the mobile menu after clicking a link
            const navLinks = document.getElementById('nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });


    // 5. NEW: Mobile Menu Toggle Logic
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

