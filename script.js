document.addEventListener('DOMContentLoaded', () => {
    
    const header = document.querySelector('.header');
    const menuBtn = document.querySelector('.menu-btn');
    const navbar = document.querySelector('.navbar');

    const navLinks = document.querySelectorAll('.navbar a'); 
    const progressBar = document.getElementById('progress-bar');
    

    const contactModal = document.getElementById('contact-modal');
    const contactForm = document.getElementById('contact-form');
    const openContactDesktop = document.getElementById('open-contact-desktop');
    const openContactMobile = document.getElementById('open-contact-mobile');
    const closeContactModal = document.getElementById('close-contact-modal');
    const formStatus = document.getElementById('form-status');


    const headerHeight = header.offsetHeight;
    
    function openModal(e) {
        e.preventDefault();
        if (navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            menuBtn.querySelector('i').classList.remove('fa-times');
            menuBtn.querySelector('i').classList.add('fa-bars');
        }
        contactForm.reset(); 
        formStatus.style.display = 'none';
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }

    function closeModal() {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    
    if (openContactDesktop) openContactDesktop.addEventListener('click', openModal);
    if (openContactMobile) openContactMobile.addEventListener('click', openModal);
    if (closeContactModal) closeContactModal.addEventListener('click', closeModal);
    
    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) closeModal(); 
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            formStatus.style.display = 'none';

            await new Promise(resolve => setTimeout(resolve, 1500)); 

            formStatus.textContent = "Message simulated and sent successfully! (No data was saved).";
            formStatus.classList.remove('error');
            formStatus.classList.add('success');
            contactForm.reset(); 

           
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
            formStatus.style.display = 'block';
        });
    }


    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    
    document.querySelectorAll('.navbar a.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    function handleScroll() {
        const pageYOffset = window.scrollY;
        
       
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (pageYOffset / scrollHeight) * 100;
        if(progressBar) progressBar.style.width = `${scrolled}%`;

    
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            
            const sectionTop = section.offsetTop - header.offsetHeight - 100; 
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        
        document.querySelectorAll('.navbar a.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          
            if (anchor.classList.contains('nav-link') || anchor.getAttribute('href') === '#project') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - header.offsetHeight, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});