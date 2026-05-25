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