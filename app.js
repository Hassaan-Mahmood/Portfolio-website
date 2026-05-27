const filterButtons = document.querySelectorAll(".btn-filter");
const filterItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = button.getAttribute('data-filter');
        potfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') == filterValue) {
                item.style.display = 'block';
            }
            else {
                item.style.display = 'none';
            };
        });
    });
});

// Navbar background changed on scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top Button visibility 
    const backToTop = document.querySelector('.back-to-top');
    if (window.scrolled > 300) {
        navbar.classList.add('active');
    } else {
        navbar.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelector('a.nav-link, .back-to-top').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if(targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement){
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});