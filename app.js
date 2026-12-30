(() => {
  'use strict';
  const { SITE, PLATFORMS } = window.ParanacomConfig;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
  const page = $('#page-shell');
  const liveDialog = $('#live-dialog');
  const infoDialog = $('#info-dialog');
  const heroPlayer = $('#hero-player');
  const modalPlayer = $('#modal-player');
  const heroFallback = heroPlayer.firstElementChild.cloneNode(true);
  let activeStation = 'maringa';
  let liveOpener = null;
  let infoOpener = null;
  let selectedPlatform = null;

  function safeExternal(value, allowedHosts) {
    if (!value) return null;
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      if (allowedHosts && !allowedHosts.includes(url.hostname)) return null;
      return url.href;
    } catch { return null; }
  }

  function whatsapp(message) {
    const number = String(SITE.whatsapp).replace(/\D/g, '');
    return /^\d{10,15}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
  }
  $$('[data-contact]').forEach(link => {
    const message = SITE.contactMessages[link.dataset.contact] || SITE.contactMessages.atendimento;
    const url = whatsapp(message);
    if (url) link.href = url;
  });

  function createPlayer(station) {
    const src = safeExternal(station.embed, SITE.allowedPlayerHosts);
    if (!src) return null;
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = `${station.channel || station.name} ao vivo — ${station.city}`;
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('frameborder', '0');
    return iframe;
  }

  function restoreHero() {
    heroPlayer.replaceChildren(heroFallback.cloneNode(true));
    if (reducedData || liveDialog.open) return;
    const frame = createPlayer(SITE.stations[0]);
    if (frame) heroPlayer.replaceChildren(frame);
  }

  function lockPage() {
    document.body.style.overflow = 'hidden';
    document.body.classList.add('player-is-open');
    page.inert = true;
  }
  function unlockPage() {
    if (liveDialog.open || infoDialog.open) return;
    document.body.style.overflow = '';
    document.body.classList.remove('player-is-open');
    page.inert = false;
  }
  function showDialog(dialog) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else { dialog.setAttribute('open', ''); dialog.setAttribute('aria-modal', 'true'); }
    lockPage();
  }
  function dismiss(dialog) {
    if (typeof dialog.close === 'function') dialog.close();
    else { dialog.removeAttribute('open'); dialog.dispatchEvent(new Event('close')); }
  }

  function selectStation(id, shouldFocus = false) {
    const station = SITE.stations.find(item => item.id === id) || SITE.stations[0];
    activeStation = station.id;
    $('#live-dialog-title').textContent = station.name;
    $$('.station-button').forEach(button => {
      const active = button.dataset.station === station.id;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    modalPlayer.replaceChildren();
    const iframe = createPlayer(station);
    const external = $('#external-player');
    if (iframe) {
      modalPlayer.append(iframe);
      $('#live-description').textContent = `Transmissão oficial da ${station.channel || station.name}, ${station.city}. O som e a tela cheia são controlados no player.`;
      external.href = safeExternal(station.source) || SITE.stations[0].source;
      external.hidden = false;
    } else {
      const pending = document.createElement('div');
      pending.className = 'station-pending';
      const heading = document.createElement('h3');
      heading.textContent = station.name;
      const description = document.createElement('p');
      description.textContent = 'Esta transmissão será conectada em breve. Enquanto isso, acompanhe a TV Ingá de Maringá.';
      const fallback = document.createElement('button');
      fallback.type = 'button'; fallback.className = 'button'; fallback.textContent = 'Assistir à TV Maringá';
      fallback.addEventListener('click', () => selectStation('maringa', true));
      pending.append(heading, description, fallback); modalPlayer.append(pending);
      $('#live-description').textContent = `A seleção de ${station.city} está preparada. O endereço da transmissão ainda não foi vinculado.`;
      external.hidden = true;
    }
    if (shouldFocus) $(`[data-station="${station.id}"]`).focus({ preventScroll: true });
  }

  function openLive(opener, id = activeStation) {
    if (liveDialog.open) { selectStation(id); return; }
    liveOpener = opener || document.activeElement;
    heroPlayer.replaceChildren(heroFallback.cloneNode(true));
    selectStation(id);
    showDialog(liveDialog);
    $('[data-close-live]').focus({ preventScroll: true });
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-open-live]');
    if (target) { event.preventDefault(); openLive(target); }
  });
  $('[data-close-live]').addEventListener('click', () => dismiss(liveDialog));
  liveDialog.addEventListener('close', () => {
    modalPlayer.replaceChildren();
    unlockPage(); restoreHero();
    if (liveOpener?.isConnected) liveOpener.focus({ preventScroll: true });
  });
  $$('.station-button').forEach(button => button.addEventListener('click', () => selectStation(button.dataset.station)));
  $('.station-picker').addEventListener('keydown', event => {
    const buttons = $$('.station-button');
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = buttons.length - 1;
    if (next !== undefined) { event.preventDefault(); selectStation(buttons[next].dataset.station, true); }
  });
  [liveDialog, infoDialog].forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dismiss(dialog);
  }));

  const menuToggle = $('#menu-toggle');
  const mainNav = $('#main-nav');
  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    mainNav.classList.remove('is-open');
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    mainNav.classList.toggle('is-open', !isOpen);
  });
  $$('a[href^="#"]').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    closeMenu();
    if (typeof liveDialog.showModal !== 'function') {
      if (liveDialog.open) dismiss(liveDialog);
      if (infoDialog.open) dismiss(infoDialog);
    }
  });

  function choosePlatform(id) {
    const platform = PLATFORMS.find(item => item.id === id);
    if (!platform) return;
    selectedPlatform = platform;
    $$('.wheel-segment').forEach(segment => segment.setAttribute('aria-pressed', String(segment.dataset.platform === id)));
    $('#platform-label').textContent = platform.label;
    $('#platform-heading').textContent = platform.heading;
    $('#platform-steps').replaceChildren(...platform.steps.map(text => {
      const li = document.createElement('li'); li.textContent = text; return li;
    }));
    const device = $('#platform-device');
    device.src = `assets/onde-assistir/${platform.device}`;
    device.alt = `Ilustração de acesso pelo dispositivo ${platform.label}`;
    $('#platform-action').textContent = platform.button;
    $('#platform-region').hidden = false;
    $('#platform-region').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
    $('#platform-heading').focus({ preventScroll: true });
  }
  $$('.wheel-segment').forEach(segment => {
    segment.addEventListener('click', () => choosePlatform(segment.dataset.platform));
    segment.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choosePlatform(segment.dataset.platform); }
    });
  });
  $('#platform-close').addEventListener('click', () => {
    $('#platform-region').hidden = true;
    if (selectedPlatform) $(`[data-platform="${selectedPlatform.id}"]`).focus({ preventScroll: true });
  });
  $('#platform-action').addEventListener('click', () => {
    if (!selectedPlatform) return;
    if (selectedPlatform.available) openLive($('#platform-action'), 'maringa');
    else {
      const url = whatsapp(`Olá, Paranácom! Gostaria de consultar a disponibilidade para ${selectedPlatform.label}.`);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    }
  });

  const carousel = $('#program-carousel');
  const previous = $('[data-carousel="prev"]');
  const next = $('[data-carousel="next"]');
  function updateCarousel() {
    const firstCard = $('.program-card', carousel);
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 18;
    const step = firstCard.getBoundingClientRect().width + gap;
    const start = Math.min(carousel.children.length, Math.round(carousel.scrollLeft / step) + 1);
    const shown = Math.max(1, Math.floor((carousel.clientWidth + gap + 2) / step));
    const end = Math.min(carousel.children.length, start + shown - 1);
    $('#program-count').textContent = `${start === end ? start : `${start}–${end}`} de ${carousel.children.length}`;
    previous.disabled = carousel.scrollLeft < 3;
    next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 4;
  }
  function advanceCarousel(direction) {
    carousel.scrollBy({ left: direction * (carousel.clientWidth + 18), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }
  previous.addEventListener('click', () => advanceCarousel(-1));
  next.addEventListener('click', () => advanceCarousel(1));
  carousel.addEventListener('scroll', updateCarousel, { passive: true });
  new ResizeObserver(updateCarousel).observe(carousel);
  updateCarousel();

  $$('.accordion details').forEach(item => item.addEventListener('toggle', () => {
    if (item.open) $$('.accordion details').forEach(other => { if (other !== item) other.open = false; });
  }));

  const info = {
    comercial: {
      title: 'Sua marca mais perto de cada cidade.',
      paragraphs: ['Converse com a nossa equipe sobre a região em que você quer anunciar e o público que deseja alcançar.', 'Podemos apresentar possibilidades de campanhas, formatos e projetos especiais, conforme as emissoras e os espaços disponíveis.'],
      button: 'Falar com o comercial', contact: 'comercial'
    },
    privacidade: {
      title: 'Privacidade e plataformas externas',
      paragraphs: ['Esta página não possui formulário de cadastro nem instala ferramentas próprias de análise de audiência. A seleção de cidade é mantida apenas durante a visita.', 'O player é fornecido pela JMV Stream e os conteúdos de programas abrem no site da TV Ingá. Essas plataformas podem tratar dados de navegação conforme suas próprias políticas.', 'Ao escolher falar pelo WhatsApp, você será direcionado a esse serviço. Envie somente as informações necessárias para o atendimento.']
    },
    uso: {
      title: 'Informações de acesso',
      paragraphs: ['A transmissão depende da conexão de internet e da disponibilidade do serviço da emissora. Os controles de som e tela cheia ficam no próprio player.', 'Maringá está vinculada ao player oficial da TV Ingá. As opções Londrina, Mandaguari e Paranavaí estão preparadas para receber seus endereços de transmissão.', 'A disponibilidade de aplicativos para Smart TVs varia conforme o modelo, a loja e a região. Nossa equipe pode orientar você pelo WhatsApp.']
    }
  };
  function openInfo(key, opener) {
    const content = info[key]; if (!content) return;
    infoOpener = opener || document.activeElement;
    $('#info-title').textContent = content.title;
    const nodes = content.paragraphs.map(text => { const p = document.createElement('p'); p.textContent = text; return p; });
    if (content.button) {
      const a = document.createElement('a'); a.className = 'button'; a.textContent = content.button;
      a.href = whatsapp(SITE.contactMessages[content.contact]); a.target = '_blank'; a.rel = 'noopener noreferrer'; nodes.push(a);
    }
    $('#info-content').replaceChildren(...nodes); showDialog(infoDialog); $('#info-close').focus();
  }
  $('#commercial-details').addEventListener('click', event => openInfo('comercial', event.currentTarget));
  $$('[data-info]').forEach(button => button.addEventListener('click', () => openInfo(button.dataset.info, button)));
  $('#info-close').addEventListener('click', () => dismiss(infoDialog));
  infoDialog.addEventListener('close', () => { unlockPage(); if (infoOpener?.isConnected) infoOpener.focus({ preventScroll: true }); });

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    $$('.main-nav a, .header-actions > a, .header-actions > button, .footer-main nav a, .footer-main > button, .footer-bottom p, .footer-bottom button').forEach(element => {
      element.setAttribute('data-reveal', '');
    });
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible'); observer.unobserve(entry.target);
      });
    }, { threshold: .10, rootMargin: '0px 0px -18px 0px' });
    $$('[data-reveal], [data-map-reveal]').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 65}ms`);
      observer.observe(element);
    });
  }
  const heroVideo = $('#hero-animation');
  if (!reducedMotion.matches && !reducedData) {
    heroVideo.muted = true;
    const play = heroVideo.play();
    if (play?.then) play.then(() => heroVideo.classList.add('is-playing')).catch(() => {});
  }
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) { heroVideo.pause(); document.documentElement.classList.remove('motion-ready'); }
  });
  $('#copyright-year').textContent = String(new Date().getFullYear());
  window.addEventListener('load', () => { setTimeout(restoreHero, 1050); }, { once: true });
})();
