/* ========================================
   Job Portal JavaScript
======================================== */

// Mock Job Data
const jobs = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "Google",
        location: "San Francisco, CA",
        type: "full-time",
        salary: "$120,000 - $180,000",
        category: "engineering",
        posted: "2 days ago",
        description: "We're looking for an experienced Frontend Developer to join our team. You'll work on cutting-edge web technologies and help build products used by millions of people worldwide.",
        requirements: [
            "5+ years of experience in frontend development",
            "Strong knowledge of React, TypeScript, and modern JavaScript",
            "Experience with state management libraries",
            "Excellent problem-solving skills"
        ]
    },
    {
        id: 2,
        title: "UI/UX Designer",
        company: "Apple",
        location: "Cupertino, CA",
        type: "full-time",
        salary: "$90,000 - $140,000",
        category: "design",
        posted: "1 day ago",
        description: "Join our design team to create beautiful and intuitive user interfaces for our products. You'll work closely with product managers and engineers.",
        requirements: [
            "3+ years of UI/UX design experience",
            "Proficiency in Figma and design systems",
            "Strong portfolio demonstrating design skills",
            "Understanding of user research"
        ]
    },
    {
        id: 3,
        title: "Marketing Manager",
        company: "Amazon",
        location: "Seattle, WA",
        type: "full-time",
        salary: "$85,000 - $120,000",
        category: "marketing",
        posted: "3 days ago",
        description: "We're seeking a creative Marketing Manager to develop and execute marketing strategies across multiple channels.",
        requirements: [
            "5+ years of marketing experience",
            "Experience with digital marketing",
            "Strong analytical skills",
            "Excellent communication skills"
        ]
    },
    {
        id: 4,
        title: "Backend Engineer",
        company: "Microsoft",
        location: "Remote",
        type: "remote",
        salary: "$110,000 - $160,000",
        category: "engineering",
        posted: "5 days ago",
        description: "Work on scalable backend systems and APIs. You'll be part of a team building cloud-native applications.",
        requirements: [
            "4+ years of backend development",
            "Experience with Node.js, Python, or Go",
            "Knowledge of cloud platforms",
            "Database design skills"
        ]
    },
    {
        id: 5,
        title: "Sales Representative",
        company: "Salesforce",
        location: "New York, NY",
        type: "full-time",
        salary: "$60,000 - $100,000",
        category: "sales",
        posted: "1 week ago",
        description: "Join our sales team to help businesses transform their operations with our solutions.",
        requirements: [
            "2+ years of B2B sales experience",
            "Strong interpersonal skills",
            "Experience with CRM tools",
            "Target-driven mindset"
        ]
    },
    {
        id: 6,
        title: "Financial Analyst",
        company: "Goldman Sachs",
        location: "New York, NY",
        type: "full-time",
        salary: "$95,000 - $130,000",
        category: "finance",
        posted: "4 days ago",
        description: "We're looking for a Financial Analyst to provide financial planning and analysis support.",
        requirements: [
            "3+ years in financial analysis",
            "Strong Excel and modeling skills",
            "CFA or MBA preferred",
            "Detail-oriented"
        ]
    },
    {
        id: 7,
        title: "Product Manager",
        company: "Meta",
        location: "Menlo Park, CA",
        type: "full-time",
        salary: "$130,000 - $200,000",
        category: "engineering",
        posted: "6 days ago",
        description: "Lead product strategy and development for our family of apps. Work with engineering and design teams.",
        requirements: [
            "5+ years of product management",
            "Technical background preferred",
            "Strong analytical skills",
            "Excellent leadership abilities"
        ]
    },
    {
        id: 8,
        title: "Part-time Graphic Designer",
        company: "Spotify",
        location: "Remote",
        type: "part-time",
        salary: "$40,000 - $60,000",
        category: "design",
        posted: "3 days ago",
        description: "Create visual content for marketing campaigns and brand materials on a part-time basis.",
        requirements: [
            "2+ years of graphic design experience",
            "Proficiency in Adobe Creative Suite",
            "Strong typography skills",
            "Can work 20 hours/week"
        ]
    },
    {
        id: 9,
        title: "DevOps Engineer",
        company: "Netflix",
        location: "Los Angeles, CA",
        type: "full-time",
        salary: "$130,000 - $190,000",
        category: "it",
        posted: "1 week ago",
        description: "Build and maintain CI/CD pipelines and cloud infrastructure. Help us deliver content globally.",
        requirements: [
            "4+ years of DevOps experience",
            "Experience with AWS, Kubernetes",
            "Strong scripting skills",
            "Knowledge of infrastructure as code"
        ]
    },
    {
        id: 10,
        title: "Contract HR Specialist",
        company: "LinkedIn",
        location: "Sunnyvale, CA",
        type: "contract",
        salary: "$50,000 - $70,000",
        category: "hr",
        posted: "2 weeks ago",
        description: "Support HR operations on a contractual basis for 6 months. Handle employee relations and onboarding.",
        requirements: [
            "3+ years of HR experience",
            "Strong communication skills",
            "HR certification preferred",
            "Experience with HRIS systems"
        ]
    },
    {
        id: 11,
        title: "Data Scientist",
        company: "Netflix",
        location: "Los Angeles, CA",
        type: "full-time",
        salary: "$140,000 - $200,000",
        category: "it",
        posted: "5 days ago",
        description: "Apply machine learning and analytics to improve our recommendation systems and user experience.",
        requirements: [
            "MS/PhD in Computer Science, Statistics, or related field",
            "Experience with ML frameworks",
            "Strong Python skills",
            "Experience with large-scale data"
        ]
    },
    {
        id: 12,
        title: "Content Writer",
        company: "Medium",
        location: "Remote",
        type: "remote",
        salary: "$50,000 - $80,000",
        category: "marketing",
        posted: "1 day ago",
        description: "Write engaging content for our platform and marketing materials. Help tell stories that matter.",
        requirements: [
            "2+ years of content writing",
            "Strong portfolio",
            "SEO knowledge",
            "Excellent research skills"
        ]
    }
];

