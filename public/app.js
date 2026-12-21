(() => {
  const cfg = window.GIFT_CONFIG || {};

  // ---- DOM References ----
  const page1 = document.getElementById('page-1');
  const page2 = document.getElementById('page-2');
  const page3 = document.getElementById('page-3');

  const heroStage3d = document.getElementById('hero-stage-3d');
  const heroCard3d = document.getElementById('hero-card-3d');
  const heroImg = document.getElementById('hero-img');
  const heroBadge = document.getElementById('hero-badge');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const passwordPrompt = document.getElementById('password-prompt');
  const unlockForm = document.getElementById('unlock-form');
  const passwordInput = document.getElementById('password-input');
  const unlockBtnText = document.getElementById('unlock-btn-text');
  const toggleVisibilityBtn = document.getElementById('toggle-visibility');
  const passwordError = document.getElementById('password-error');
  const lockCard = document.querySelector('.lock-card');

  const audio = document.getElementById('bg-audio');
  const songTitle = document.getElementById('song-title');
  const songSubtitle = document.getElementById('song-subtitle');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const vinylDisc = document.getElementById('vinyl-disc');
  const equalizer = document.getElementById('equalizer');
  const audioSeek = document.getElementById('audio-seek');
  const timeCurrent = document.getElementById('time-current');
  const timeDuration = document.getElementById('time-duration');
  const audioTapBanner = document.getElementById('audio-tap-banner');

  const miniMusicBtn = document.getElementById('mini-music-btn');
  const miniDisc = document.getElementById('mini-disc');
  const miniMusicLabel = document.getElementById('mini-music-label');

  const albumTitle = document.getElementById('album-title');
  const albumSubtitle = document.getElementById('album-subtitle');
  const coverflowStage = document.getElementById('coverflow-stage');
  const cfPrev = document.getElementById('cf-prev');
  const cfNext = document.getElementById('cf-next');
  const cfDots = document.getElementById('cf-dots');
  const albumGrid = document.getElementById('album-grid');
  const goToPage3Btn = document.getElementById('go-to-page3-btn');
  const nextPageBtnText = document.getElementById('next-page-btn-text');

  const letterStage3d = document.getElementById('letter-stage-3d');
  const letterCard3d = document.getElementById('letter-card-3d');
  const letterBadge = document.getElementById('letter-badge');
  const letterTitle = document.getElementById('letter-title');
  const typewriterBody = document.getElementById('typewriter-body');
  const letterSignature = document.getElementById('letter-signature');
  const skipTypewriterBtn = document.getElementById('skip-typewriter-btn');
  const replayTypewriterBtn = document.getElementById('replay-typewriter-btn');
  const spawnHeartsBtn = document.getElementById('spawn-hearts-btn');
  const finalSurpriseBtn = document.getElementById('final-surprise-btn');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const backToAlbumBtn = document.getElementById('back-to-album-btn');
  const heartBubblesLayer = document.getElementById('heart-bubbles-layer');
  const heartForegroundLayer = document.getElementById('heart-foreground-layer');

  const countdownEyebrow = document.getElementById('countdown-eyebrow');
  const countdownTitle = document.getElementById('countdown-title');
  const countdownGrid = document.getElementById('countdown-grid');
  const countdownSubtitle = document.getElementById('countdown-subtitle');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  const cakeStage = document.getElementById('cake-stage');
  const blowCandlesBtn = document.getElementById('blow-candles-btn');
  const relightCandlesBtn = document.getElementById('relight-candles-btn');
  const cakeWishCard = document.getElementById('cake-wish-card');
  const cakeWishTitle = document.getElementById('cake-wish-title');
  const cakeWishText = document.getElementById('cake-wish-text');

  const surprisesEyebrow = document.getElementById('surprises-eyebrow');
  const surprisesTitle = document.getElementById('surprises-title');
  const surprisesSubtitle = document.getElementById('surprises-subtitle');
  const giftReasons = document.getElementById('gift-reasons');
  const giftCoupon = document.getElementById('gift-coupon');
  const giftFireworks = document.getElementById('gift-fireworks');
  const reasonsTitle = document.getElementById('reasons-title');
  const reasonsList = document.getElementById('reasons-list');
  const couponCode = document.getElementById('coupon-code');
  const couponTitle = document.getElementById('coupon-title');
  const couponText = document.getElementById('coupon-text');
  const couponNote = document.getElementById('coupon-note');

  const finalModal = document.getElementById('final-modal');
  const finalModalClose = document.getElementById('final-modal-close');
  const finalModalTitle = document.getElementById('final-modal-title');
  const finalModalSubtitle = document.getElementById('final-modal-subtitle');
  const finalFireworksAgain = document.getElementById('final-fireworks-again');
  const surpriseToast = document.getElementById('surprise-toast');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const photos = Array.isArray(cfg.photos) ? cfg.photos : [];
  let currentLightboxIndex = 0;
  let coverflowIndex = 0;

  // ---- Config Hydration ----
  function applyConfig() {
    if (cfg.heroImage) heroImg.src = cfg.heroImage;
    if (heroBadge && cfg.heroBadge) heroBadge.textContent = cfg.heroBadge;
    if (cfg.heroTitle) heroTitle.textContent = cfg.heroTitle;
    if (cfg.heroSubtitle) heroSubtitle.textContent = cfg.heroSubtitle;
    if (cfg.passwordPrompt) passwordPrompt.textContent = cfg.passwordPrompt;
    if (cfg.passwordPlaceholder) passwordInput.placeholder = cfg.passwordPlaceholder;
    if (cfg.passwordButton) unlockBtnText.textContent = cfg.passwordButton;

    if (cfg.song) {
      songTitle.textContent = cfg.song.title || '';
      songSubtitle.textContent = cfg.song.subtitle || '';
      audio.src = cfg.song.src || './audio/song.wav';
    }

    if (cfg.albumTitle) albumTitle.textContent = cfg.albumTitle;
    if (cfg.albumSubtitle) albumSubtitle.textContent = cfg.albumSubtitle;
    if (cfg.nextPageButtonText) nextPageBtnText.textContent = cfg.nextPageButtonText;

    if (cfg.countdown) {
      if (countdownEyebrow && cfg.countdown.eyebrow) countdownEyebrow.textContent = cfg.countdown.eyebrow;
      if (countdownTitle && cfg.countdown.titleBefore) countdownTitle.textContent = cfg.countdown.titleBefore;
    }

    if (cfg.surprises) {
      const s = cfg.surprises;
      if (surprisesEyebrow && s.eyebrow) surprisesEyebrow.textContent = s.eyebrow;
      if (surprisesTitle && s.title) surprisesTitle.textContent = s.title;
      if (surprisesSubtitle && s.subtitle) surprisesSubtitle.textContent = s.subtitle;
      if (blowCandlesBtn && s.cakeButton) blowCandlesBtn.textContent = s.cakeButton;
      if (cakeWishTitle && s.cakeWishTitle) cakeWishTitle.textContent = s.cakeWishTitle;
      if (cakeWishText && s.cakeWishText) cakeWishText.textContent = s.cakeWishText;
      if (reasonsTitle && s.reasonsTitle) reasonsTitle.textContent = s.reasonsTitle;
      if (reasonsList && Array.isArray(s.reasons)) {
        reasonsList.innerHTML = '';
        s.reasons.forEach((reason) => {
          const li = document.createElement('li');
          li.textContent = reason;
          reasonsList.appendChild(li);
        });
      }
      if (couponCode && s.couponCode) couponCode.textContent = s.couponCode;
      if (couponTitle && s.couponTitle) couponTitle.textContent = s.couponTitle;
      if (couponText && s.couponText) couponText.textContent = s.couponText;
      if (couponNote && s.couponNote) couponNote.textContent = s.couponNote;
    }

    if (cfg.letter) {
      if (cfg.letter.badge) letterBadge.textContent = cfg.letter.badge;
      if (cfg.letter.title) letterTitle.textContent = cfg.letter.title;
      if (cfg.letter.signature) letterSignature.textContent = cfg.letter.signature;
      if (finalSurpriseBtn && cfg.letter.finalSurpriseButton) {
        finalSurpriseBtn.textContent = cfg.letter.finalSurpriseButton;
      }
      if (finalModalTitle && cfg.letter.finalSurpriseTitle) {
        finalModalTitle.textContent = cfg.letter.finalSurpriseTitle;
      }
      if (finalModalSubtitle && cfg.letter.finalSurpriseSubtitle) {
        finalModalSubtitle.textContent = cfg.letter.finalSurpriseSubtitle;
      }
    }

    renderCoverflow();
    renderAlbumGrid();
  }

  // ---- Interactive 3D Pointer Tilt Helper ----
  function attach3DTilt(container, target, maxTilt = 10, shineTarget = null) {
    if (!container || !target) return;

    container.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.target.closest('button, input, a')) {
        target.style.transform = '';
        return;
      }
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - ny) * maxTilt * 2;
      const ry = (nx - 0.5) * maxTilt * 2;
      target.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (shineTarget) {
        shineTarget.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        shineTarget.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      }
    });

    container.addEventListener('pointerleave', () => {
      target.style.transform = '';
    });
  }

  attach3DTilt(heroStage3d, heroCard3d, 6, lockCard);
  attach3DTilt(letterStage3d, letterCard3d, 4, letterCard3d);

  // ---- 3D Coverflow Stage ----
  let cfSlides = [];
  let cfDotButtons = [];

  function renderCoverflow() {
    coverflowStage.innerHTML = '';
    cfDots.innerHTML = '';
    cfSlides = [];
    cfDotButtons = [];

    photos.forEach((photo, idx) => {
      const slide = document.createElement('div');
      slide.className = 'cf-slide';
      slide.setAttribute('role', 'button');
      slide.setAttribute('aria-label', photo.caption || `صورة ${idx + 1}`);

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption || '';
      slide.appendChild(img);

      if (photo.caption) {
        const cap = document.createElement('div');
        cap.className = 'cf-slide__caption';
        cap.textContent = photo.caption;
        slide.appendChild(cap);
      }

      slide.addEventListener('click', () => {
        if (idx === coverflowIndex) {
          openLightbox(idx);
        } else {
          setCoverflowIndex(idx);
        }
      });

      coverflowStage.appendChild(slide);
      cfSlides.push(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cf-dot';
      dot.setAttribute('aria-label', `صورة ${idx + 1}`);
      dot.addEventListener('click', () => setCoverflowIndex(idx));
      cfDots.appendChild(dot);
      cfDotButtons.push(dot);
    });

    updateCoverflowLayout();
  }

  function setCoverflowIndex(nextIdx) {
    if (!photos.length) return;
    coverflowIndex = (nextIdx + photos.length) % photos.length;
    updateCoverflowLayout();
  }

  function updateCoverflowLayout() {
    const total = cfSlides.length;
    if (!total) return;
    const isNarrow = window.innerWidth < 560;
    const spread = isNarrow ? 115 : 175;

    cfSlides.forEach((slide, idx) => {
      let offset = idx - coverflowIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const tx = offset * spread;
      const tz = -abs * 145;
      const ry = Math.max(-48, Math.min(48, -offset * 34));
      const scale = Math.max(0.65, 1 - abs * 0.14);

      slide.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
      slide.style.zIndex = String(20 - abs);
      slide.style.opacity = abs > 2 ? '0' : String(Math.max(0.35, 1 - abs * 0.25));
      slide.style.filter = abs === 0 ? 'brightness(1)' : 'brightness(0.7)';
      slide.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      slide.classList.toggle('is-center', abs === 0);
    });

    cfDotButtons.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === coverflowIndex);
    });
  }

  cfPrev.addEventListener('click', () => {
    setCoverflowIndex(coverflowIndex - 1);
    restartCoverflowAutoRotate();
  });
  cfNext.addEventListener('click', () => {
    setCoverflowIndex(coverflowIndex + 1);
    restartCoverflowAutoRotate();
  });
  window.addEventListener('resize', updateCoverflowLayout);

  // Gentle auto-rotation for the 3D coverflow on Page 2
  let cfAutoTimer = null;
  function startCoverflowAutoRotate() {
    stopCoverflowAutoRotate();
    cfAutoTimer = setInterval(() => {
      if (!page2.hidden && lightbox.hidden && photos.length > 1) {
        setCoverflowIndex(coverflowIndex + 1);
      }
    }, 3600);
  }
  function stopCoverflowAutoRotate() {
    if (cfAutoTimer) {
      clearInterval(cfAutoTimer);
      cfAutoTimer = null;
    }
  }
  function restartCoverflowAutoRotate() {
    if (!page2.hidden) startCoverflowAutoRotate();
  }

  // Touch swipe on 3D coverflow
  let cfTouchX = null;
  coverflowStage.addEventListener('touchstart', (e) => {
    cfTouchX = e.touches[0].clientX;
  }, { passive: true });
  coverflowStage.addEventListener('touchend', (e) => {
    if (cfTouchX === null) return;
    const dx = e.changedTouches[0].clientX - cfTouchX;
    cfTouchX = null;
    if (Math.abs(dx) > 36) {
      setCoverflowIndex(coverflowIndex + (dx < 0 ? 1 : -1));
      restartCoverflowAutoRotate();
    }
  });

  // ---- 3D Tilt Photo Album Grid (All 8 Photos) ----
  function renderAlbumGrid() {
    albumGrid.innerHTML = '';
    photos.forEach((photo, index) => {
      const card = document.createElement('article');
      card.className = 'photo-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', photo.caption || `صورة ${index + 1}`);

      const glare = document.createElement('div');
      glare.className = 'photo-card__glare';
      card.appendChild(glare);

      const frame = document.createElement('div');
      frame.className = 'photo-frame';

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption || 'صورة عيد الميلاد';
      img.loading = 'lazy';
      frame.appendChild(img);

      if (photo.tag) {
        const tag = document.createElement('span');
        tag.className = 'photo-tag';
        tag.textContent = photo.tag;
        frame.appendChild(tag);
      }

      card.appendChild(frame);

      if (photo.caption) {
        const cap = document.createElement('p');
        cap.className = 'photo-caption';
        cap.textContent = photo.caption;
        card.appendChild(cap);
      }

      // 3D Tilt on pointer move
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        const rx = (0.5 - ny) * 16;
        const ry = (nx - 0.5) * 16;
        card.style.transform = `perspective(900px) translateY(-8px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
        card.style.setProperty('--px', `${(nx * 100).toFixed(1)}%`);
        card.style.setProperty('--py', `${(ny * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });

      card.addEventListener('click', () => openLightbox(index));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      albumGrid.appendChild(card);
    });
  }

  function revealAlbumCards() {
    const cards = albumGrid.querySelectorAll('.photo-card');
    cards.forEach((card, i) => {
      setTimeout(() => card.classList.add('visible'), 90 + i * 95);
    });
    updateCoverflowLayout();
  }

  // ---- Lightbox ----
  function openLightbox(index) {
    if (!photos.length) return;
    currentLightboxIndex = (index + photos.length) % photos.length;
    const item = photos[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || '';
    lightboxCaption.textContent = item.caption || '';
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
  lightboxNext.addEventListener('click', () => openLightbox(currentLightboxIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex - 1);
    if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex + 1);
  });

  // ---- Page Transitions ----
  function switchPage(fromPage, toPage, onShown) {
    fromPage.classList.add('page--leaving');
    setTimeout(() => {
      fromPage.classList.remove('page--active', 'page--leaving');
      fromPage.hidden = true;

      toPage.hidden = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          toPage.classList.add('page--active');
          if (typeof onShown === 'function') onShown();
        });
      });
    }, 450);
  }

  // ---- Audio Player ----
  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function syncAudioUI(isPlaying) {
    iconPlay.hidden = isPlaying;
    iconPause.hidden = !isPlaying;
    vinylDisc.classList.toggle('spinning', isPlaying);
    equalizer.classList.toggle('playing', isPlaying);
    miniDisc.classList.toggle('spinning', isPlaying);
    miniMusicLabel.textContent = isPlaying ? 'الموسيقى شغالة' : 'تشغيل الموسيقى';
    if (isPlaying) {
      audioTapBanner.hidden = true;
    }
  }

  function startAudioWithFade() {
    audio.volume = 0.05;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          syncAudioUI(true);
          let vol = 0.05;
          const fadeTimer = setInterval(() => {
            vol = Math.min(1, vol + 0.08);
            audio.volume = vol;
            if (vol >= 1) clearInterval(fadeTimer);
          }, 80);
        })
        .catch(() => {
          syncAudioUI(false);
          audioTapBanner.hidden = false;
        });
    }
  }

  function toggleAudio() {
    if (audio.paused) {
      audio.play().then(() => syncAudioUI(true)).catch(() => {});
    } else {
      audio.pause();
      syncAudioUI(false);
    }
  }

  playPauseBtn.addEventListener('click', toggleAudio);
  miniMusicBtn.addEventListener('click', toggleAudio);
  audioTapBanner.addEventListener('click', () => {
    audio.play().then(() => syncAudioUI(true)).catch(() => {});
  });

  audio.addEventListener('loadedmetadata', () => {
    timeDuration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    timeCurrent.textContent = formatTime(audio.currentTime);
    audioSeek.value = String((audio.currentTime / audio.duration) * 100);
  });

  audio.addEventListener('play', () => syncAudioUI(true));
  audio.addEventListener('pause', () => syncAudioUI(false));

  audioSeek.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(audioSeek.value) / 100) * audio.duration;
  });

  // ---- Password Unlock (Page 1 -> Page 2) ----
  toggleVisibilityBtn.addEventListener('click', () => {
    passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.focus();
  });

  passwordInput.addEventListener('input', () => {
    passwordError.textContent = '';
  });

  unlockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim();
    const expected = String(cfg.password || '22122008').trim();

    if (entered === expected) {
      passwordError.textContent = '';
      startAudioWithFade();
      launchConfetti();
      switchPage(page1, page2, () => {
        revealAlbumCards();
        startCoverflowAutoRotate();
        startCountdown();
      });
    } else {
      passwordError.textContent = cfg.passwordError || 'Oops! Wrong password... try again 💕';
      lockCard.classList.remove('shake');
      void lockCard.offsetWidth;
      lockCard.classList.add('shake');
      passwordInput.focus();
      passwordInput.select();
    }
  });

  // ---- Page 2 <-> Page 3 Navigation ----
  goToPage3Btn.addEventListener('click', () => {
    stopCoverflowAutoRotate();
    switchPage(page2, page3, () => {
      startHeartBubbles();
      startTypewriter();
    });
  });

  backToAlbumBtn.addEventListener('click', () => {
    stopTypewriter();
    stopHeartBubbles();
    switchPage(page3, page2, () => {
      revealAlbumCards();
      startCoverflowAutoRotate();
    });
  });

  // ---- Page 3: Moving Interactive Heart Bubbles ----
  let bubbleInterval = null;
  const heartIcons = ['💖', '💗', '💕', '💓', '❤️', '💘'];

  function createHeartBubble(opts = {}) {
    const {
      burstX = null,
      startBottomPx = -100,
      foreground = false
    } = opts;

    const bubble = document.createElement('div');
    bubble.className = foreground ? 'heart-bubble heart-bubble--fg' : 'heart-bubble';

    const size = foreground ? (34 + Math.random() * 24) : (48 + Math.random() * 46);
    const leftPct = burstX !== null ? burstX : (3 + Math.random() * 90);
    const dur = 7.5 + Math.random() * 5.5;
    const sway1 = `${(Math.random() - 0.5) * 75}px`;
    const sway2 = `${(Math.random() - 0.5) * 95}px`;
    const sway3 = `${(Math.random() - 0.5) * 65}px`;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${leftPct}%`;
    bubble.style.bottom = `${startBottomPx}px`;
    bubble.style.setProperty('--size', `${size}px`);
    bubble.style.setProperty('--dur', `${dur}s`);
    bubble.style.setProperty('--sway-1', sway1);
    bubble.style.setProperty('--sway-2', sway2);
    bubble.style.setProperty('--sway-3', sway3);

    const inner = document.createElement('span');
    inner.className = 'heart-bubble__inner';
    inner.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
    bubble.appendChild(inner);

    if (!foreground) {
      bubble.addEventListener('click', (e) => {
        const rect = bubble.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        spawnPopHearts(cx, cy);
        bubble.remove();
      });
    }

    const hostLayer = foreground && heartForegroundLayer ? heartForegroundLayer : heartBubblesLayer;
    hostLayer.appendChild(bubble);
    setTimeout(() => {
      if (bubble.parentNode) bubble.remove();
    }, dur * 1000 + 300);
  }

  function spawnPopHearts(cx, cy) {
    for (let i = 0; i < 8; i++) {
      const h = document.createElement('span');
      h.className = 'mini-pop-heart';
      h.textContent = heartIcons[i % heartIcons.length];
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const dist = 36 + Math.random() * 48;
      h.style.left = `${cx}px`;
      h.style.top = `${cy}px`;
      h.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      h.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 880);
    }
  }

  function startHeartBubbles() {
    heartBubblesLayer.classList.add('active');
    stopHeartBubbles(false);
    // Immediately pre-seed bubbles across the screen so hearts are visible right away
    for (let i = 0; i < 12; i++) {
      const startY = Math.round((window.innerHeight * 0.08) + Math.random() * (window.innerHeight * 0.65));
      createHeartBubble({ startBottomPx: startY, foreground: i % 4 === 0 });
    }
    bubbleInterval = setInterval(() => {
      if (!page3.hidden) {
        createHeartBubble({ foreground: Math.random() < 0.25 });
      }
    }, 480);
  }

  function stopHeartBubbles(hideLayer = true) {
    if (bubbleInterval) {
      clearInterval(bubbleInterval);
      bubbleInterval = null;
    }
    if (hideLayer) {
      heartBubblesLayer.classList.remove('active');
      heartBubblesLayer.innerHTML = '';
      if (heartForegroundLayer) heartForegroundLayer.innerHTML = '';
    }
  }

  spawnHeartsBtn.addEventListener('click', () => {
    for (let i = 0; i < 14; i++) {
      setTimeout(() => createHeartBubble({
        burstX: 6 + Math.random() * 88,
        foreground: i % 3 === 0
      }), i * 65);
    }
  });

  // ---- Page 3: Realistic Typewriter Engine ----
  let typewriterTimer = null;
  let typewriterDone = false;

  function stopTypewriter() {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
  }

  function renderFullLetter() {
    stopTypewriter();
    typewriterDone = true;
    const paragraphs = cfg.letter?.paragraphs || [];
    typewriterBody.innerHTML = '';
    paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.className = 'typewriter-paragraph';
      p.textContent = text;
      typewriterBody.appendChild(p);
    });
    letterSignature.classList.add('visible');
    skipTypewriterBtn.hidden = true;
    replayTypewriterBtn.hidden = false;
    if (finalSurpriseBtn) finalSurpriseBtn.hidden = false;
  }

  function startTypewriter() {
    stopTypewriter();
    typewriterDone = false;
    typewriterBody.innerHTML = '';
    letterSignature.classList.remove('visible');
    skipTypewriterBtn.hidden = false;
    replayTypewriterBtn.hidden = true;
    if (finalSurpriseBtn) finalSurpriseBtn.hidden = true;

    const paragraphs = cfg.letter?.paragraphs || [];
    if (!paragraphs.length) return;

    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.setAttribute('aria-hidden', 'true');

    let pIndex = 0;
    let cIndex = 0;
    let currentP = document.createElement('p');
    currentP.className = 'typewriter-paragraph';
    let textNode = document.createTextNode('');
    currentP.appendChild(textNode);
    currentP.appendChild(cursor);
    typewriterBody.appendChild(currentP);

    function step() {
      if (typewriterDone) return;

      const fullText = paragraphs[pIndex];
      if (cIndex < fullText.length) {
        const ch = fullText.charAt(cIndex);
        textNode.nodeValue += ch;
        cIndex += 1;

        let delay = 36 + Math.random() * 24;
        if (ch === '،' || ch === ',') delay = 210;
        else if (ch === '.' || ch === '!' || ch === '؟') delay = 350;
        else if (ch === ' ') delay = 42;

        typewriterTimer = setTimeout(step, delay);
      } else {
        pIndex += 1;
        if (pIndex < paragraphs.length) {
          cIndex = 0;
          currentP = document.createElement('p');
          currentP.className = 'typewriter-paragraph';
          textNode = document.createTextNode('');
          currentP.appendChild(textNode);
          currentP.appendChild(cursor);
          typewriterBody.appendChild(currentP);
          typewriterTimer = setTimeout(step, 440);
        } else {
          typewriterDone = true;
          setTimeout(() => {
            cursor.remove();
            letterSignature.classList.add('visible');
            skipTypewriterBtn.hidden = true;
            replayTypewriterBtn.hidden = false;
            if (finalSurpriseBtn) finalSurpriseBtn.hidden = false;
          }, 420);
        }
      }
    }

    typewriterTimer = setTimeout(step, 420);
  }

  skipTypewriterBtn.addEventListener('click', renderFullLetter);
  replayTypewriterBtn.addEventListener('click', startTypewriter);

  // ---- Ambient Sparkles Canvas ----
  function initAmbientSparkles() {
    const canvas = document.getElementById('ambient-canvas');
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.2,
      vy: -(0.16 + Math.random() * 0.36),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.22 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.025;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 217, 152, ${twinkle})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ---- Confetti Celebration ----
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const colors = ['#f3d598', '#ea8da4', '#fff3d6', '#d8ac5c', '#f8c2d0'];

    const pieces = Array.from({ length: 95 }, () => ({
      x: width / 2 + (Math.random() - 0.5) * 160,
      y: height * 0.55,
      vx: (Math.random() - 0.5) * 12,
      vy: -(5 + Math.random() * 10),
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 0.008;
        if (p.life > 0 && p.y < height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      }
      if (alive) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }
    draw();
  }

  applyConfig();
  initAmbientSparkles();

  // ---- Toast Helper ----
  let toastTimer = null;
  function showToast(msg) {
    if (!surpriseToast) return;
    surpriseToast.textContent = msg;
    surpriseToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      surpriseToast.hidden = true;
    }, 3400);
  }

  // ---- Soft Musical Chime (separate Web Audio, won't interrupt song) ----
  function playSparkleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const t = ctx.currentTime + i * 0.08;
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
      });
      setTimeout(() => ctx.close().catch(() => {}), 900);
    } catch (_) {
      // Ignore Web Audio errors on restricted devices
    }
  }

  // ---- Multi-burst Fireworks Celebration ----
  let fwAnimId = null;
  let fwTimers = [];
  function launchFireworks() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    if (fwAnimId) cancelAnimationFrame(fwAnimId);
    fwTimers.forEach((id) => clearTimeout(id));
    fwTimers = [];

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const colors = ['#fff3c4', '#ffd06b', '#ff8fb1', '#ff5d8f', '#f8d2ff', '#ffffff'];
    const particles = [];

    function spawnBurst(cx, cy, count = 46) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 2.6 + Math.random() * 5.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 2 + Math.random() * 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: 0.011 + Math.random() * 0.01
        });
      }
    }

    const burstPoints = [
      [width * 0.28, height * 0.3],
      [width * 0.72, height * 0.26],
      [width * 0.5, height * 0.42],
      [width * 0.36, height * 0.5],
      [width * 0.66, height * 0.48]
    ];

    burstPoints.forEach(([x, y], idx) => {
      fwTimers.push(setTimeout(() => spawnBurst(x, y, 42), idx * 240));
    });

    let running = true;
    function frame() {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07;
        p.vx *= 0.985;
        p.life -= p.decay;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();
        }
      }
      if (alive || running) {
        fwAnimId = requestAnimationFrame(frame);
      } else {
        fwAnimId = null;
        ctx.clearRect(0, 0, width, height);
      }
    }
    fwTimers.push(setTimeout(() => { running = false; }, burstPoints.length * 240 + 120));
    frame();
  }

  // ---- Sweet 18 Birthday Countdown ----
  let countdownInterval = null;
  function updateCountdown() {
    if (!countdownTitle || !countdownGrid) return;
    const month = Number(cfg.birthdayMonth || 12) - 1;
    const day = Number(cfg.birthdayDay || 22);
    const now = new Date();

    const isToday = now.getMonth() === month && now.getDate() === day;
    if (isToday) {
      countdownTitle.textContent = cfg.countdown?.titleToday || 'النهارده عيد ميلادك يا جنجون! 🎉👑';
      countdownGrid.hidden = true;
      if (countdownSubtitle) {
        countdownSubtitle.textContent = cfg.countdown?.subtitleToday || 'كل سنة وإنتي منورة الدنيا 💖';
        countdownSubtitle.hidden = false;
      }
      return;
    }

    let target = new Date(now.getFullYear(), month, day, 0, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target = new Date(now.getFullYear() + 1, month, day, 0, 0, 0);
    }

    const diff = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    countdownGrid.hidden = false;
    if (countdownSubtitle) countdownSubtitle.hidden = true;
    countdownTitle.textContent = cfg.countdown?.titleBefore || 'فاضل على عيد ميلادك يا جنجون...';
    if (cdDays) cdDays.textContent = String(days).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(mins).padStart(2, '0');
    if (cdSecs) cdSecs.textContent = String(secs).padStart(2, '0');
  }

  function startCountdown() {
    updateCountdown();
    if (!countdownInterval) {
      countdownInterval = setInterval(updateCountdown, 1000);
    }
  }

  // ---- Interactive Birthday Cake & Candles ----
  let candlesBlown = false;
  function blowOutCandles() {
    if (!cakeStage || candlesBlown) return;
    candlesBlown = true;
    cakeStage.classList.add('is-blown');
    if (cakeWishCard) cakeWishCard.hidden = false;
    if (blowCandlesBtn) blowCandlesBtn.hidden = true;
    playSparkleChime();
    launchFireworks();
    showToast('أمنيتك وصلت يا جنجون 🌟💖');
  }

  function relightCandles() {
    if (!cakeStage) return;
    candlesBlown = false;
    cakeStage.classList.remove('is-blown');
    if (cakeWishCard) cakeWishCard.hidden = true;
    if (blowCandlesBtn) blowCandlesBtn.hidden = false;
  }

  if (cakeStage) {
    cakeStage.addEventListener('click', blowOutCandles);
    cakeStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        blowOutCandles();
      }
    });
  }
  if (blowCandlesBtn) blowCandlesBtn.addEventListener('click', blowOutCandles);
  if (relightCandlesBtn) relightCandlesBtn.addEventListener('click', relightCandles);

  // ---- Mystery Gift Boxes ----
  function bindGiftToggle(el, toastMsg) {
    if (!el) return;
    const toggle = () => {
      const opening = !el.classList.contains('is-open');
      el.classList.toggle('is-open');
      el.setAttribute('aria-expanded', String(opening));
      if (opening) {
        playSparkleChime();
        launchConfetti();
        showToast(toastMsg);
      }
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  }

  bindGiftToggle(giftReasons, 'دي مجرد شوية حاجات صغيرة فيكي يا جنجون 💖');
  bindGiftToggle(giftCoupon, 'مبروك عليكي التذكرة الذهبية يا جنجون 🎟️✨');

  if (giftFireworks) {
    const celebrate = () => {
      playSparkleChime();
      launchFireworks();
      showToast(cfg.surprises?.fireworksText || 'كل سنة وإنتي طيبة يا جنجون 🎆💖');
    };
    giftFireworks.addEventListener('click', celebrate);
    giftFireworks.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        celebrate();
      }
    });
  }

  // ---- Page 3: Wax Seal Easter Egg + Final Surprise Modal ----
  if (waxSealBtn) {
    waxSealBtn.addEventListener('click', () => {
      playSparkleChime();
      const rect = waxSealBtn.getBoundingClientRect();
      spawnPopHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
      showToast('إنتي أجمل صدفة وأحلى جنجون في الدنيا 💕');
    });
  }

  function openFinalModal() {
    if (!finalModal) return;
    finalModal.hidden = false;
    playSparkleChime();
    launchFireworks();
  }

  function closeFinalModal() {
    if (!finalModal) return;
    finalModal.hidden = true;
  }

  if (finalSurpriseBtn) finalSurpriseBtn.addEventListener('click', openFinalModal);
  if (finalModalClose) finalModalClose.addEventListener('click', closeFinalModal);
  if (finalModal) {
    finalModal.addEventListener('click', (e) => {
      if (e.target === finalModal) closeFinalModal();
    });
  }
  if (finalFireworksAgain) {
    finalFireworksAgain.addEventListener('click', () => {
      playSparkleChime();
      launchFireworks();
      showToast('عيد ميلاد سعيد يا جنجون 🎉👑');
    });
  }
})();
