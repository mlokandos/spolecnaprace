const introScreen = document.getElementById('intro-screen');
    const introTitle = introScreen.querySelector('h1');
    const introSubtitle = introScreen.querySelector('p');
    const mainContent = document.querySelector('main');

    gsap.timeline()
      .to(introTitle, {opacity: 1, y: 0, duration: 1.3, ease: "power3.out"})
      .to(introSubtitle, {opacity: 1, y: 0, duration: 1, ease: "power3.out"}, "-=0.7")
      .to(introScreen, {opacity: 0, duration: 1, delay: 2})
      .set(introScreen, {display: 'none'})
      .to(mainContent, {opacity: 1, y: 0, duration: 1, ease: "power3.out"});


    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const activeHeader = document.querySelector('.accordion-header.active');
        if(activeHeader && activeHeader !== header) {
          activeHeader.classList.remove('active');
          activeHeader.nextElementSibling.style.maxHeight = null;
        }

        header.classList.toggle('active');
        const content = header.nextElementSibling;
        if(header.classList.contains('active')) {
          content.style.maxHeight = content.scrollHeight + 'px';
        } else {
          content.style.maxHeight = null;
        }
      });
    });