// DOM Elements
const jobsGrid = document.getElementById('jobsGrid');
const searchInput = document.getElementById('searchInput');
const locationInput = document.getElementById('locationInput');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const resultCount = document.getElementById('resultCount');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const modal = document.getElementById('jobModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const applicationModal = document.getElementById('applicationModal');
const applicationModalClose = document.getElementById('applicationModalClose');
const applicationForm = document.getElementById('applicationForm');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuOverlay = document.createElement('div');
const header = document.querySelector('.header');

// State
let displayedJobs = 6;
let currentFilter = 'all';
let searchQuery = '';
let locationQuery = '';
let categoryQuery = '';
let selectedJob = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderJobs();
    setupEventListeners();
    setupMobileMenu();
    setupHeaderScroll();
});

// Render Jobs
function renderJobs() {
    const filteredJobs = filterJobs();
    const jobsToDisplay = filteredJobs.slice(0, displayedJobs);
    
    jobsGrid.innerHTML = jobsToDisplay.map(job => createJobCard(job)).join('');
    
    resultCount.textContent = `Showing ${jobsToDisplay.length} of ${filteredJobs.length} jobs`;
    
    // Show/hide load more button
    if (filteredJobs.length <= displayedJobs) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Create Job Card HTML
function createJobCard(job) {
    const companyInitial = job.company.charAt(0).toUpperCase();
    
    return `
        <div class="job-card" data-job-id="${job.id}">
            <div class="job-card-header">
                <div class="job-company-logo">${companyInitial}</div>
                <div class="job-info">
                    <h3>${job.title}</h3>
                    <p class="job-company">${job.company}</p>
                </div>
            </div>
            <div class="job-card-body">
                <div class="job-details">
                    <div class="job-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${job.location}</span>
                    </div>
                    <div class="job-detail">
                        <i class="fas fa-clock"></i>
                        <span>${job.posted}</span>
                    </div>
                </div>
            </div>
            <div class="job-card-footer">
                <span class="job-type ${job.type}">${formatJobType(job.type)}</span>
                <span class="job-salary">${job.salary}</span>
            </div>
        </div>
    `;
}

// Format Job Type
function formatJobType(type) {
    const types = {
        'full-time': 'Full Time',
        'part-time': 'Part Time',
        'remote': 'Remote',
        'contract': 'Contract'
    };
    return types[type] || type;
}

// Filter Jobs
function filterJobs() {
    return jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             job.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesLocation = job.location.toLowerCase().includes(locationQuery.toLowerCase());
        
        const matchesCategory = categoryQuery === '' || job.category === categoryQuery;
        
        const matchesType = currentFilter === 'all' || job.type === currentFilter;
        
        return matchesSearch && matchesLocation && matchesCategory && matchesType;
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Search
    searchBtn.addEventListener('click', () => {
        searchQuery = searchInput.value;
        locationQuery = locationInput.value;
        categoryQuery = categorySelect.value;
        displayedJobs = 6;
        renderJobs();
    });

    // Enter key search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.type;
            displayedJobs = 6;
            renderJobs();
        });
    });

    // Load more
    loadMoreBtn.addEventListener('click', () => {
        displayedJobs += 6;
        renderJobs();
    });

    // Job card click
    jobsGrid.addEventListener('click', (e) => {
        const jobCard = e.target.closest('.job-card');
        if (jobCard) {
            const jobId = parseInt(jobCard.dataset.jobId);
            openJobModal(jobId);
        }
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

    // Application modal close
    applicationModalClose.addEventListener('click', closeApplicationModal);
    applicationModal.querySelector('.modal-overlay').addEventListener('click', closeApplicationModal);

    // Application form submit
    applicationForm.addEventListener('submit', handleApplicationSubmit);

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully!');
    });

    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed successfully!');
    });

    // Category card click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            categorySelect.value = category;
            searchBtn.click();
            document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Open Job Modal
function openJobModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    selectedJob = job;
    const companyInitial = job.company.charAt(0).toUpperCase();

    modalBody.innerHTML = `
        <div class="job-detail-header">
            <div class="job-detail-logo">${companyInitial}</div>
            <div class="job-detail-title">
                <h2>${job.title}</h2>
                <p>${job.company} • ${job.location}</p>
                <div class="job-detail-tags">
                    <span class="job-type ${job.type}">${formatJobType(job.type)}</span>
                    <span class="job-posted">${job.posted}</span>
                </div>
            </div>
        </div>
        <div class="job-detail-body">
            <h3>Job Description</h3>
            <p>${job.description}</p>
            
            <h3>Requirements</h3>
            <ul class="job-detail-list">
                ${job.requirements.map(req => `<li><i class="fas fa-check"></i> ${req}</li>`).join('')}
            </ul>
            
            <div class="job-detail-footer">
                <span class="job-detail-salary">${job.salary}</span>
                <button class="btn btn-primary" id="applyNowBtn">Apply Now</button>
            </div>
        </div>
    `;

    document.getElementById('applyNowBtn').addEventListener('click', () => {
        closeModal();
        openApplicationModal();
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Application Modal
function openApplicationModal() {
    applicationModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Application Modal
function closeApplicationModal() {
    applicationModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Application Submit
function handleApplicationSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('appName').value;
    const email = document.getElementById('appEmail').value;
    const phone = document.getElementById('appPhone').value;
    const linkedin = document.getElementById('appLinkedIn').value;
    const coverLetter = document.getElementById('appCoverLetter').value;

    // Simple validation
    if (!name || !email) {
        showToast('Please fill in required fields!');
        return;
    }

    // Show success message
    closeApplicationModal();
    showToast(`Application submitted successfully! We'll contact ${email} soon.`);
    
    // Reset form
    applicationForm.reset();
}

// Show Toast
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Setup Mobile Menu
function setupMobileMenu() {
    document.body.appendChild(mobileMenuOverlay);
    mobileMenuOverlay.className = 'mobile-menu-overlay';
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
    });
    
    mobileMenuOverlay.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
    });
    
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });
    });
}

// Setup Header Scroll Effect
function setupHeaderScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});
