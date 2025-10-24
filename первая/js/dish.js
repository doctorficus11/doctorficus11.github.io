document.addEventListener('DOMContentLoaded', function() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dishCards = document.querySelectorAll('.dish-card');
  const addToCartBtns = document.querySelectorAll('.add-to-cart');
  const cartNotification = document.querySelector('.cart-notification');
  const cartMessage = document.querySelector('.cart-message');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      dishCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.classList.add('visible');
        } else {
          card.classList.add('hidden');
          card.classList.remove('visible');
        }
      });

      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });

  addToCartBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const dishCard = this.closest('.dish-card');
      const dishName = dishCard.querySelector('h3').textContent;
      const price = dishCard.querySelector('.price').textContent;

      this.textContent = 'Added!';
      this.style.background = '#45a049';

      dishCard.style.transform = 'scale(0.95)';
      setTimeout(() => {
        dishCard.style.transform = 'scale(1)';
      }, 200);

      cartMessage.textContent = `${dishName} added to cart! ${price}`;
      cartNotification.classList.add('show');

      setTimeout(() => {
        cartNotification.classList.remove('show');
        this.textContent = 'Add to Cart';
        this.style.background = '#4CAF50';
      }, 2000);

      createParticles(e.clientX, e.clientY);
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key >= '1' && e.key <= '4') {
      const index = parseInt(e.key) - 1;
      if (filterBtns[index]) {
        filterBtns[index].click();

        filterBtns.forEach((btn, i) => {
          if (i === index) {
            btn.classList.add('bounce');
            setTimeout(() => btn.classList.remove('bounce'), 600);
          }
        });
      }
    }

    if (e.key === 'a' || e.key === 'A') {
      const visibleCards = document.querySelectorAll('.dish-card:not(.hidden)');
      if (visibleCards.length > 0) {
        const randomCard = visibleCards[Math.floor(Math.random() * visibleCards.length)];
        const addBtn = randomCard.querySelector('.add-to-cart');
        addBtn.click();
      }
    }
  });

  document.addEventListener('mousemove', function(e) {
    dishCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const angleY = (x - centerX) / 25;
      const angleX = (centerY - y) / 25;

      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1, 1, 1)`;
    });
  });

  document.addEventListener('mouseleave', function() {
    dishCards.forEach(card => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  function createParticles(x, y) {
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.width = '6px';
      particle.style.height = '6px';
      particle.style.background = '#4CAF50';
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '1000';

      const angle = (i / 8) * Math.PI * 2;
      const velocity = 2 + Math.random() * 2;

      document.body.appendChild(particle);

      const animation = particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * 50}px, ${Math.sin(angle) * 50}px) scale(0)`, opacity: 0 }
      ], {
        duration: 600,
        easing: 'ease-out'
      });

      animation.onfinish = () => particle.remove();
    }
  }

  dishCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';

    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 200);
  });
});
