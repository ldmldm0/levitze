/* ==========================================================================
   LEVITZE — B2B Industrial Marketing
   Interactive Landing + Proactive Scroll-Aware n8n Chatbot Widget
   ========================================================================== */

(() => {
  'use strict';

  const WEBHOOK_URL = 'https://b2b-n8n.c4adol.easypanel.host/webhook/levitze-chatbot';
  const DWELL_MS = 2000;
  const SESSION_ID_KEY = 'levitze_chat_session_id';
  const SHOWN_SECTIONS_KEY = 'levitze_proactive_shown_v1';

  /* ------------------------------------------------------------------------
     1. SECTION METADATA, PROACTIVE MESSAGES & QUICK REPLIES
     ------------------------------------------------------------------------ */
  const SECTION_META = {
    inicio: {
      label: 'Inicio',
      proactive:
        '¡Hola! Soy el asistente IA de Levitze. Ayudamos a proveedores industriales B2B a generar demanda en México y Latinoamérica. ¿Qué solución o producto industrial comercializas?',
      quickReplies: [
        'Quiero generar leads industriales',
        '¿Qué servicios ofrece Levitze?',
        'Vendo a plantas en México'
      ]
    },
    servicios: {
      label: 'Servicios',
      proactive: null,
      quickReplies: [
        'Prospekta B2B',
        'Agentes de IA 24/7',
        'Videos corporativos con IA',
        'Presencia en México Industry'
      ]
    },
    prospekta: {
      label: 'Prospekta B2B',
      proactive:
        'Veo que estás explorando **Prospekta B2B**. ¿Cuál es tu mercado objetivo o qué tipo de plantas y tomadores de decisión buscas prospectar en México o LATAM?',
      quickReplies: [
        'Busco contactos en sector automotriz',
        '¿Qué datos incluyen las bases B2B?',
        'Quiero una muestra de Prospekta'
      ]
    },
    agentes: {
      label: 'Agentes de IA',
      proactive:
        'En **Agentes de IA & Automatización** creamos chatbots web, agentes de voz y flujos que califican prospectos 24/7. ¿Te gustaría automatizar la atención o el seguimiento de tus leads?',
      quickReplies: [
        'Necesito un chatbot para mi web',
        'Me interesan agentes de voz con IA',
        '¿Se conectan con mi CRM?'
      ]
    },
    videos: {
      label: 'Videos con IA',
      proactive:
        '¿Buscas producción audiovisual o **videos corporativos y de producto con IA** para mostrar tu maquinaria o soluciones técnicas en español e inglés?',
      quickReplies: [
        'Video de producto industrial con IA',
        '¿Cuánto tarda la producción?',
        'Cotizar paquete de videos B2B'
      ]
    },
    contenidos: {
      label: 'Contenidos & Medios',
      proactive:
        'En **Desarrollo de Contenidos & Medios** redactamos artículos técnicos, brochures y campañas B2B para ingenieros y compradores. ¿Buscas posicionamiento de marca o generación de demanda?',
      quickReplies: [
        'Artículos técnicos y copywriting',
        'Contenido bilingüe ES/EN',
        'Estrategia editorial B2B'
      ]
    },
    'mexico-industry': {
      label: 'México Industry',
      proactive:
        '¿Buscas pauta, cobertura editorial o presencia en el directorio de **México Industry** para llegar directamente a directivos del sector manufacturero?',
      quickReplies: [
        'Quiero el Media Kit de México Industry',
        'Presencia en directorio industrial',
        'Campañas de visibilidad manufacturera'
      ]
    },
    contacto: {
      label: 'Contacto',
      proactive: null,
      quickReplies: [
        'Agendar diagnóstico comercial',
        'Cotizar programa integral B2B',
        'Hablar con un asesor'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. INTERACTIVE CONTENT DATA (PROSPEKTA & VIDEOS IA)
     ------------------------------------------------------------------------ */
  const PROSPEKTA_DATA = {
    automotriz: [
      {
        company: 'Planta Tier-1 Ensamble de Tren Motriz · Monterrey, NL',
        roles: 'Dir. de Operaciones · Gerente de Ingeniería · Compras Indirectas',
        status: 'Verificado · 98%'
      },
      {
        company: 'Estampado y Soldadura Automotriz · Silao, GTO',
        roles: 'Gerente de Mantenimiento · Jefe de Automatización · Plant Manager',
        status: 'Verificado · 97%'
      },
      {
        company: 'Sistemas Eléctricos y Arneses · Saltillo, COAH',
        roles: 'Compras Técnicas · Ingeniería de Procesos · Calidad',
        status: 'Verificado · 99%'
      }
    ],
    aeroespacial: [
      {
        company: 'Maquinado CNC de Precisión Aeroespacial · Querétaro, QRO',
        roles: 'Director de Planta · Ingeniería de Manufactura · Supply Chain',
        status: 'Verificado · 98%'
      },
      {
        company: 'Componentes Compuestos y Turbinas · Chihuahua, CHIH',
        roles: 'Gerente de Producción · Mantenimiento Industrial · Compras CapEx',
        status: 'Verificado · 96%'
      },
      {
        company: 'Ensamble Aeronáutico y Aviónica · Mexicali, BC',
        roles: 'VP Operaciones · Líder de Mejora Continua · Adquisiciones',
        status: 'Verificado · 99%'
      }
    ],
    electronica: [
      {
        company: 'Manufactura EMS y Tarjetas SMT · Guadalajara, JAL',
        roles: 'Gerente de Pruebas · Ingeniería de Equipos · Sourcing Manager',
        status: 'Verificado · 98%'
      },
      {
        company: 'Ensamble de Electrónica de Potencia · Tijuana, BC',
        roles: 'Director de Ingeniería · Compras Técnicas · Facilities',
        status: 'Verificado · 97%'
      },
      {
        company: 'Sensores y Control Industrial · Reynosa, TAMPS',
        roles: 'Plant Manager · Automatización · Compras MRO',
        status: 'Verificado · 98%'
      }
    ],
    alimentos: [
      {
        company: 'Planta Procesadora y Empaque Automatizado · Toluca, EDOMEX',
        roles: 'Gerente de Planta · Mantenimiento · Compras de Maquinaria',
        status: 'Verificado · 97%'
      },
      {
        company: 'Bebidas y Embotellado de Alta Velocidad · Guadalajara, JAL',
        roles: 'Ingeniería de Proyectos · Cadena de Suministro · Operaciones',
        status: 'Verificado · 99%'
      },
      {
        company: 'Lácteos y Logística en Frío · Torreón, COAH',
        roles: 'Director Industrial · Automatización · Compras Estratégicas',
        status: 'Verificado · 96%'
      }
    ]
  };

  const VIDEO_FORMATS = {
    producto: {
      code: 'FORMATO 01 · PRODUCTO & MAQUINARIA',
      duration: '60–90 seg · 16:9 y 9:16',
      title: 'Demostración técnica de equipo, maquinaria y aplicaciones',
      desc: 'Visualiza procesos internos, tolerancias y ventajas competitivas sin detener tu línea de producción ni costear traslados de rodaje.',
      segments: [
        { step: '01 · Hook', text: 'Dolor operativo de planta' },
        { step: '02 · Demo IA', text: 'Aplicación y proceso técnico' },
        { step: '03 · Prueba', text: 'KPIs de eficiencia y ROI' },
        { step: '04 · CTA', text: 'Solicitud de cotización' }
      ]
    },
    corporativo: {
      code: 'FORMATO 02 · CORPORATIVO & FERIAS',
      duration: '90–120 seg · ES / EN',
      title: 'Presentación ejecutiva de marca para licitaciones y expos',
      desc: 'Ideal para stands industriales, sitio web corporativo y presentaciones comerciales ante comités de compra binacionales.',
      segments: [
        { step: '01 · Autoridad', text: 'Capacidad instalada y alcance' },
        { step: '02 · Portafolio', text: 'Líneas de solución B2B' },
        { step: '03 · Confianza', text: 'Certificaciones y sectores' },
        { step: '04 · Contacto', text: 'Cierre consultivo bilingüe' }
      ]
    },
    explicativo: {
      code: 'FORMATO 03 · EXPLICATIVO & CAMPAÑAS',
      duration: '30–60 seg · LinkedIn / Ads',
      title: 'Cápsulas ágiles para pauta B2B, outbound y prospección',
      desc: 'Piezas diseñadas para detener el scroll en LinkedIn y acompañar secuencias de correo comercial para incrementar respuestas.',
      segments: [
        { step: '01 · Reto', text: 'Cuello de botella industrial' },
        { step: '02 · Solución', text: 'Propuesta de valor clara' },
        { step: '03 · Caso', text: 'Impacto en manufactura' },
        { step: '04 · Acción', text: 'Enlace a agenda o chat IA' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     3. HEADER & MOBILE NAVIGATION
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const allNavLinks = document.querySelectorAll('[data-nav]');

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function updateActiveNav(sectionId) {
    allNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-nav') === sectionId);
    });
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE SERVICE PREVIEWS (Prospekta & Videos IA)
     ------------------------------------------------------------------------ */
  const prospektaRowsEl = document.getElementById('prospekta-rows');
  const prospektaCountEl = document.getElementById('prospekta-count');
  const prospektaButtons = document.querySelectorAll('#prospekta .filter-chip');

  function renderProspekta(sector) {
    const items = PROSPEKTA_DATA[sector] || PROSPEKTA_DATA.automotriz;
    if (prospektaCountEl) {
      prospektaCountEl.textContent = `${items.length} perfiles de muestra`;
    }
    if (!prospektaRowsEl) return;

    prospektaRowsEl.innerHTML = items
      .map(
        (item) => `
          <div class="prospect-row">
            <div>
              <strong>${escapeHtml(item.company)}</strong>
              <span>${escapeHtml(item.roles)}</span>
            </div>
            <span class="verified-tag">${escapeHtml(item.status)}</span>
          </div>
        `
      )
      .join('');
  }

  prospektaButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      prospektaButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProspekta(btn.dataset.sector);
    });
  });
  renderProspekta('automotriz');

  const videoStageEl = document.getElementById('video-preview-stage');
  const videoButtons = document.querySelectorAll('#video-format-tabs .filter-chip');

  function renderVideoFormat(key) {
    const fmt = VIDEO_FORMATS[key] || VIDEO_FORMATS.producto;
    if (!videoStageEl) return;

    videoStageEl.innerHTML = `
      <div class="video-badge-row">
        <span>${escapeHtml(fmt.code)}</span>
        <span>${escapeHtml(fmt.duration)}</span>
      </div>
      <h3 class="video-preview-title">${escapeHtml(fmt.title)}</h3>
      <p class="video-preview-desc">${escapeHtml(fmt.desc)}</p>
      <div class="video-timeline">
        ${fmt.segments
          .map(
            (seg) => `
              <div class="timeline-seg">
                <strong>${escapeHtml(seg.step)}</strong>
                ${escapeHtml(seg.text)}
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  videoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      videoButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderVideoFormat(btn.dataset.video);
    });
  });
  renderVideoFormat('producto');

  /* ------------------------------------------------------------------------
     5. CONTACT FORM HANDLER
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = contactForm.nombre.value.trim();
      const empresa = contactForm.empresa.value.trim();
      const correo = contactForm.correo.value.trim();
      const servicio = contactForm.servicio.value;
      const mensaje = contactForm.mensaje.value.trim();

      if (!nombre || !empresa || !correo || !mensaje) {
        contactFeedback.textContent =
          'Por favor completa todos los campos obligatorios (*) para enviar tu solicitud.';
        contactFeedback.style.backgroundColor = 'rgba(239, 68, 68, 0.14)';
        contactFeedback.style.borderColor = 'rgba(239, 68, 68, 0.35)';
        contactFeedback.style.color = '#fecaca';
        contactFeedback.classList.add('is-visible');
        return;
      }

      contactFeedback.textContent = `Gracias, ${nombre}. Recibimos la consulta de ${empresa} sobre "${servicio}". Nuestro equipo comercial te contactará en ${correo} muy pronto. También puedes continuar la conversación ahora mismo en nuestro asistente IA.`;
      contactFeedback.style.backgroundColor = '';
      contactFeedback.style.borderColor = '';
      contactFeedback.style.color = '';
      contactFeedback.classList.add('is-visible');
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. PROACTIVE SCROLL-AWARE n8n CHATBOT WIDGET
     ------------------------------------------------------------------------ */
  function getOrCreateSessionId() {
    try {
      let existing = sessionStorage.getItem(SESSION_ID_KEY);
      if (!existing) {
        existing =
          'lvz_' +
          Date.now().toString(36) +
          '_' +
          Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(SESSION_ID_KEY, existing);
      }
      return existing;
    } catch {
      return 'lvz_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    }
  }

  function loadShownSections() {
    try {
      const raw = sessionStorage.getItem(SHOWN_SECTIONS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveShownSections(set) {
    try {
      sessionStorage.setItem(SHOWN_SECTIONS_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  const chatState = {
    sessionId: getOrCreateSessionId(),
    activeSection: 'inicio',
    isOpen: false,
    isSending: false,
    unreadCount: 0,
    dwellTimer: null,
    history: [], // { role: 'user' | 'assistant', content: string }
    shownProactiveSections: loadShownSections()
  };

  // DOM References
  const chatPanel = document.getElementById('chat-panel');
  const chatLauncher = document.getElementById('chat-launcher');
  const chatCloseBtn = document.getElementById('chat-close-btn');
  const chatBadge = document.getElementById('chat-badge');
  const iconOpen = document.getElementById('chat-launcher-icon-open');
  const iconClose = document.getElementById('chat-launcher-icon-close');
  const chatMessagesEl = document.getElementById('chat-messages');
  const chatQuickRepliesEl = document.getElementById('chat-quick-replies');
  const chatActiveSectionLabel = document.getElementById('chat-active-section-label');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');

  const proactiveBubble = document.getElementById('chat-proactive-bubble');
  const proactiveTag = document.getElementById('proactive-section-tag');
  const proactiveText = document.getElementById('proactive-bubble-text');
  const proactiveCloseBtn = document.getElementById('proactive-close-btn');

  // Safe HTML + minimal bold (**text**) formatter
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatChatText(text) {
    const escaped = escapeHtml(text);
    return escaped
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br />');
  }

  function getCurrentTimeLabel() {
    return new Date().toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function updateBadge() {
    if (!chatBadge) return;
    if (chatState.unreadCount > 0 && !chatState.isOpen) {
      chatBadge.textContent = chatState.unreadCount > 9 ? '9+' : String(chatState.unreadCount);
      chatBadge.classList.remove('is-hidden');
    } else {
      chatBadge.classList.add('is-hidden');
    }
  }

  function hideProactiveBubble() {
    if (proactiveBubble) {
      proactiveBubble.classList.remove('is-visible');
    }
  }

  function showProactiveBubble(sectionLabel, message) {
    if (!proactiveBubble || chatState.isOpen) return;
    if (proactiveTag) proactiveTag.textContent = `Levitze IA · ${sectionLabel}`;
    if (proactiveText) proactiveText.innerHTML = formatChatText(message);
    proactiveBubble.classList.add('is-visible');
  }

  function scrollMessagesToBottom() {
    if (!chatMessagesEl) return;
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function appendSectionDivider(label) {
    if (!chatMessagesEl) return;
    const div = document.createElement('div');
    div.className = 'chat-section-divider';
    div.textContent = label;
    chatMessagesEl.appendChild(div);
  }

  function appendMessage(role, content, options = {}) {
    if (!chatMessagesEl) return;
    const wrapper = document.createElement('div');
    wrapper.className = `chat-msg chat-msg--${role}${options.isError ? ' chat-msg--error' : ''}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.innerHTML = formatChatText(content);

    const time = document.createElement('span');
    time.className = 'chat-time';
    time.textContent = getCurrentTimeLabel();

    wrapper.appendChild(bubble);
    wrapper.appendChild(time);
    chatMessagesEl.appendChild(wrapper);
    scrollMessagesToBottom();
  }

  let typingEl = null;

  function showTypingIndicator() {
    if (!chatMessagesEl || typingEl) return;
    typingEl = document.createElement('div');
    typingEl.className = 'chat-msg chat-msg--assistant';
    typingEl.setAttribute('aria-label', 'El asistente está escribiendo');
    typingEl.innerHTML = `
      <div class="chat-bubble">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    chatMessagesEl.appendChild(typingEl);
    scrollMessagesToBottom();
  }

  function removeTypingIndicator() {
    if (typingEl && typingEl.parentNode) {
      typingEl.parentNode.removeChild(typingEl);
    }
    typingEl = null;
  }

  function renderQuickReplies(sectionId) {
    if (!chatQuickRepliesEl) return;
    const meta = SECTION_META[sectionId] || SECTION_META.inicio;
    const replies = meta.quickReplies || [];

    chatQuickRepliesEl.innerHTML = '';
    replies.forEach((promptText) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'quick-chip';
      chip.textContent = promptText;
      chip.addEventListener('click', () => {
        if (!chatState.isOpen) openChat();
        sendUserMessage(promptText);
      });
      chatQuickRepliesEl.appendChild(chip);
    });
  }

  function setChatOpen(open) {
    chatState.isOpen = open;
    if (chatPanel) {
      chatPanel.classList.toggle('is-open', open);
      chatPanel.setAttribute('aria-hidden', String(!open));
    }
    if (chatLauncher) {
      chatLauncher.setAttribute('aria-expanded', String(open));
    }
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
    }

    if (open) {
      chatState.unreadCount = 0;
      updateBadge();
      hideProactiveBubble();

      // Ensure at least one greeting exists if user opened manually before 2s dwell
      if (chatState.history.length === 0) {
        const meta = SECTION_META[chatState.activeSection] || SECTION_META.inicio;
        const greeting = meta.proactive || SECTION_META.inicio.proactive;
        chatState.shownProactiveSections.add(chatState.activeSection);
        saveShownSections(chatState.shownProactiveSections);
        appendMessage('assistant', greeting);
        chatState.history.push({ role: 'assistant', content: greeting });
      }

      scrollMessagesToBottom();
      setTimeout(() => {
        if (chatInput) chatInput.focus();
      }, 180);
    }
  }

  function openChat() {
    setChatOpen(true);
  }

  function closeChat() {
    setChatOpen(false);
  }

  function triggerProactiveMessage(sectionId) {
    const meta = SECTION_META[sectionId];
    if (!meta || !meta.proactive) return;
    if (chatState.activeSection !== sectionId) return;
    if (chatState.shownProactiveSections.has(sectionId)) return;
    if (chatState.isSending) return;

    chatState.shownProactiveSections.add(sectionId);
    saveShownSections(chatState.shownProactiveSections);

    if (chatState.history.length > 0) {
      appendSectionDivider(`Sección: ${meta.label}`);
    }

    appendMessage('assistant', meta.proactive);
    chatState.history.push({ role: 'assistant', content: meta.proactive });

    if (!chatState.isOpen) {
      chatState.unreadCount += 1;
      updateBadge();
      showProactiveBubble(meta.label, meta.proactive);
    }
  }

  function setActiveSection(sectionId) {
    if (!SECTION_META[sectionId]) return;
    const isNew = chatState.activeSection !== sectionId;

    chatState.activeSection = sectionId;
    updateActiveNav(sectionId);

    const meta = SECTION_META[sectionId];
    if (chatActiveSectionLabel) {
      chatActiveSectionLabel.textContent = meta.label;
    }
    renderQuickReplies(sectionId);

    if (isNew || !chatState.dwellTimer) {
      if (chatState.dwellTimer) {
        clearTimeout(chatState.dwellTimer);
        chatState.dwellTimer = null;
      }

      if (meta.proactive && !chatState.shownProactiveSections.has(sectionId)) {
        chatState.dwellTimer = setTimeout(() => {
          chatState.dwellTimer = null;
          triggerProactiveMessage(sectionId);
        }, DWELL_MS);
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. SEND MESSAGE TO n8n WEBHOOK
     ------------------------------------------------------------------------ */
  async function sendUserMessage(rawText) {
    const mensaje = rawText.trim();
    if (!mensaje || chatState.isSending) return;

    chatState.isSending = true;
    if (chatSendBtn) chatSendBtn.disabled = true;
    if (chatInput) chatInput.value = '';

    // Snapshot previous conversation history before appending current turn
    const historial = chatState.history.slice(-16).map((item) => ({
      role: item.role,
      content: item.content
    }));

    appendMessage('user', mensaje);
    chatState.history.push({ role: 'user', content: mensaje });
    showTypingIndicator();

    const payload = {
      session_id: chatState.sessionId,
      mensaje,
      historial,
      seccion: chatState.activeSection,
      url: window.location.href,
      titulo: document.title
    };

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';
      let replyText = '';

      if (contentType.includes('application/json')) {
        const raw = await response.json();
        const data = Array.isArray(raw) ? raw[0] : raw;
        replyText =
          (data && (data.respuesta || data.output || data.message || data.text)) || '';
      } else {
        replyText = (await response.text()).trim();
      }

      removeTypingIndicator();

      const finalReply =
        replyText ||
        'Recibí tu mensaje correctamente. ¿Te gustaría compartir tu correo corporativo o industria para preparar una propuesta personalizada?';

      appendMessage('assistant', finalReply);
      chatState.history.push({ role: 'assistant', content: finalReply });
    } catch (err) {
      removeTypingIndicator();
      appendMessage(
        'assistant',
        'No pude conectar con el servidor del asistente en este momento. Verifica tu conexión o envíanos tu consulta en el formulario de **Contacto** y te responderemos a la brevedad.',
        { isError: true }
      );
      console.error('[Levitze Chatbot] Error al consultar webhook n8n:', err);
    } finally {
      chatState.isSending = false;
      if (chatSendBtn) chatSendBtn.disabled = false;
      if (chatInput && chatState.isOpen) chatInput.focus();
    }
  }

  /* ------------------------------------------------------------------------
     8. WIDGET EVENT LISTENERS & SERVICE CTA TRIGGERS
     ------------------------------------------------------------------------ */
  if (chatLauncher) {
    chatLauncher.addEventListener('click', () => {
      setChatOpen(!chatState.isOpen);
    });
  }

  if (chatCloseBtn) {
    chatCloseBtn.addEventListener('click', closeChat);
  }

  if (proactiveBubble) {
    proactiveBubble.addEventListener('click', (e) => {
      if (e.target === proactiveCloseBtn) return;
      openChat();
    });
    proactiveBubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChat();
      }
    });
  }

  if (proactiveCloseBtn) {
    proactiveCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      hideProactiveBubble();
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendUserMessage(chatInput.value);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatState.isOpen) {
      closeChat();
    }
  });

  // Buttons inside cards & pillar sections that open the chatbot for a specific service
  document.querySelectorAll('[data-chat-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSection = btn.getAttribute('data-chat-section');
      if (targetSection && SECTION_META[targetSection]) {
        chatState.activeSection = targetSection;
        if (chatActiveSectionLabel) {
          chatActiveSectionLabel.textContent = SECTION_META[targetSection].label;
        }
        renderQuickReplies(targetSection);
        openChat();

        const meta = SECTION_META[targetSection];
        if (meta.proactive && !chatState.shownProactiveSections.has(targetSection)) {
          chatState.shownProactiveSections.add(targetSection);
          saveShownSections(chatState.shownProactiveSections);
          if (chatState.history.length > 0) {
            appendSectionDivider(`Sección: ${meta.label}`);
          }
          appendMessage('assistant', meta.proactive);
          chatState.history.push({ role: 'assistant', content: meta.proactive });
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. INTERSECTION OBSERVER — REAL-TIME SECTION DETECTION
     ------------------------------------------------------------------------ */
  const trackedIds = [
    'inicio',
    'servicios',
    'prospekta',
    'agentes',
    'videos',
    'contenidos',
    'mexico-industry',
    'contacto'
  ];

  const trackedSections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const visibilityRatios = new Map();

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestRatio = 0;

        visibilityRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio >= 0.15) {
          setActiveSection(bestId);
        }
      },
      {
        root: null,
        rootMargin: '-74px 0px -15% 0px',
        threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.8]
      }
    );

    trackedSections.forEach((sec) => observer.observe(sec));
  }

  // Kick off initial state & 2-second dwell timer for #inicio on first load
  renderQuickReplies('inicio');
  setActiveSection('inicio');
})();
