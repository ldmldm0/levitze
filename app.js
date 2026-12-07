/* ==========================================================================
   LEVITZE — B2B Industrial Marketing
   Theme (Light/Dark) + i18n (ES/EN) + Proactive Scroll-Aware n8n Chatbot
   ========================================================================== */

(() => {
  'use strict';

  const WEBHOOK_URL = 'https://b2b-n8n.c4adol.easypanel.host/webhook/levitze-chatbot';
  const DWELL_MS = 2000;
  const THEME_KEY = 'levitze_theme_v2';
  const LANG_KEY = 'levitze_lang';
  const SESSION_ID_KEY = 'levitze_chat_session_id';
  const SHOWN_SECTIONS_KEY = 'levitze_proactive_shown_v1';

  /* ------------------------------------------------------------------------
     1. I18N DICTIONARY (ES / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      meta: {
        title: 'Levitze — B2B Industrial Marketing | México y Latinoamérica',
        description:
          'Levitze impulsa la generación de demanda y posicionamiento corporativo B2B en el sector industrial de México y Latinoamérica: Prospekta B2B, Agentes de IA, Videos con IA, Contenidos Técnicos y México Industry.'
      },
      theme: {
        darkLabel: 'Oscuro',
        lightLabel: 'Claro',
        toLightAria: 'Cambiar a modo claro',
        toDarkAria: 'Cambiar a modo oscuro'
      },
      brand: { sub: 'B2B Industrial' },
      header: { cta: 'Solicitar diagnóstico' },
      nav: {
        inicio: 'Inicio',
        servicios: 'Servicios',
        prospekta: 'Prospekta B2B',
        agentes: 'Agentes IA',
        videos: 'Videos IA',
        contenidos: 'Contenidos',
        mexicoIndustry: 'México Industry',
        contacto: 'Contacto'
      },
      hero: {
        eyebrow: 'B2B Industrial Marketing · México & LATAM',
        title: 'Generación de demanda y posicionamiento corporativo para la industria B2B.',
        subtitle:
          'Marketing diseñado exclusivamente para proveedores de maquinaria, equipo, materiales, software y servicios que venden a plantas de manufactura en México y Latinoamérica. Combinamos inteligencia comercial, contenido técnico, medios industriales y agentes de IA.',
        ctaPrimary: 'Hablar con un especialista',
        ctaSecondary: 'Explorar portafolio',
        metric1Val: '30+ años',
        metric1Label: 'Experiencia en marketing industrial binacional EE. UU. – México',
        metric2Label: 'Mayor probabilidad de calificar leads al responder en menos de 1 h',
        metric3Val: '5 pilares',
        metric3Label: 'Datos B2B, IA conversacional, video, editorial y México Industry',
        visualLabel: 'Sistema de Demanda Industrial',
        pipe1Desc: 'Identifica plantas, proyectos y tomadores de decisión verificados',
        pipe2Title: 'Contenidos & Videos con IA',
        pipe2Desc: 'Copy técnico y piezas audiovisuales que hablan el idioma de ingeniería',
        pipe3Desc: 'Presencia editorial, directorio y pauta frente a directivos manufactureros',
        pipe4Title: 'Agentes de IA & Automatización',
        pipe4Desc: 'Seguimiento inmediato 24/7, calificación BANT y agenda comercial',
        visualFooter: 'Comité de compra industrial completo',
        visualFooterTag: 'Ingeniería · Compras · Planta'
      },
      services: {
        eyebrow: 'Portafolio de Servicios',
        title: 'Cinco capacidades conectadas para acelerar tus ventas industriales',
        lead: 'Activa un pilar de forma independiente o intégralos en un programa completo de atracción, posicionamiento y conversión B2B.',
        viewDetails: 'Ver detalle',
        askAi: 'Consultar IA',
        c1Tag: 'Datos & Inteligencia',
        c1Desc:
          'Inteligencia comercial y bases de datos verificadas B2B para identificar plantas de manufactura, perfiles de compra y decisores clave en México y Latinoamérica.',
        c2Tag: 'IA & Conversión',
        c2Title: 'Agentes de IA & Automatización',
        c2Desc:
          'Chatbots web, agentes de voz y flujos inteligentes bilingües (ES/EN) que atienden, califican prospectos 24/7 y agendan reuniones con tu equipo comercial.',
        c3Tag: 'Audiovisual IA',
        c3Title: 'Videos con IA & Producción Audiovisual',
        c3Desc:
          'Videos corporativos, de producto, aplicación y explicativos generados con IA: más ágiles, escalables y rentables que las producciones tradicionales.',
        c4Tag: 'Editorial B2B',
        c4Title: 'Desarrollo de Contenidos & Medios',
        c4Desc:
          'Estrategia editorial, copywriting técnico para ingenieros y compradores, brochures, artículos especializados, revistas y campañas de publicidad B2B bilingües.',
        c5Tag: 'Ecosistema Manufacturero',
        c5Desc:
          'Cobertura industrial, directorio especializado y visibilidad de alto impacto frente a los tomadores de decisión del sector manufacturero en todo México.'
      },
      prospekta: {
        title: 'Inteligencia comercial y bases de datos verificadas B2B',
        lead: 'Deja de perder tiempo buscando contactos desactualizados. Segmentamos cuentas objetivo por parque industrial, giro manufacturero, tamaño de planta y puesto dentro del comité de compra.',
        b1: 'Directorios enriquecidos y verificados de plantas industriales en México y Latinoamérica.',
        b2: 'Mapeo de comité de compra: Ingeniería, Mantenimiento, Producción, Compras y Dirección de Planta.',
        b3: 'Listas listas para activar campañas outbound, LinkedIn ABM y secuencias en tu CRM.',
        b4: 'Actualización continua para maximizar entregabilidad y tasa de respuesta comercial.',
        cta1: 'Solicitar muestra de base B2B',
        cta2: 'Consultar cobertura con IA',
        panelTitle: 'Segmentador Prospekta B2B',
        countSuffix: 'perfiles de muestra'
      },
      agentes: {
        eyebrow: '02 · Agentes de IA & Automatización',
        title: 'Chatbots web, agentes de voz y flujos inteligentes 24/7',
        lead: 'Los leads industriales se enfrían rápido. Desarrollamos agentes de IA a la medida que responden al instante en español e inglés, pre-califican oportunidades y entregan contexto completo a ventas.',
        b1: 'Agentes de preventa web y WhatsApp que califican por presupuesto, autoridad, necesidad y plazo (BANT).',
        b2: 'Agentes de voz con IA para seguimiento inmediato de leads de ferias, pauta y México Industry.',
        b3: 'Asistentes de soporte postventa y bases de conocimiento técnico interno para distribuidores.',
        b4: 'Integración nativa con n8n, HubSpot, Salesforce, Pipedrive y calendarios comerciales.',
        cta1: 'Diseñar mi agente de IA',
        cta2: 'Probar asistente en vivo',
        panelTitle: 'Velocidad de Respuesta Comercial',
        stat1: 'Las empresas que contactan a un lead en la primera hora tienen casi 7× más probabilidad de calificarlo.',
        stat2: 'Tiempo promedio de respuesta B2B tradicional frente a menos de 15 segundos con un agente Levitze.',
        bar1: 'Calificación automática de leads inbound',
        bar1Val: '24/7 · Bilingüe',
        bar2: 'Sincronización con CRM y agendado directo',
        bar2Val: 'Tiempo real',
        bar3: 'Transferencia a asesor con resumen técnico',
        bar3Val: '100% trazable',
        source: 'Fuente: Harvard Business Review, “The Short Life of Online Sales Leads”.'
      },
      videos: {
        eyebrow: '03 · Videos con IA & Producción Audiovisual',
        title: 'Videos corporativos y comerciales generados con IA',
        lead: 'El video capta la atención donde las fichas técnicas estáticas pasan desapercibidas. Producimos piezas audiovisuales industriales en español e inglés en una fracción del tiempo y costo de un rodaje tradicional.',
        b1: 'Videos de producto y demostración de aplicaciones industriales complejas.',
        b2: 'Cápsulas corporativas y comerciales para ferias, LinkedIn, YouTube y sitio web.',
        b3: 'Versiones bilingües (ES/EN) sincronizadas para mercados de México, LATAM y EE. UU.',
        b4: 'Guionización técnica validada para hablar con precisión a ingenieros y gerentes de planta.',
        cta1: 'Cotizar producción con IA',
        cta2: 'Ver formatos con IA',
        panelTitle: 'Formatos Audiovisuales IA',
        tabProducto: 'Producto',
        tabCorporativo: 'Corporativo',
        tabExplicativo: 'Explicativo',
        stat1: 'Mayor permanencia en el sitio web',
        stat2: 'Incremento en tráfico calificado',
        stat3: 'Generación directa de leads B2B',
        source: 'Fuente: Wyzowl, Video Marketing Statistics 2026.'
      },
      contenidos: {
        eyebrow: '04 · Desarrollo de Contenidos & Medios',
        title: 'Estrategia editorial, revistas y publicidad B2B con rigor técnico',
        lead: 'El contenido bien desarrollado construye autoridad y confianza antes de la primera cotización. Escribimos y diseñamos activos editoriales que posicionan a tu empresa como líder de opinión industrial.',
        b1: 'Copywriting técnico: brochures, casos de éxito, artículos técnicos y páginas de producto.',
        b2: 'Estrategia editorial para revistas especializadas, LinkedIn corporativo y campañas de email.',
        b3: 'Campañas de publicidad B2B orientadas a posicionamiento de marca y captación de RFP.',
        b4: 'Redacción bilingüe pensada para comités de compra binacionales en Norteamérica y LATAM.',
        cta1: 'Planear estrategia editorial',
        cta2: 'Preguntar sobre contenidos',
        panelTitle: 'Impacto del Liderazgo Editorial',
        stat1: 'Confían más en contenido técnico que en folletos comerciales',
        stat2: 'Invitarían a licitar (RFP) a marcas con insights consistentes',
        stat3: 'Dispuestos a pagar un precio premium por liderazgo de marca',
        d1Title: 'Artículos Técnicos & Whitepapers',
        d1Meta: 'SEO Industrial · ES/EN',
        d2Title: 'Brochures & Catálogos de Soluciones',
        d2Meta: 'Ventas Consultivas',
        d3Title: 'Pauta Digital, Revistas & Newsletters',
        d3Meta: 'Cobertura B2B'
      },
      mx: {
        eyebrow: '05 · México Industry',
        title: 'Cobertura industrial, directorio y visibilidad en el sector manufacturero',
        lead: 'Coloca tu marca directamente frente a los directivos, ingenieros y compradores de las plantas de manufactura en México a través del ecosistema de medios de México Industry.',
        b1: 'Presencia en canales editoriales y digitales para construir recordación y reputación industrial.',
        b2: 'Perfil destacado en directorio especializado de proveedores para manufactura.',
        b3: 'Publirreportajes, notas de prensa y contenido patrocinado para posicionamiento ejecutivo.',
        b4: 'Soluciones de inbound marketing enfocadas en generar oportunidades comerciales calificadas.',
        cta1: 'Solicitar media kit',
        cta2: 'Consultar espacios y pauta',
        panelTitle: 'Sectores Manufactureros Atendidos',
        panelMeta: 'Cobertura Nacional MX',
        panelDesc:
          'Conectamos a proveedores de maquinaria, automatización, materiales, software y servicios industriales con plantas activas en los principales corredores manufactureros:',
        d1Title: 'Regiones clave',
        d1Meta: 'Norte · Bajío · Occidente · Centro',
        d2Title: 'Audiencia ejecutiva',
        d2Meta: 'Directores de Planta · Ingeniería · Compras'
      },
      sectors: {
        automotriz: 'Automotriz',
        aeroespacial: 'Aeroespacial',
        electronica: 'Electrónica',
        medicos: 'Dispositivos Médicos',
        metalmecanica: 'Metalmecánica',
        plasticos: 'Plásticos',
        empaque: 'Empaque',
        alimentos: 'Alimentos y Bebidas',
        automatizacion: 'Automatización',
        logistica: 'Logística e Intralogística'
      },
      contact: {
        eyebrow: 'Contacto',
        title: 'Construyamos tu motor de marketing industrial',
        lead: 'Cuéntanos qué solución industrial vendes y a qué sector manufacturero te diriges. Diseñaremos la combinación adecuada de datos, contenidos, medios y agentes de IA.',
        m1Label: 'Cobertura regional',
        m1Val: 'México · Latinoamérica · Estados Unidos (Binacional ES/EN)',
        m2Label: 'Oficina corporativa',
        m2Val: 'Brownsville, Texas · Operación en principales clusters industriales de México',
        m3Label: 'Atención inmediata',
        m3Val: 'Asistente IA disponible 24/7 en la esquina inferior derecha',
        fName: 'Nombre completo *',
        fNamePh: 'Ej. Alejandro Mendoza',
        fCompany: 'Empresa *',
        fCompanyPh: 'Ej. Precisión CNC Industrial',
        fEmail: 'Correo corporativo *',
        fEmailPh: 'nombre@empresa.com',
        fService: 'Servicio principal de interés',
        opt1: 'Prospekta B2B (Bases de datos y prospección)',
        opt2: 'Agentes de IA & Automatización',
        opt3: 'Videos con IA & Producción Audiovisual',
        opt4: 'Desarrollo de Contenidos & Medios',
        opt5: 'México Industry (Pauta y Directorio)',
        opt6: 'Programa Integral B2B Industrial',
        fMsg: '¿Qué vendes y a qué industria le vendes? *',
        fMsgPh: 'Describe brevemente tu oferta industrial, mercado objetivo o metas comerciales...',
        fNote: 'Respuesta comercial en menos de 1 día hábil.',
        fSubmit: 'Enviar solicitud',
        fSending: 'Enviando solicitud...',
        errMissing: 'Por favor completa todos los campos obligatorios (*) para enviar tu solicitud.',
        errEmail: 'Por favor ingresa un correo corporativo válido.',
        errServer:
          'No pudimos registrar tu solicitud en este momento. Por favor intenta de nuevo en unos segundos o escríbenos por el asistente IA.',
        successMsg: (nombre, empresa, servicio, correo) =>
          `¡Solicitud enviada! Gracias, ${nombre}. Recibimos la consulta de ${empresa} sobre "${servicio}". Nuestro equipo comercial te contactará en ${correo} muy pronto.`
      },
      chat: {
        title: 'Asistente Levitze IA',
        online: 'En línea',
        activeSectionPrefix: 'Sección activa:',
        sectionDividerPrefix: 'Sección:',
        proactiveBrandPrefix: 'Levitze IA',
        inputPh: 'Escribe tu consulta sobre Levitze...',
        closeAria: 'Cerrar chat',
        openAria: 'Abrir asistente de Levitze',
        sendAria: 'Enviar mensaje',
        typingAria: 'El asistente está escribiendo',
        fallbackReply:
          'Recibí tu mensaje correctamente. ¿Te gustaría compartir tu correo corporativo o industria para preparar una propuesta personalizada?',
        errorReply:
          'No pude conectar con el servidor del asistente en este momento. Verifica tu conexión o envíanos tu consulta en el formulario de **Contacto** y te responderemos a la brevedad.'
      }
    },

    en: {
      meta: {
        title: 'Levitze — B2B Industrial Marketing | Mexico & Latin America',
        description:
          'Levitze drives B2B industrial demand generation and corporate positioning across Mexico and Latin America: Prospekta B2B, AI Agents, AI Videos, Technical Content, and Mexico Industry.'
      },
      theme: {
        darkLabel: 'Dark',
        lightLabel: 'Light',
        toLightAria: 'Switch to light mode',
        toDarkAria: 'Switch to dark mode'
      },
      brand: { sub: 'B2B Industrial' },
      header: { cta: 'Request assessment' },
      nav: {
        inicio: 'Home',
        servicios: 'Services',
        prospekta: 'Prospekta B2B',
        agentes: 'AI Agents',
        videos: 'AI Videos',
        contenidos: 'Content',
        mexicoIndustry: 'Mexico Industry',
        contacto: 'Contact'
      },
      hero: {
        eyebrow: 'B2B Industrial Marketing · Mexico & LATAM',
        title: 'Demand generation and corporate positioning for B2B industrial suppliers.',
        subtitle:
          'Marketing built exclusively for suppliers of machinery, equipment, materials, software, and industrial services selling into manufacturing plants across Mexico and Latin America. We combine B2B intelligence, technical content, industrial media, and AI agents.',
        ctaPrimary: 'Talk to a specialist',
        ctaSecondary: 'Explore portfolio',
        metric1Val: '30+ years',
        metric1Label: 'Binational US–Mexico B2B industrial marketing experience',
        metric2Label: 'More likely to qualify leads when responding within the first hour',
        metric3Val: '5 pillars',
        metric3Label: 'B2B data, conversational AI, video, editorial, and Mexico Industry',
        visualLabel: 'Industrial Demand System',
        pipe1Desc: 'Identify verified plants, projects, and industrial decision-makers',
        pipe2Title: 'Content & AI Videos',
        pipe2Desc: 'Technical copy and video assets speaking the language of engineers',
        pipe3Desc: 'Editorial reach, directory presence, and media targeting plant leaders',
        pipe4Title: 'AI Agents & Automation',
        pipe4Desc: 'Instant 24/7 follow-up, BANT qualification, and sales meeting booking',
        visualFooter: 'Full industrial buying committee',
        visualFooterTag: 'Engineering · Purchasing · Plant'
      },
      services: {
        eyebrow: 'Service Portfolio',
        title: 'Five connected capabilities to accelerate your industrial sales',
        lead: 'Activate any single pillar or combine them into an integrated B2B attraction, authority, and lead-conversion program.',
        viewDetails: 'View details',
        askAi: 'Ask AI',
        c1Tag: 'Data & Intelligence',
        c1Desc:
          'Commercial intelligence and verified B2B databases to target manufacturing plants, buying profiles, and key decision-makers across Mexico and Latin America.',
        c2Tag: 'AI & Conversion',
        c2Title: 'AI Agents & Automation',
        c2Desc:
          'Bilingual (EN/ES) web chatbots, voice agents, and smart workflows that engage and qualify leads 24/7 and book meetings for your sales team.',
        c3Tag: 'AI Video',
        c3Title: 'AI Videos & Audiovisual Production',
        c3Desc:
          'Corporate, product, application, and explainer videos produced with AI—faster, scalable, and more cost-effective than traditional shoots.',
        c4Tag: 'B2B Editorial',
        c4Title: 'Content Development & Media',
        c4Desc:
          'Editorial strategy, technical copywriting for engineers and buyers, brochures, specialized articles, trade publications, and bilingual B2B ad campaigns.',
        c5Tag: 'Manufacturing Ecosystem',
        c5Desc:
          'Industrial news coverage, specialized supplier directory, and high-impact visibility in front of Mexico’s manufacturing decision-makers.'
      },
      prospekta: {
        title: 'Commercial intelligence and verified B2B industrial databases',
        lead: 'Stop wasting sales time on outdated contacts. We segment target accounts by industrial park, manufacturing vertical, plant size, and buying-committee role.',
        b1: 'Enriched, verified directories of manufacturing plants across Mexico and Latin America.',
        b2: 'Buying-committee mapping: Engineering, Maintenance, Production, Purchasing, and Plant Management.',
        b3: 'Campaign-ready lists built for outbound outreach, LinkedIn ABM, and CRM sequences.',
        b4: 'Continuous verification to maximize deliverability and commercial response rates.',
        cta1: 'Request B2B sample list',
        cta2: 'Ask AI about coverage',
        panelTitle: 'Prospekta B2B Segmenter',
        countSuffix: 'sample profiles'
      },
      agentes: {
        eyebrow: '02 · AI Agents & Automation',
        title: 'Web chatbots, voice agents, and 24/7 intelligent workflows',
        lead: 'Industrial leads go cold fast. We build custom AI agents that respond instantly in English and Spanish, pre-qualify opportunities, and hand over complete context to sales.',
        b1: 'Web and WhatsApp pre-sales agents qualifying by budget, authority, need, and timing (BANT).',
        b2: 'AI voice agents for immediate follow-up on trade-show, paid-media, and Mexico Industry leads.',
        b3: 'Post-sales support assistants and internal technical knowledge bases for distributors.',
        b4: 'Native integration with n8n, HubSpot, Salesforce, Pipedrive, and sales calendars.',
        cta1: 'Design my AI agent',
        cta2: 'Try live assistant',
        panelTitle: 'Commercial Response Speed',
        stat1: 'Companies contacting a lead within an hour are nearly 7× as likely to qualify it.',
        stat2: 'Average traditional B2B response time versus under 15 seconds with a Levitze AI agent.',
        bar1: 'Automated inbound lead qualification',
        bar1Val: '24/7 · Bilingual',
        bar2: 'CRM synchronization & direct booking',
        bar2Val: 'Real time',
        bar3: 'Sales handoff with technical summary',
        bar3Val: '100% traceable',
        source: 'Source: Harvard Business Review, “The Short Life of Online Sales Leads”.'
      },
      videos: {
        eyebrow: '03 · AI Videos & Audiovisual Production',
        title: 'Corporate and commercial videos produced with AI',
        lead: 'Video earns attention where static spec sheets get overlooked. We produce industrial videos in English and Spanish in a fraction of the time and cost of traditional production.',
        b1: 'Product showcase and complex industrial application demonstration videos.',
        b2: 'Corporate and commercial capsules for trade shows, LinkedIn, YouTube, and websites.',
        b3: 'Synchronized bilingual (EN/ES) versions for US, Mexico, and LATAM markets.',
        b4: 'Technical scripting crafted to resonate accurately with engineers and plant managers.',
        cta1: 'Quote AI video production',
        cta2: 'Explore AI formats',
        panelTitle: 'AI Video Formats',
        tabProducto: 'Product',
        tabCorporativo: 'Corporate',
        tabExplicativo: 'Explainer',
        stat1: 'Increased time visitors spend on site',
        stat2: 'Increase in qualified website traffic',
        stat3: 'Direct B2B lead generation impact',
        source: 'Source: Wyzowl, Video Marketing Statistics 2026.'
      },
      contenidos: {
        eyebrow: '04 · Content Development & Media',
        title: 'Editorial strategy, trade publications, and technically rigorous B2B media',
        lead: 'Well-crafted technical content builds authority and trust long before the first quote. We write and produce editorial assets that position your brand as an industrial thought leader.',
        b1: 'Technical copywriting: brochures, case studies, engineering articles, and product pages.',
        b2: 'Editorial strategy for trade magazines, corporate LinkedIn, and email nurture campaigns.',
        b3: 'B2B advertising campaigns designed for brand authority and RFP invitations.',
        b4: 'Bilingual writing tailored for binational buying committees in North America and LATAM.',
        cta1: 'Plan editorial strategy',
        cta2: 'Ask about content',
        panelTitle: 'Thought Leadership Impact',
        stat1: 'Trust thought-leadership content more than standard product sheets',
        stat2: 'Likely to invite consistent insight publishers into an RFP',
        stat3: 'Willing to pay a premium to work with thought-leading suppliers',
        d1Title: 'Technical Articles & Whitepapers',
        d1Meta: 'Industrial SEO · EN/ES',
        d2Title: 'Brochures & Solution Catalogs',
        d2Meta: 'Consultative Sales',
        d3Title: 'Digital Media, Magazines & Newsletters',
        d3Meta: 'B2B Reach'
      },
      mx: {
        eyebrow: '05 · Mexico Industry',
        title: 'Industrial coverage, supplier directory, and manufacturing visibility',
        lead: 'Put your brand directly in front of plant directors, engineers, and industrial buyers across Mexico through the Mexico Industry media ecosystem.',
        b1: 'Editorial and digital media channels to build brand recall and industrial reputation.',
        b2: 'Featured supplier profile in a specialized manufacturing directory.',
        b3: 'Advertorials, press releases, and sponsored content for executive positioning.',
        b4: 'Inbound marketing programs focused on generating qualified manufacturing leads.',
        cta1: 'Request media kit',
        cta2: 'Ask about ad placements',
        panelTitle: 'Manufacturing Sectors Covered',
        panelMeta: 'Nationwide MX Reach',
        panelDesc:
          'We connect suppliers of machinery, automation, materials, software, and industrial services with active plants across Mexico’s key manufacturing corridors:',
        d1Title: 'Key regions',
        d1Meta: 'North · Bajío · West · Central MX',
        d2Title: 'Executive audience',
        d2Meta: 'Plant Directors · Engineering · Purchasing'
      },
      sectors: {
        automotriz: 'Automotive',
        aeroespacial: 'Aerospace',
        electronica: 'Electronics',
        medicos: 'Medical Devices',
        metalmecanica: 'Metalworking',
        plasticos: 'Plastics',
        empaque: 'Packaging',
        alimentos: 'Food & Beverage',
        automatizacion: 'Automation',
        logistica: 'Logistics & Intralogistics'
      },
      contact: {
        eyebrow: 'Contact',
        title: 'Let’s build your industrial marketing engine',
        lead: 'Tell us what you sell and which manufacturing sectors you target. We will propose the right mix of B2B data, technical content, industrial media, and AI agents.',
        m1Label: 'Regional coverage',
        m1Val: 'Mexico · Latin America · United States (Binational EN/ES)',
        m2Label: 'Corporate office',
        m2Val: 'Brownsville, Texas · Active across Mexico’s major industrial clusters',
        m3Label: 'Instant assistance',
        m3Val: '24/7 AI assistant available in the bottom-right corner',
        fName: 'Full name *',
        fNamePh: 'e.g. Alex Carter',
        fCompany: 'Company *',
        fCompanyPh: 'e.g. Precision CNC Systems',
        fEmail: 'Work email *',
        fEmailPh: 'name@company.com',
        fService: 'Primary service of interest',
        opt1: 'Prospekta B2B (Verified databases & prospecting)',
        opt2: 'AI Agents & Automation',
        opt3: 'AI Videos & Audiovisual Production',
        opt4: 'Content Development & Media',
        opt5: 'Mexico Industry (Media & Directory)',
        opt6: 'Full B2B Industrial Marketing Program',
        fMsg: 'What do you sell and to which industry? *',
        fMsgPh: 'Briefly describe your industrial offering, target plants, or commercial goals...',
        fNote: 'Commercial response within 1 business day.',
        fSubmit: 'Send request',
        fSending: 'Sending request...',
        errMissing: 'Please fill in all required fields (*) to submit your request.',
        errEmail: 'Please enter a valid work email address.',
        errServer:
          'We couldn’t submit your request right now. Please try again in a few seconds or reach out through our AI assistant.',
        successMsg: (nombre, empresa, servicio, correo) =>
          `Request received! Thank you, ${nombre}. We registered ${empresa}’s inquiry about "${servicio}". Our team will contact you at ${correo} shortly.`
      },
      chat: {
        title: 'Levitze AI Assistant',
        online: 'Online',
        activeSectionPrefix: 'Active section:',
        sectionDividerPrefix: 'Section:',
        proactiveBrandPrefix: 'Levitze AI',
        inputPh: 'Ask us about Levitze...',
        closeAria: 'Close chat',
        openAria: 'Open Levitze assistant',
        sendAria: 'Send message',
        typingAria: 'Assistant is typing',
        fallbackReply:
          'Message received. Would you like to share your work email or target industry so we can prepare a tailored proposal?',
        errorReply:
          'I couldn’t reach the assistant server right now. Please check your connection or submit your inquiry via the **Contact** form and we’ll respond promptly.'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. SECTION METADATA, PROACTIVE MESSAGES & QUICK REPLIES (ES / EN)
     ------------------------------------------------------------------------ */
  const SECTION_META = {
    inicio: {
      label: { es: 'Inicio', en: 'Home' },
      proactive: {
        es: '¡Hola! Soy el asistente IA de Levitze. Ayudamos a proveedores industriales B2B a generar demanda en México y Latinoamérica. ¿Qué solución o producto industrial comercializas?',
        en: 'Hi! I’m the Levitze AI assistant. We help B2B industrial suppliers generate demand across Mexico and Latin America. What industrial product or solution do you sell?'
      },
      quickReplies: {
        es: [
          'Quiero generar leads industriales',
          '¿Qué servicios ofrece Levitze?',
          'Vendo a plantas en México'
        ],
        en: [
          'I want to generate industrial leads',
          'What services does Levitze offer?',
          'We sell to manufacturing plants in Mexico'
        ]
      }
    },
    servicios: {
      label: { es: 'Servicios', en: 'Services' },
      proactive: null,
      quickReplies: {
        es: ['Prospekta B2B', 'Agentes de IA 24/7', 'Videos corporativos con IA', 'Presencia en México Industry'],
        en: ['Prospekta B2B', '24/7 AI Agents', 'Corporate AI Videos', 'Mexico Industry Media']
      }
    },
    prospekta: {
      label: { es: 'Prospekta B2B', en: 'Prospekta B2B' },
      proactive: {
        es: 'Veo que estás explorando **Prospekta B2B**. ¿Cuál es tu mercado objetivo o qué tipo de plantas y tomadores de decisión buscas prospectar en México o LATAM?',
        en: 'I see you’re exploring **Prospekta B2B**. What is your target industrial market or which types of plants and decision-makers are you looking to reach in Mexico or LATAM?'
      },
      quickReplies: {
        es: [
          'Busco contactos en sector automotriz',
          '¿Qué datos incluyen las bases B2B?',
          'Quiero una muestra de Prospekta'
        ],
        en: [
          'Looking for automotive plant contacts',
          'What fields are included in B2B lists?',
          'Request a Prospekta sample'
        ]
      }
    },
    agentes: {
      label: { es: 'Agentes de IA', en: 'AI Agents' },
      proactive: {
        es: 'En **Agentes de IA & Automatización** creamos chatbots web, agentes de voz y flujos que califican prospectos 24/7. ¿Te gustaría automatizar la atención o el seguimiento de tus leads?',
        en: 'With **AI Agents & Automation**, we build web chatbots, voice agents, and workflows that qualify leads 24/7. Would you like to automate lead follow-up or pre-sales?'
      },
      quickReplies: {
        es: [
          'Necesito un chatbot para mi web',
          'Me interesan agentes de voz con IA',
          '¿Se conectan con mi CRM?'
        ],
        en: [
          'I need a chatbot for my website',
          'Interested in AI voice agents',
          'Do you integrate with our CRM?'
        ]
      }
    },
    videos: {
      label: { es: 'Videos con IA', en: 'AI Videos' },
      proactive: {
        es: '¿Buscas producción audiovisual o **videos corporativos y de producto con IA** para mostrar tu maquinaria o soluciones técnicas en español e inglés?',
        en: 'Are you looking for audiovisual production or **AI corporate & product videos** to showcase your machinery or technical solutions in English and Spanish?'
      },
      quickReplies: {
        es: [
          'Video de producto industrial con IA',
          '¿Cuánto tarda la producción?',
          'Cotizar paquete de videos B2B'
        ],
        en: [
          'AI industrial product video',
          'How fast is video turnaround?',
          'Quote a B2B video package'
        ]
      }
    },
    contenidos: {
      label: { es: 'Contenidos & Medios', en: 'Content & Media' },
      proactive: {
        es: 'En **Desarrollo de Contenidos & Medios** redactamos artículos técnicos, brochures y campañas B2B para ingenieros y compradores. ¿Buscas posicionamiento de marca o generación de demanda?',
        en: 'In **Content Development & Media**, we produce technical articles, brochures, and B2B campaigns for engineers and buyers. Are you focused on brand authority or demand generation?'
      },
      quickReplies: {
        es: [
          'Artículos técnicos y copywriting',
          'Contenido bilingüe ES/EN',
          'Estrategia editorial B2B'
        ],
        en: [
          'Technical articles & copywriting',
          'Bilingual EN/ES content',
          'B2B editorial strategy'
        ]
      }
    },
    'mexico-industry': {
      label: { es: 'México Industry', en: 'Mexico Industry' },
      proactive: {
        es: '¿Buscas pauta, cobertura editorial o presencia en el directorio de **México Industry** para llegar directamente a directivos del sector manufacturero?',
        en: 'Are you looking for ad placements, editorial coverage, or directory visibility in **Mexico Industry** to reach manufacturing executives directly?'
      },
      quickReplies: {
        es: [
          'Quiero el Media Kit de México Industry',
          'Presencia en directorio industrial',
          'Campañas de visibilidad manufacturera'
        ],
        en: [
          'Request Mexico Industry Media Kit',
          'Industrial supplier directory listing',
          'Manufacturing visibility campaigns'
        ]
      }
    },
    contacto: {
      label: { es: 'Contacto', en: 'Contact' },
      proactive: null,
      quickReplies: {
        es: ['Agendar diagnóstico comercial', 'Cotizar programa integral B2B', 'Hablar con un asesor'],
        en: ['Schedule a commercial assessment', 'Quote full B2B program', 'Talk to an advisor']
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. INTERACTIVE CONTENT DATA (PROSPEKTA & VIDEOS IA — BILINGUAL)
     ------------------------------------------------------------------------ */
  const PROSPEKTA_DATA = {
    es: {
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
    },
    en: {
      automotriz: [
        {
          company: 'Tier-1 Powertrain Assembly Plant · Monterrey, NL',
          roles: 'Operations Dir. · Engineering Manager · Indirect Purchasing',
          status: 'Verified · 98%'
        },
        {
          company: 'Automotive Stamping & Welding · Silao, GTO',
          roles: 'Maintenance Manager · Automation Lead · Plant Manager',
          status: 'Verified · 97%'
        },
        {
          company: 'Electrical Systems & Harnesses · Saltillo, COAH',
          roles: 'Technical Sourcing · Process Engineering · Quality',
          status: 'Verified · 99%'
        }
      ],
      aeroespacial: [
        {
          company: 'Aerospace Precision CNC Machining · Querétaro, QRO',
          roles: 'Plant Director · Manufacturing Engineering · Supply Chain',
          status: 'Verified · 98%'
        },
        {
          company: 'Composite Components & Turbines · Chihuahua, CHIH',
          roles: 'Production Manager · Industrial Maintenance · CapEx Sourcing',
          status: 'Verified · 96%'
        },
        {
          company: 'Aeronautical & Avionics Assembly · Mexicali, BC',
          roles: 'VP Operations · Continuous Improvement Lead · Procurement',
          status: 'Verified · 99%'
        }
      ],
      electronica: [
        {
          company: 'EMS Manufacturing & SMT Lines · Guadalajara, JAL',
          roles: 'Test Manager · Equipment Engineering · Sourcing Manager',
          status: 'Verified · 98%'
        },
        {
          company: 'Power Electronics Assembly · Tijuana, BC',
          roles: 'Engineering Director · Technical Purchasing · Facilities',
          status: 'Verified · 97%'
        },
        {
          company: 'Sensors & Industrial Controls · Reynosa, TAMPS',
          roles: 'Plant Manager · Automation · MRO Purchasing',
          status: 'Verified · 98%'
        }
      ],
      alimentos: [
        {
          company: 'Automated Food Processing & Packaging · Toluca, EDOMEX',
          roles: 'Plant Manager · Maintenance · Machinery Procurement',
          status: 'Verified · 97%'
        },
        {
          company: 'High-Speed Beverage & Bottling · Guadalajara, JAL',
          roles: 'Project Engineering · Supply Chain · Operations',
          status: 'Verified · 99%'
        },
        {
          company: 'Dairy & Cold-Chain Logistics · Torreón, COAH',
          roles: 'Industrial Director · Automation · Strategic Sourcing',
          status: 'Verified · 96%'
        }
      ]
    }
  };

  const VIDEO_FORMATS = {
    es: {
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
    },
    en: {
      producto: {
        code: 'FORMAT 01 · PRODUCT & MACHINERY',
        duration: '60–90 sec · 16:9 & 9:16',
        title: 'Technical showcase of equipment, machinery, and applications',
        desc: 'Visualize internal processes, tolerances, and competitive advantages without halting production lines or funding traditional crews.',
        segments: [
          { step: '01 · Hook', text: 'Plant operational pain point' },
          { step: '02 · AI Demo', text: 'Technical process showcase' },
          { step: '03 · Proof', text: 'Efficiency KPIs & ROI' },
          { step: '04 · CTA', text: 'Direct quote request' }
        ]
      },
      corporativo: {
        code: 'FORMAT 02 · CORPORATE & TRADE SHOWS',
        duration: '90–120 sec · EN / ES',
        title: 'Executive brand presentation for RFPs and industrial expos',
        desc: 'Built for trade-show booths, corporate websites, and executive sales pitches to binational buying committees.',
        segments: [
          { step: '01 · Authority', text: 'Installed capacity & reach' },
          { step: '02 · Portfolio', text: 'B2B solution lines' },
          { step: '03 · Trust', text: 'Certifications & sectors' },
          { step: '04 · Contact', text: 'Bilingual consultative close' }
        ]
      },
      explicativo: {
        code: 'FORMAT 03 · EXPLAINER & CAMPAIGNS',
        duration: '30–60 sec · LinkedIn / Ads',
        title: 'Agile capsules for B2B paid media, outbound, and prospecting',
        desc: 'Designed to stop the scroll on LinkedIn and lift reply rates inside outbound email sequences.',
        segments: [
          { step: '01 · Challenge', text: 'Industrial bottleneck' },
          { step: '02 · Solution', text: 'Clear value proposition' },
          { step: '03 · Outcome', text: 'Manufacturing impact' },
          { step: '04 · Action', text: 'Book call or AI chat' }
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     4. GLOBAL APP STATE (Theme, Language, Active Interactive Tabs)
     ------------------------------------------------------------------------ */
  function readStored(key, allowed, fallback) {
    try {
      const val = localStorage.getItem(key);
      return allowed.includes(val) ? val : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStored(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Ignore storage restrictions
    }
  }

  const appState = {
    theme: readStored(THEME_KEY, ['dark', 'light'], 'light'),
    lang: readStored(LANG_KEY, ['es', 'en'], 'es'),
    activeSector: 'automotriz',
    activeVideo: 'producto'
  };

  function t(path) {
    const parts = path.split('.');
    let node = I18N[appState.lang] || I18N.es;
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return path;
      }
    }
    return node;
  }

  function getSectionLabel(sectionId) {
    const meta = SECTION_META[sectionId] || SECTION_META.inicio;
    return meta.label[appState.lang] || meta.label.es;
  }

  function getSectionProactive(sectionId) {
    const meta = SECTION_META[sectionId];
    if (!meta || !meta.proactive) return null;
    return meta.proactive[appState.lang] || meta.proactive.es;
  }

  function getSectionQuickReplies(sectionId) {
    const meta = SECTION_META[sectionId] || SECTION_META.inicio;
    return (meta.quickReplies && (meta.quickReplies[appState.lang] || meta.quickReplies.es)) || [];
  }

  /* ------------------------------------------------------------------------
     5. THEME SWITCHER (LIGHT / DARK)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleLabel = document.getElementById('theme-toggle-label');

  function applyTheme(theme) {
    appState.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', appState.theme);
    writeStored(THEME_KEY, appState.theme);
    updateThemeButtonCopy();
  }

  function updateThemeButtonCopy() {
    if (!themeToggleBtn) return;
    const isLight = appState.theme === 'light';
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isLight ? t('theme.lightLabel') : t('theme.darkLabel');
    }
    const aria = isLight ? t('theme.toDarkAria') : t('theme.toLightAria');
    themeToggleBtn.setAttribute('aria-label', aria);
    themeToggleBtn.setAttribute('title', aria);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(appState.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     6. LANGUAGE SWITCHER (ES / EN)
     ------------------------------------------------------------------------ */
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const metaDescEl = document.getElementById('meta-description');

  function applyLanguage(lang, options = { userTriggered: false }) {
    appState.lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.setAttribute('lang', appState.lang);
    writeStored(LANG_KEY, appState.lang);

    document.title = t('meta.title');
    if (metaDescEl) metaDescEl.setAttribute('content', t('meta.description'));

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === appState.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update static i18n nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    // Update theme label and chatbot static aria/titles
    updateThemeButtonCopy();
    updateChatStaticTranslations();

    // Re-render dynamic interactive panels
    renderProspekta(appState.activeSector);
    renderVideoFormat(appState.activeVideo);

    // Refresh chatbot section label, quick replies & visible proactive/welcome text
    if (chatActiveSectionLabel) {
      chatActiveSectionLabel.textContent = getSectionLabel(chatState.activeSection);
    }
    renderQuickReplies(chatState.activeSection);

    if (options.userTriggered) {
      refreshUntouchedChatGreetings();
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      if (selected && selected !== appState.lang) {
        applyLanguage(selected, { userTriggered: true });
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. HEADER & MOBILE NAVIGATION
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
     8. INTERACTIVE SERVICE PREVIEWS (Prospekta & Videos IA)
     ------------------------------------------------------------------------ */
  const prospektaRowsEl = document.getElementById('prospekta-rows');
  const prospektaCountEl = document.getElementById('prospekta-count');
  const prospektaButtons = document.querySelectorAll('#prospekta .filter-chip');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProspekta(sector) {
    appState.activeSector = sector;
    const dataset = PROSPEKTA_DATA[appState.lang] || PROSPEKTA_DATA.es;
    const items = dataset[sector] || dataset.automotriz;
    if (prospektaCountEl) {
      prospektaCountEl.textContent = `${items.length} ${t('prospekta.countSuffix')}`;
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

  const videoStageEl = document.getElementById('video-preview-stage');
  const videoButtons = document.querySelectorAll('#video-format-tabs .filter-chip');

  function renderVideoFormat(key) {
    appState.activeVideo = key;
    const dataset = VIDEO_FORMATS[appState.lang] || VIDEO_FORMATS.es;
    const fmt = dataset[key] || dataset.producto;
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

  /* ------------------------------------------------------------------------
     9. CONTACT FORM HANDLER (Connected to n8n Webhook)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  const contactSubmitBtn = document.getElementById('contact-submit');

  if (contactForm && contactFeedback) {
    let isSubmittingContact = false;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmittingContact) return;

      const nombre = contactForm.nombre.value.trim();
      const empresa = contactForm.empresa.value.trim();
      const email = contactForm.correo.value.trim();
      const servicio = contactForm.servicio.value;
      const selectedOpt = contactForm.servicio.options[contactForm.servicio.selectedIndex];
      const servicioLabel = selectedOpt ? selectedOpt.textContent : servicio;
      const que_vende = contactForm.mensaje.value.trim();

      if (!nombre || !empresa || !email || !que_vende) {
        contactFeedback.textContent = t('contact.errMissing');
        contactFeedback.classList.add('is-error', 'is-visible');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        contactFeedback.textContent = t('contact.errEmail');
        contactFeedback.classList.add('is-error', 'is-visible');
        return;
      }

      isSubmittingContact = true;
      contactFeedback.classList.remove('is-visible', 'is-error');
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = t('contact.fSending');
      }

      const payload = {
        origen: 'formulario_web',
        session_id: chatState.sessionId,
        nombre,
        empresa,
        email,
        servicio,
        que_vende,
        idioma: appState.lang,
        seccion: 'Contacto',
        url: window.location.href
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

        const raw = await response.json();
        const data = Array.isArray(raw) ? raw[0] : raw;

        if (!data || data.ok !== true) {
          throw new Error('Webhook did not confirm ok: true');
        }

        const formatter = t('contact.successMsg');
        contactFeedback.textContent =
          typeof formatter === 'function'
            ? formatter(nombre, empresa, servicioLabel, email)
            : '';
        contactFeedback.classList.remove('is-error');
        contactFeedback.classList.add('is-visible');
        contactForm.reset();
      } catch (err) {
        contactFeedback.textContent = t('contact.errServer');
        contactFeedback.classList.add('is-error', 'is-visible');
        console.error('[Levitze Contact Form] Error al enviar solicitud a n8n:', err);
      } finally {
        isSubmittingContact = false;
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.textContent = t('contact.fSubmit');
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. PROACTIVE SCROLL-AWARE n8n CHATBOT WIDGET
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
      // Ignore storage errors
    }
  }

  const chatState = {
    sessionId: getOrCreateSessionId(),
    activeSection: 'inicio',
    lastProactiveSection: null,
    isOpen: false,
    isSending: false,
    hasUserSpoken: false,
    unreadCount: 0,
    dwellTimer: null,
    history: [], // { role: 'user' | 'assistant', content: string, proactiveSection?: string }
    shownProactiveSections: loadShownSections()
  };

  // DOM References
  const chatPanel = document.getElementById('chat-panel');
  const chatLauncher = document.getElementById('chat-launcher');
  const chatCloseBtn = document.getElementById('chat-close-btn');
  const chatBadge = document.getElementById('chat-badge');
  const chatStatusDot = document.getElementById('chat-status-dot');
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

  function updateChatStaticTranslations() {
    if (chatStatusDot) chatStatusDot.setAttribute('title', t('chat.online'));
    if (chatCloseBtn) chatCloseBtn.setAttribute('aria-label', t('chat.closeAria'));
    if (chatLauncher) chatLauncher.setAttribute('aria-label', t('chat.openAria'));
    if (chatSendBtn) chatSendBtn.setAttribute('aria-label', t('chat.sendAria'));
  }

  function formatChatText(text) {
    const escaped = escapeHtml(text);
    return escaped
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br />');
  }

  function getCurrentTimeLabel() {
    const locale = appState.lang === 'en' ? 'en-US' : 'es-MX';
    return new Date().toLocaleTimeString(locale, {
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

  function showProactiveBubble(sectionId, message) {
    if (!proactiveBubble || chatState.isOpen) return;
    chatState.lastProactiveSection = sectionId;
    if (proactiveTag) {
      proactiveTag.textContent = `${t('chat.proactiveBrandPrefix')} · ${getSectionLabel(sectionId)}`;
    }
    if (proactiveText) proactiveText.innerHTML = formatChatText(message);
    proactiveBubble.classList.add('is-visible');
  }

  function scrollMessagesToBottom() {
    if (!chatMessagesEl) return;
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function appendSectionDivider(sectionId) {
    if (!chatMessagesEl) return;
    const div = document.createElement('div');
    div.className = 'chat-section-divider';
    div.dataset.dividerSection = sectionId;
    div.textContent = `${t('chat.sectionDividerPrefix')} ${getSectionLabel(sectionId)}`;
    chatMessagesEl.appendChild(div);
  }

  function appendMessage(role, content, options = {}) {
    if (!chatMessagesEl) return null;
    const wrapper = document.createElement('div');
    wrapper.className = `chat-msg chat-msg--${role}${options.isError ? ' chat-msg--error' : ''}`;
    if (options.proactiveSection) {
      wrapper.dataset.proactiveSection = options.proactiveSection;
    }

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
    return wrapper;
  }

  // When switching ES <-> EN before user has sent any messages, refresh proactive/welcome greetings cleanly
  function refreshUntouchedChatGreetings() {
    if (proactiveBubble && proactiveBubble.classList.contains('is-visible') && chatState.lastProactiveSection) {
      const updatedMsg =
        getSectionProactive(chatState.lastProactiveSection) || getSectionProactive('inicio');
      if (updatedMsg) {
        showProactiveBubble(chatState.lastProactiveSection, updatedMsg);
      }
    }

    if (!chatMessagesEl) return;
    chatMessagesEl.querySelectorAll('[data-divider-section]').forEach((div) => {
      const sec = div.dataset.dividerSection;
      div.textContent = `${t('chat.sectionDividerPrefix')} ${getSectionLabel(sec)}`;
    });

    if (!chatState.hasUserSpoken) {
      chatMessagesEl.querySelectorAll('[data-proactive-section]').forEach((msgEl) => {
        const sec = msgEl.dataset.proactiveSection;
        const translated = getSectionProactive(sec) || getSectionProactive('inicio');
        const bubble = msgEl.querySelector('.chat-bubble');
        if (bubble && translated) {
          bubble.innerHTML = formatChatText(translated);
        }
      });

      chatState.history = chatState.history.map((item) => {
        if (item.proactiveSection) {
          const translated =
            getSectionProactive(item.proactiveSection) || getSectionProactive('inicio');
          return { ...item, content: translated || item.content };
        }
        return item;
      });
    }
  }

  let typingEl = null;

  function showTypingIndicator() {
    if (!chatMessagesEl || typingEl) return;
    typingEl = document.createElement('div');
    typingEl.className = 'chat-msg chat-msg--assistant';
    typingEl.setAttribute('aria-label', t('chat.typingAria'));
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
    const replies = getSectionQuickReplies(sectionId);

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

  function setChatOpen(open, options = {}) {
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

      if (chatState.history.length === 0 && !options.skipAutoGreeting) {
        const secForGreeting = getSectionProactive(chatState.activeSection)
          ? chatState.activeSection
          : 'inicio';
        const greeting = getSectionProactive(secForGreeting);
        chatState.shownProactiveSections.add(secForGreeting);
        saveShownSections(chatState.shownProactiveSections);
        appendMessage('assistant', greeting, { proactiveSection: secForGreeting });
        chatState.history.push({
          role: 'assistant',
          content: greeting,
          proactiveSection: secForGreeting
        });
      }

      scrollMessagesToBottom();
      setTimeout(() => {
        if (chatInput) chatInput.focus();
      }, 180);
    }
  }

  function openChat(options = {}) {
    setChatOpen(true, options);
  }

  function closeChat() {
    setChatOpen(false);
  }

  function triggerProactiveMessage(sectionId) {
    const proactiveTextMsg = getSectionProactive(sectionId);
    if (!proactiveTextMsg) return;
    if (chatState.activeSection !== sectionId) return;
    if (chatState.shownProactiveSections.has(sectionId)) return;
    if (chatState.isSending) return;

    chatState.shownProactiveSections.add(sectionId);
    saveShownSections(chatState.shownProactiveSections);

    if (chatState.history.length > 0) {
      appendSectionDivider(sectionId);
    }

    appendMessage('assistant', proactiveTextMsg, { proactiveSection: sectionId });
    chatState.history.push({
      role: 'assistant',
      content: proactiveTextMsg,
      proactiveSection: sectionId
    });

    if (!chatState.isOpen) {
      chatState.unreadCount += 1;
      updateBadge();
      showProactiveBubble(sectionId, proactiveTextMsg);
    }
  }

  function setActiveSection(sectionId) {
    if (!SECTION_META[sectionId]) return;
    const isNew = chatState.activeSection !== sectionId;

    chatState.activeSection = sectionId;
    updateActiveNav(sectionId);

    if (chatActiveSectionLabel) {
      chatActiveSectionLabel.textContent = getSectionLabel(sectionId);
    }
    renderQuickReplies(sectionId);

    if (isNew || !chatState.dwellTimer) {
      if (chatState.dwellTimer) {
        clearTimeout(chatState.dwellTimer);
        chatState.dwellTimer = null;
      }

      if (getSectionProactive(sectionId) && !chatState.shownProactiveSections.has(sectionId)) {
        chatState.dwellTimer = setTimeout(() => {
          chatState.dwellTimer = null;
          triggerProactiveMessage(sectionId);
        }, DWELL_MS);
      }
    }
  }

  /* ------------------------------------------------------------------------
     11. SEND MESSAGE TO n8n WEBHOOK (Includes "idioma": "es" | "en")
     ------------------------------------------------------------------------ */
  async function sendUserMessage(rawText) {
    const mensaje = rawText.trim();
    if (!mensaje || chatState.isSending) return;

    chatState.isSending = true;
    chatState.hasUserSpoken = true;
    if (chatSendBtn) chatSendBtn.disabled = true;
    if (chatInput) chatInput.value = '';

    const historial = chatState.history.slice(-16).map((item) => ({
      role: item.role,
      content: item.content
    }));

    appendMessage('user', mensaje);
    chatState.history.push({ role: 'user', content: mensaje });
    showTypingIndicator();

    const payload = {
      session_id: chatState.sessionId,
      evento: 'mensaje',
      mensaje,
      historial,
      seccion: chatState.activeSection,
      idioma: appState.lang,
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

      const finalReply = replyText || t('chat.fallbackReply');
      appendMessage('assistant', finalReply);
      chatState.history.push({ role: 'assistant', content: finalReply });
    } catch (err) {
      removeTypingIndicator();
      appendMessage('assistant', t('chat.errorReply'), { isError: true });
      console.error('[Levitze Chatbot] Error al consultar webhook n8n:', err);
    } finally {
      chatState.isSending = false;
      if (chatSendBtn) chatSendBtn.disabled = false;
      if (chatInput && chatState.isOpen) chatInput.focus();
    }
  }

  /* ------------------------------------------------------------------------
     12. WIDGET EVENT LISTENERS & SERVICE CTA TRIGGERS
     ------------------------------------------------------------------------ */
  const SERVICE_INQUIRY_PROMPTS = {
    prospekta: {
      es: 'Quiero información sobre Prospekta B2B',
      en: 'I want information about Prospekta B2B'
    },
    agentes: {
      es: 'Quiero información sobre Agentes de IA & Automatización',
      en: 'I want information about AI Agents & Automation'
    },
    videos: {
      es: 'Quiero información sobre Videos con IA & Producción Audiovisual',
      en: 'I want information about AI Videos & Audiovisual Production'
    },
    contenidos: {
      es: 'Quiero información sobre Desarrollo de Contenidos & Medios',
      en: 'I want information about Content Development & Media'
    },
    'mexico-industry': {
      es: 'Quiero información sobre México Industry',
      en: 'I want information about Mexico Industry'
    }
  };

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

  document.querySelectorAll('[data-chat-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSection = btn.getAttribute('data-chat-section');
      if (!targetSection || !SECTION_META[targetSection]) return;

      chatState.activeSection = targetSection;
      chatState.shownProactiveSections.add(targetSection);
      saveShownSections(chatState.shownProactiveSections);

      if (chatActiveSectionLabel) {
        chatActiveSectionLabel.textContent = getSectionLabel(targetSection);
      }
      renderQuickReplies(targetSection);
      openChat({ skipAutoGreeting: true });

      const promptConfig = SERVICE_INQUIRY_PROMPTS[targetSection];
      const serviceName = getSectionLabel(targetSection);
      const inquiryMessage = promptConfig
        ? promptConfig[appState.lang] || promptConfig.es
        : appState.lang === 'en'
          ? `I want information about ${serviceName}`
          : `Quiero información sobre ${serviceName}`;

      sendUserMessage(inquiryMessage);
    });
  });

  /* ------------------------------------------------------------------------
     13. INTERSECTION OBSERVER — REAL-TIME SECTION DETECTION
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
        rootMargin: '-62px 0px -15% 0px',
        threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.8]
      }
    );

    trackedSections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     14. INITIALIZATION
     ------------------------------------------------------------------------ */
  applyTheme(appState.theme);
  applyLanguage(appState.lang, { userTriggered: false });
  setActiveSection('inicio');
})();
