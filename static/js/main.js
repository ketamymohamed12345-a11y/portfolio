document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation & Mobile Menu ---
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            }
        });
    });


    // --- Typing Effect ---
    const typingTexts = ["Data Analyst.", "Problem Solver.", "Lifelong Learner."];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    let isDeleting = false;
    
    const typingElement = document.querySelector('.typing-text');
    
    function type() {
        if(count === typingTexts.length) {
            count = 0; // Loop back to first text
        }
        
        currentText = typingTexts[count];
        
        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }
        
        if (typingElement) {
            typingElement.textContent = letter;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before next word
        }
        
        setTimeout(type, typeSpeed);
    }
    
    if (typingElement) {
        setTimeout(type, 1000); // Start after 1s
    }


    // --- Scroll Reveals (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            
            // If it's a skill card, animate the progress bar
            if (entry.target.classList.contains('skill-card')) {
                const bar = entry.target.querySelector('.skill-bar');
                if (bar) {
                    const progress = bar.getAttribute('data-progress');
                    // Add slight delay to let the card reveal animation start first
                    setTimeout(() => {
                        bar.style.width = progress;
                    }, 300);
                }
            }
            
            observer.unobserve(entry.target);
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });


    // --- Form Handling ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.querySelector('.btn-submit');
    const btnText = submitBtn ? submitBtn.querySelector('span') : null;
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Change button state
            if (btnText) btnText.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            try {
                const response = await fetch('/submit_contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = data.message;
                    contactForm.reset();
                } else {
                    formStatus.className = 'form-status error';
                    formStatus.textContent = data.message || 'Something went wrong. Please try again.';
                }
            } catch (error) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Network error. Please try again later.';
                console.error('Error:', error);
            } finally {
                // Restore button state
                if (btnText) btnText.textContent = 'Send Message';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.className = 'form-status';
                }, 5000);
            }
        });
    }

    // --- Interactive Demos ---
    const demoBtns = document.querySelectorAll('.demo-btn');
    const demoModal = document.getElementById('demoModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const ctx = document.getElementById('demoChart')?.getContext('2d');
    let currentChart = null;

    if (demoBtns.length > 0 && demoModal && closeModal && ctx) {
        demoBtns.forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const projectId = e.currentTarget.getAttribute('data-project');
                
                // Show Modal
                demoModal.classList.add('active');
                modalTitle.textContent = "Running Analysis Demo...";
                
                if (currentChart) {
                    currentChart.destroy();
                }
                
                try {
                    const response = await fetch(`/api/demo/${projectId}`);
                    const data = await response.json();
                    
                    modalTitle.textContent = data.title;
                    
                    if (projectId === 'sales') {
                        currentChart = new Chart(ctx, {
                            type: 'line',
                            data: {
                                labels: data.labels,
                                datasets: [{
                                    label: 'Monthly Revenue ($)',
                                    data: data.revenue,
                                    borderColor: '#00f0ff',
                                    backgroundColor: 'rgba(0, 240, 255, 0.1)',
                                    borderWidth: 2,
                                    fill: true,
                                    tension: 0.3
                                }, {
                                    label: 'Orders Placed',
                                    data: data.orders,
                                    borderColor: '#ffb800',
                                    backgroundColor: 'transparent',
                                    borderWidth: 2,
                                    yAxisID: 'y1',
                                    tension: 0.3
                                }]
                            },
                            options: {
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { labels: { color: '#f0f0f5', font: { family: 'Inter' } } }
                                },
                                scales: {
                                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a0a0b0' } },
                                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a0a0b0' } },
                                    y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#a0a0b0' } }
                                }
                            }
                        });
                    } else if (projectId === 'countries') {
                        currentChart = new Chart(ctx, {
                            type: 'bar',
                            data: {
                                labels: data.categories,
                                datasets: [{
                                    label: 'Developed Countries',
                                    data: data.developed,
                                    backgroundColor: 'rgba(0, 240, 255, 0.8)',
                                    borderColor: '#00f0ff',
                                    borderWidth: 1
                                }, {
                                    label: 'Developing Countries',
                                    data: data.developing,
                                    backgroundColor: 'rgba(255, 0, 60, 0.8)',
                                    borderColor: '#ff003c',
                                    borderWidth: 1
                                }]
                            },
                            options: {
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { labels: { color: '#f0f0f5', font: { family: 'Inter' } } }
                                },
                                scales: {
                                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a0a0b0' } },
                                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#a0a0b0' } }
                                }
                            }
                        });
                    } else if (projectId === 'segmentation') {
                        const datasets = data.clusters.map(cluster => ({
                            label: cluster.name,
                            data: cluster.data,
                            backgroundColor: cluster.color,
                            pointRadius: 8,
                            pointHoverRadius: 10
                        }));
                        
                        currentChart = new Chart(ctx, {
                            type: 'scatter',
                            data: { datasets },
                            options: {
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { labels: { color: '#f0f0f5', font: { family: 'Inter' } } }
                                },
                                scales: {
                                    x: { 
                                        title: { display: true, text: 'Spending Score', color: '#f0f0f5' },
                                        grid: { color: 'rgba(255,255,255,0.05)' }, 
                                        ticks: { color: '#a0a0b0' } 
                                    },
                                    y: { 
                                        title: { display: true, text: 'Loyalty Score', color: '#f0f0f5' },
                                        grid: { color: 'rgba(255,255,255,0.05)' }, 
                                        ticks: { color: '#a0a0b0' } 
                                    }
                                }
                            }
                        });
                    }
                } catch (err) {
                    console.error(err);
                    modalTitle.textContent = "Error executing analysis.";
                }
            });
        });

        closeModal.addEventListener('click', () => {
            demoModal.classList.remove('active');
            if (currentChart) {
                currentChart.destroy();
                currentChart = null;
            }
        });

        window.addEventListener('click', (e) => {
            if (e.target === demoModal) {
                demoModal.classList.remove('active');
                if (currentChart) {
                    currentChart.destroy();
                    currentChart = null;
                }
            }
        });
    }

    // Active Navigation Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
