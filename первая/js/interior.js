document.addEventListener('DOMContentLoaded', function() {
  const items = document.querySelectorAll('.gallery-item');
  let currentIndex = 0;

  items.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';

    setTimeout(() => {
      item.style.transition = 'all 0.6s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, index * 200);
  });
  
  const zoomOverlay = document.createElement('div');
  zoomOverlay.className = 'zoom-overlay';
  const zoomImage = document.createElement('img');
  zoomImage.className = 'zoom-image';
  zoomOverlay.appendChild(zoomImage);
  document.body.appendChild(zoomOverlay);

  items.forEach((item, index) => {
    const img = item.querySelector('img');

    item.addEventListener('click', function(e) {
      e.stopPropagation();
      zoomImage.src = img.src;
      zoomImage.alt = img.alt;
      zoomOverlay.classList.add('active');

      item.style.transform = 'scale(0.95)';
      setTimeout(() => {
        item.style.transform = 'scale(1)';
      }, 150);
    });
  });

  zoomOverlay.addEventListener('click', function() {
    zoomOverlay.classList.remove('active');
  });

  document.addEventListener('keydown', function(e) {
    items.forEach(item => item.classList.remove('active'));

    switch(e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        break;
      case 'ArrowRight':
        e.preventDefault();
        currentIndex = (currentIndex + 1) % items.length;
        break;
      case 'Escape':
        zoomOverlay.classList.remove('active');
        return;
      default:
        return;
    }

    items[currentIndex].classList.add('active');
    items[currentIndex].scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    items.forEach((item, index) => {
      const distance = Math.abs(index - currentIndex);
      const scale = 1 - (distance * 0.1);
      item.style.transform = `scale(${scale})`;
    });
  });

  document.addEventListener('mousemove', function(e) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    items.forEach((item, index) => {
      const moveX = (x - 0.5) * 20 * (index % 3 - 1);
      const moveY = (y - 0.5) * 20 * (index % 3 - 1);
      item.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.95)`;
    });
  });
});
