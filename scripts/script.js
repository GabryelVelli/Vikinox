 const burger = document.getElementById('burger');
    const nav = document.getElementById('primary-nav');
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });