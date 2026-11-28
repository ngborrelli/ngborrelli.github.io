/**
 * Traducciones del portfolio.
 *
 * El español es el idioma fuente: vive directamente en `index.html` y no
 * necesita diccionario. Para inglés y portugués se traduce por texto exacto
 * normalizado (`text`), por bloques con marcado (`html`) y por atributos
 * (`attrs`, usado en aria-label, placeholder y title).
 *
 * Al agregar o cambiar textos en el HTML hay que actualizar las claves
 * correspondientes en `en` y `pt`.
 */

export const LANGUAGES = {
  es: { code: 'ES', label: 'Español', htmlLang: 'es', locale: 'es_AR' },
  en: { code: 'EN', label: 'English', htmlLang: 'en', locale: 'en_US' },
  pt: { code: 'PT', label: 'Português', htmlLang: 'pt-BR', locale: 'pt_BR' },
};

export const META = {
  es: {
    title: 'Nicolás G. Borrelli — Desarrollador Front-end & AWS Certified',
    description:
      'Portfolio de Nicolás G. Borrelli, desarrollador front-end en Buenos Aires. Interfaces con HTML, CSS, SASS, JavaScript y React; experiencia en back-end con APIs, bases de datos y servidores AWS, e incorporación de herramientas de IA en el flujo de trabajo. Certificado AWS Cloud Practitioner y en preparación para Solutions Architect.',
    ogDescription:
      'Interfaces web claras, rápidas y accesibles. Front-end con HTML, CSS, SASS, JavaScript y React, experiencia en back-end (APIs, bases de datos, servidores AWS) y herramientas de IA aplicadas al desarrollo.',
    keywords:
      'Nicolás Borrelli, desarrollador front-end, frontend developer, backend developer, React, JavaScript, SASS, APIs REST, bases de datos, SQL, servidores AWS, inteligencia artificial, herramientas de IA, automatización, AWS Cloud Practitioner, AWS Solutions Architect, portfolio, Buenos Aires',
    imageAlt: 'Nicolás G. Borrelli — Desarrollador Front-end y AWS Certified',
  },
  en: {
    title: 'Nicolás G. Borrelli — Front-end Developer & AWS Certified',
    description:
      'Portfolio of Nicolás G. Borrelli, a front-end developer based in Buenos Aires. Interfaces built with HTML, CSS, SASS, JavaScript and React; back-end experience with APIs, databases and AWS servers, plus AI tools in the workflow. AWS Certified Cloud Practitioner and preparing for Solutions Architect.',
    ogDescription:
      'Clear, fast and accessible web interfaces. Front-end with HTML, CSS, SASS, JavaScript and React, back-end experience (APIs, databases, AWS servers) and AI tools applied to development.',
    keywords:
      'Nicolás Borrelli, front-end developer, frontend developer, backend developer, React, JavaScript, SASS, REST APIs, databases, SQL, AWS servers, artificial intelligence, AI tools, automation, AWS Cloud Practitioner, AWS Solutions Architect, portfolio, Buenos Aires',
    imageAlt: 'Nicolás G. Borrelli — Front-end Developer and AWS Certified',
  },
  pt: {
    title: 'Nicolás G. Borrelli — Desenvolvedor Front-end & AWS Certified',
    description:
      'Portfólio de Nicolás G. Borrelli, desenvolvedor front-end em Buenos Aires. Interfaces com HTML, CSS, SASS, JavaScript e React; experiência em back-end com APIs, bancos de dados e servidores AWS, além de ferramentas de IA no fluxo de trabalho. Certificado AWS Cloud Practitioner e em preparação para Solutions Architect.',
    ogDescription:
      'Interfaces web claras, rápidas e acessíveis. Front-end com HTML, CSS, SASS, JavaScript e React, experiência em back-end (APIs, bancos de dados, servidores AWS) e ferramentas de IA aplicadas ao desenvolvimento.',
    keywords:
      'Nicolás Borrelli, desenvolvedor front-end, frontend developer, backend developer, React, JavaScript, SASS, APIs REST, bancos de dados, SQL, servidores AWS, inteligência artificial, ferramentas de IA, automação, AWS Cloud Practitioner, AWS Solutions Architect, portfólio, Buenos Aires',
    imageAlt: 'Nicolás G. Borrelli — Desenvolvedor Front-end e AWS Certified',
  },
};

export const UI = {
  es: {
    navOpen: 'Abrir menú de navegación',
    navClose: 'Cerrar menú de navegación',
    copy: 'Copiar email',
    copyError: 'No se pudo copiar',
    copied: '¡Copiado!',
    formRequired: 'Este campo es obligatorio.',
    formName: 'Escribí tu nombre completo.',
    formEmail: 'Ingresá un email válido, por ejemplo nombre@dominio.com.',
    formMessage: 'Contame un poco más: al menos 10 caracteres.',
    formSummary: 'Revisá los campos marcados antes de enviar.',
    formSending: 'Enviando mensaje…',
    formSuccess: '¡Gracias por escribirme! Te responderé a la brevedad.',
    formError:
      'No pudimos enviar el mensaje. Probá de nuevo o escribime a {email}.',
    formMailto:
      'Abrimos tu cliente de correo con el mensaje listo para enviar. Si no se abrió, escribime directamente a {email}.',
  },
  en: {
    navOpen: 'Open navigation menu',
    navClose: 'Close navigation menu',
    copy: 'Copy email',
    copyError: "Couldn't copy",
    copied: 'Copied!',
    formRequired: 'This field is required.',
    formName: 'Enter your full name.',
    formEmail: 'Enter a valid email, for example name@domain.com.',
    formMessage: 'Tell me a bit more: at least 10 characters.',
    formSummary: 'Please review the highlighted fields before sending.',
    formSending: 'Sending message…',
    formSuccess: "Thanks for writing! I'll get back to you shortly.",
    formError:
      "We couldn't send your message. Please try again or write to {email}.",
    formMailto:
      "We opened your email client with the message ready to send. If it didn't open, write directly to {email}.",
  },
  pt: {
    navOpen: 'Abrir menu de navegação',
    navClose: 'Fechar menu de navegação',
    copy: 'Copiar e-mail',
    copyError: 'Não foi possível copiar',
    copied: 'Copiado!',
    formRequired: 'Este campo é obrigatório.',
    formName: 'Digite seu nome completo.',
    formEmail: 'Informe um e-mail válido, por exemplo nome@dominio.com.',
    formMessage: 'Conte um pouco mais: pelo menos 10 caracteres.',
    formSummary: 'Revise os campos marcados antes de enviar.',
    formSending: 'Enviando mensagem…',
    formSuccess: 'Obrigado por escrever! Responderei em breve.',
    formError:
      'Não foi possível enviar a mensagem. Tente novamente ou escreva para {email}.',
    formMailto:
      'Abrimos seu cliente de e-mail com a mensagem pronta para enviar. Se ele não abrir, escreva diretamente para {email}.',
  },
};

export const TRANSLATIONS = {
  en: {
    text: {
      'Saltar al contenido': 'Skip to content',

      Inicio: 'Home',
      Perfil: 'Profile',
      Experiencia: 'Experience',
      Proyectos: 'Projects',
      Stack: 'Stack',
      Formación: 'Education',
      Contacto: 'Contact',
      Hablemos: "Let's talk",

      'Disponible para nuevos desafíos': 'Available for new challenges',
      'Desarrollador Front-end': 'Front-end Developer',
      'Construyo interfaces web claras, rápidas y accesibles con HTML, CSS, SASS, JavaScript y React. Complemento ese perfil con experiencia en back-end —APIs, bases de datos y servidores en AWS— y con herramientas de IA aplicadas al desarrollo, buscando siempre soluciones simples, escalables y bien documentadas.':
        'I build clear, fast and accessible web interfaces with HTML, CSS, SASS, JavaScript and React. I complement that profile with back-end experience —APIs, databases and AWS servers— and with AI tools applied to development, always aiming for simple, scalable and well-documented solutions.',
      'Contacto directo': 'Direct contact',
      'Ver experiencia': 'View experience',
      'Descargar CV': 'Download CV',
      'Bachiller Técnico · ORT Argentina':
        'Technical High School Diploma · ORT Argentina',
      Validada: 'Verified',

      'Sobre mí': 'About me',
      'Un perfil híbrido entre el detalle del front-end, la lógica del back-end y la mirada estructural de la nube.':
        'A hybrid profile that combines front-end detail, back-end logic and a structural view of the cloud.',
      'Soy desarrollador front-end con una base técnica orientada a crear interfaces web modernas, dinámicas y eficientes. Mi trayectoria combina rigor lógico, creatividad visual y una curiosidad constante por la arquitectura en la nube.':
        "I'm a front-end developer with a technical foundation focused on building modern, dynamic and efficient web interfaces. My background combines logical rigour, visual creativity and a constant curiosity about cloud architecture.",
      'Me destaco por la proactividad, el pensamiento analítico frente a problemas inéditos y el compromiso con las buenas prácticas: diseño adaptativo accesible, código limpio y trabajo colaborativo. Incorporo herramientas de IA para investigar, prototipar y automatizar tareas, siempre con criterio propio y revisión humana.':
        'I stand out for my proactivity, analytical thinking when facing unfamiliar problems and a commitment to best practices: accessible responsive design, clean code and collaborative work. I use AI tools to research, prototype and automate tasks, always with my own judgement and human review.',
      'Código claro, modular y mantenible':
        'Clear, modular and maintainable code',
      'Accesibilidad y diseño responsive':
        'Accessibility and responsive design',
      'Aprendizaje continuo y curiosidad técnica':
        'Continuous learning and technical curiosity',
      'Comunicación y trabajo en equipo': 'Communication and teamwork',
      '+2 años': '+2 years',
      'Desarrollo web y ReactJS en entornos reales.':
        'Web development and ReactJS in real-world environments.',
      Idiomas: 'Languages',
      'Cloud Practitioner validado · Solutions Architect en curso.':
        'Validated Cloud Practitioner · Solutions Architect in progress.',
      'First Certificate in English · Portugués fluido.':
        'First Certificate in English · Fluent Portuguese.',
      'Bachiller Técnico en Tecnología y Comunicación.':
        'Technical High School Diploma in Technology and Communication.',

      Trayectoria: 'Career',
      'Experiencia profesional': 'Professional experience',
      'Desarrollo de producto, resolución de problemas y criterio audiovisual: dos recorridos que se complementan.':
        'Product development, problem solving and audiovisual judgement: two paths that complement each other.',
      'Historial profesional': 'Professional history',
      'Desarrollo de software': 'Software development',
      'Programador Front-end': 'Front-end Developer',
      'Colaboración en empresa familiar · Remoto / Híbrido':
        'Family business collaboration · Remote / Hybrid',
      'Bases de datos': 'Databases',
      'Multimedia & audiovisual': 'Multimedia & audiovisual',
      'Editor de Video Independiente': 'Independent Video Editor',
      'Freelance · Proyectos audiovisuales':
        'Freelance · Audiovisual projects',
      Herramientas: 'Tools',
      'Diseño sonoro': 'Sound design',

      'Proyectos y casos de trabajo': 'Projects & case studies',
      'Una selección de trabajos que muestran cómo aplico el criterio técnico, el detalle visual y la mirada de producto.':
        'A selection of work that shows how I apply technical judgement, visual detail and a product mindset.',
      'Trabajo seleccionado': 'Selected work',
      Multimedia: 'Multimedia',
      'Colaboración en la empresa familiar':
        'Family business collaboration',
      'Desarrollo y mantenimiento de pantallas y componentes reutilizables para aplicaciones internas, con foco en claridad, consistencia y rendimiento.':
        'Development and maintenance of reusable screens and components for internal applications, focused on clarity, consistency and performance.',
      Consultar: 'Get in touch',
      'Portfolio editorial personal': 'Personal editorial portfolio',
      'Diseño y desarrollo de este sitio: arquitectura SCSS modular, JavaScript nativo, SEO on-page, accesibilidad y una carga optimizada sin librerías externas.':
        'Design and development of this site: modular SCSS architecture, vanilla JavaScript, on-page SEO, accessibility and optimised loading with no external libraries.',
      'Laboratorio de servicios AWS': 'AWS services lab',
      'Exploración práctica de servicios cloud: cómputo, almacenamiento, redes y serverless, como base para la certificación Solutions Architect.':
        'Hands-on exploration of cloud services: compute, storage, networking and serverless, as a foundation for the Solutions Architect certification.',
      'Post-producción audiovisual': 'Audiovisual post-production',
      'Montaje, corrección de color y sincronización de audio para proyectos independientes, con criterio narrativo y atención al detalle.':
        'Editing, colour correction and audio synchronisation for independent projects, with narrative judgement and attention to detail.',

      Capacidades: 'Capabilities',
      '01 / Frontend': '01 / Frontend',
      '02 / Backend & Cloud': '02 / Backend & Cloud',
      '03 / Tooling': '03 / Tooling',
      '04 / Multimedia': '04 / Multimedia',
      'Habilidades & stack técnico': 'Skills & tech stack',
      'Competencias agrupadas por área funcional, desde la interfaz y el back-end hasta la infraestructura y el trabajo en equipo.':
        'Competencies grouped by functional area, from the interface and back end to infrastructure and teamwork.',
      'Desarrollo web & UI': 'Web development & UI',
      'Interfaces modulares, accesibles y centradas en el usuario.':
        'Modular, accessible, user-centred interfaces.',
      'Backend, APIs & cloud': 'Backend, APIs & cloud',
      'Servidores AWS': 'AWS servers',
      'APIs, modelado de datos y servicios en la nube, de punta a punta.':
        'APIs, data modelling and cloud services, end to end.',
      'Herramientas & entorno': 'Tools & environment',
      'Optimización de PC / Windows / GPU':
        'PC / Windows / GPU optimisation',
      'Flujo de trabajo ordenado, automatización con IA y ajuste fino de rendimiento.':
        'Organised workflow, AI automation and fine-tuned performance.',
      'Audiovisual & edición': 'Audiovisual & editing',
      'Criterio estético y narrativo aplicado a la edición.':
        'Aesthetic and narrative judgement applied to editing.',
      IA: 'AI',
      Color: 'Color',
      Audio: 'Audio',
      Responsive: 'Responsive',
      Cloud: 'Cloud',
      '05 / Competencias': '05 / Skills',
      'Habilidades blandas': 'Soft skills',
      'Trabajo en equipo': 'Teamwork',
      Proactividad: 'Proactivity',
      'Resolución de problemas': 'Problem solving',
      'Aprendizaje continuo': 'Continuous learning',
      'Pensamiento crítico': 'Critical thinking',
      'Comunicación clara, responsabilidad y foco en resultados.':
        'Clear communication, responsibility and focus on results.',
      '06 / Idiomas': '06 / Languages',
      'Comunicación global': 'Global communication',
      Inglés: 'English',
      Portugués: 'Portuguese',
      Funcional: 'Functional',
      Español: 'Spanish',
      Nativo: 'Native',
      'Documentación técnica y equipos multinacionales.':
        'Technical documentation and multinational teams.',

      'Educación & certificaciones': 'Education & certifications',
      'Formación técnica, certificaciones cloud y cursos de especialización con proyectos evaluados.':
        'Technical education, cloud certifications and specialisation courses with assessed projects.',
      'Credenciales AWS': 'AWS credentials',
      'Amazon Web Services · Octubre 2024':
        'Amazon Web Services · October 2024',
      'Conocimientos fundamentales sobre la infraestructura global de AWS, servicios clave, seguridad, cumplimiento y modelos de facturación.':
        'Fundamental knowledge of AWS global infrastructure, key services, security, compliance and billing models.',
      'En curso': 'In progress',
      'Amazon Web Services · Actualidad': 'Amazon Web Services · Present',
      'Diseño de arquitecturas escalables, seguras y rentables; alta disponibilidad, desacoplamiento y optimización de costos.':
        'Design of scalable, secure and cost-effective architectures; high availability, decoupling and cost optimisation.',
      'Formación académica & cursos': 'Academic background & courses',
      'Título secundario técnico': 'Technical high school diploma',
      'Bachiller Técnico con Orientación en Tecnología y Comunicación':
        'Technical High School Diploma in Technology and Communication',
      'Escuelas ORT Argentina · Diciembre 2015':
        'Escuelas ORT Argentina · December 2015',
      'Formación técnica orientada a tecnologías de la información, comunicación audiovisual y pensamiento algorítmico.':
        'Technical education focused on information technology, audiovisual communication and algorithmic thinking.',
      'Cursos de especialización': 'Specialisation courses',
      'Desarrollo web, JavaScript, ReactJS & AWS':
        'Web development, JavaScript, ReactJS & AWS',
      'Desarrollo Web (HTML, CSS)': 'Web Development (HTML, CSS)',
      'Capacitaciones complementarias': 'Additional training',
      'Trabajo en Equipo y Liderazgo — SIAM (Abril 2015)':
        'Teamwork and Leadership — SIAM (April 2015)',
      'Creatividad — JVC, Lic. Manuela Pelleri Ghilardi (Junio 2015)':
        'Creativity — JVC, Lic. Manuela Pelleri Ghilardi (June 2015)',

      'Iniciemos una conversación': "Let's start a conversation",
      'Si buscás un desarrollador front-end con experiencia en back-end, manejo de herramientas de IA y pasión por la nube de AWS, resolutivo, proactivo y listo para integrarse a tu equipo, escribime. También estoy abierto a proyectos freelance y colaboraciones.':
        "If you're looking for a front-end developer with back-end experience, hands-on AI tools and a passion for AWS cloud —resourceful, proactive and ready to join your team— write to me. I'm also open to freelance projects and collaborations.",
      'Disponible para oportunidades full-time, híbridas o remotas.':
        'Available for full-time, hybrid or remote opportunities.',
      'Correo electrónico': 'Email',
      'WhatsApp / Teléfono': 'WhatsApp / Phone',
      Ubicación: 'Location',
      'Ciudad Autónoma de Buenos Aires': 'Autonomous City of Buenos Aires',
      'CABA, Argentina': 'Buenos Aires, Argentina',
      Email: 'Email',
      'Copiar email': 'Copy email',
      'Enviar un mensaje directo': 'Send a direct message',
      'Contame brevemente sobre la oportunidad o el proyecto. Te responderé a la brevedad.':
        "Tell me briefly about the opportunity or project. I'll reply shortly.",
      'Nombre completo *': 'Full name *',
      'Ej: Roberto Fernández': 'E.g. Roberto Fernández',
      'Correo electrónico *': 'Email *',
      'roberto@empresa.com': 'roberto@company.com',
      'Asunto / motivo *': 'Subject / reason *',
      'Seleccioná una opción': 'Select an option',
      'Oportunidad laboral': 'Job opportunity',
      'Proyecto freelance': 'Freelance project',
      'Consulta técnica': 'Technical enquiry',
      Otro: 'Other',
      'Mensaje *': 'Message *',
      'Hola Nicolás, nos gustaría coordinar una entrevista...':
        "Hi Nicolás, we'd like to schedule an interview...",
      'Incluí el contexto, el rol o el plazo estimado.':
        'Include the context, the role or the estimated timeline.',
      Empresa: 'Company',
      'Enviar mensaje': 'Send message',
      'Respondo personalmente cada mensaje. Tus datos se usan únicamente para contactarte.':
        'I personally reply to every message. Your data is only used to contact you.',

      'Desarrollador Front-end & AWS Certified':
        'Front-end Developer & AWS Certified',
      'Volver arriba ↑': 'Back to top ↑',
      'Nicolás G. Borrelli. Todos los derechos reservados.':
        'Nicolás G. Borrelli. All rights reserved.',
      'Diseñado y desarrollado con HTML, SCSS y Vanilla JS.':
        'Designed and developed with HTML, SCSS and Vanilla JS.',

      'Menú editorial': 'Editorial menu',
      'Índice del portfolio': 'Portfolio index',
      'Stack técnico': 'Tech stack',
      Trabajo: 'Work',
      Educación: 'Education',
      Disponible: 'Available',
      Idioma: 'Language',
    },

    html: {
      'about.credentials':
        'I hold the official <strong>AWS Cloud Practitioner</strong> certification and I am currently preparing for <strong>AWS Solutions Architect</strong>, consolidating skills to design and deploy scalable infrastructures alongside modern software solutions. I complement that profile with back-end experience: developing and consuming APIs, database management and AWS server knowledge.',
      'exp.job1.b1':
        '<strong>Development and maintenance of interfaces</strong> with HTML5, CSS3, SASS, Vanilla JavaScript and also ReactJS.',
      'exp.job1.b2':
        '<strong>Implementation of new features</strong> improving user experience and application efficiency.',
      'exp.job1.b3':
        '<strong>Collaborative version control</strong> with Git and GitHub to keep code traceable and organised.',
      'exp.job1.b4':
        '<strong>Diagnosis, debugging and performance optimisation</strong> across different browsers and screen sizes.',
      'exp.job1.impact':
        '<strong>Impact:</strong> more consistent and maintainable interfaces, with a collaborative workflow and verifiable deliveries.',
      'exp.job2.b1':
        '<strong>End-to-end editing and post-production:</strong> assembly, colour correction, grading and audio adjustments.',
      'exp.job2.b2':
        '<strong>Sound and special effects coordination and synchronisation</strong> for audiovisual projects.',
      'exp.job2.b3':
        '<strong>Proficiency with professional tools</strong> such as Sony Vegas, Adobe Premiere Pro and DaVinci Resolve.',
      'exp.job2.b4':
        "<strong>Alignment with each client's aesthetic requirements</strong>, meeting deadlines and quality standards.",
      'exp.job2.impact':
        '<strong>Impact:</strong> audiovisual pieces with clear storytelling, consistent colour and precise audio.',
      'contact.formNote':
        'Your data is used only to reply to your enquiry. If you prefer, write to me directly at <a href="mailto:nicolasgborrelli@gmail.com">nicolasgborrelli@gmail.com</a>.',
    },

    attrs: {
      'Navegación principal': 'Main navigation',
      'Abrir menú de navegación': 'Open navigation menu',
      'Cerrar menú de navegación': 'Close navigation menu',
      'Cerrar menú': 'Close menu',
      'Canales de contacto rápido': 'Quick contact channels',
      'Tecnologías principales': 'Main technologies',
      'Tarjeta de credenciales profesionales':
        'Professional credentials card',
      'Principios de trabajo': 'Work principles',
      'Datos destacados del perfil': 'Profile highlights',
      'Tecnologías utilizadas': 'Technologies used',
      'Herramientas utilizadas': 'Tools used',
      Tecnologías: 'Technologies',
      Herramientas: 'Tools',
      'Habilidades blandas': 'Soft skills',
      'Ej: Roberto Fernández': 'E.g. Roberto Fernández',
      'roberto@empresa.com': 'roberto@company.com',
      'Hola Nicolás, nos gustaría coordinar una entrevista...':
        "Hi Nicolás, we'd like to schedule an interview...",
      'Tecnologías front-end': 'Front-end technologies',
      'Tecnologías back-end y cloud': 'Back-end and cloud technologies',
      'Herramientas de desarrollo': 'Development tools',
      'Herramientas audiovisuales': 'Audiovisual tools',
      'Niveles de idioma': 'Language levels',
      'Canales de contacto': 'Contact channels',
      'Navegación del pie de página': 'Footer navigation',
      'Navegación móvil': 'Mobile navigation',
      'Volver al inicio de la página': 'Back to top',
      'Seleccionar idioma': 'Select language',
      'Idioma del sitio': 'Site language',
    },
  },

  pt: {
    text: {
      'Saltar al contenido': 'Pular para o conteúdo',

      Inicio: 'Início',
      Perfil: 'Perfil',
      Experiencia: 'Experiência',
      Proyectos: 'Projetos',
      Stack: 'Stack',
      Formación: 'Formação',
      Contacto: 'Contato',
      Hablemos: 'Vamos conversar',

      'Disponible para nuevos desafíos': 'Disponível para novos desafios',
      'Desarrollador Front-end': 'Desenvolvedor Front-end',
      'AWS Certified': 'Certificado AWS',
      'Construyo interfaces web claras, rápidas y accesibles con HTML, CSS, SASS, JavaScript y React. Complemento ese perfil con experiencia en back-end —APIs, bases de datos y servidores en AWS— y con herramientas de IA aplicadas al desarrollo, buscando siempre soluciones simples, escalables y bien documentadas.':
        'Crio interfaces web claras, rápidas e acessíveis com HTML, CSS, SASS, JavaScript e React. Complemento esse perfil com experiência em back-end —APIs, bancos de dados e servidores na AWS— e com ferramentas de IA aplicadas ao desenvolvimento, buscando sempre soluções simples, escaláveis e bem documentadas.',
      'Contacto directo': 'Contato direto',
      'Ver experiencia': 'Ver experiência',
      'Descargar CV': 'Baixar CV',
      'Bachiller Técnico · ORT Argentina':
        'Ensino Médio Técnico · ORT Argentina',
      Validada: 'Validada',

      'Sobre mí': 'Sobre mim',
      'Un perfil híbrido entre el detalle del front-end, la lógica del back-end y la mirada estructural de la nube.':
        'Um perfil híbrido entre o detalhe do front-end, a lógica do back-end e o olhar estrutural da nuvem.',
      'Soy desarrollador front-end con una base técnica orientada a crear interfaces web modernas, dinámicas y eficientes. Mi trayectoria combina rigor lógico, creatividad visual y una curiosidad constante por la arquitectura en la nube.':
        'Sou desenvolvedor front-end com uma base técnica voltada à criação de interfaces web modernas, dinâmicas e eficientes. Minha trajetória combina rigor lógico, criatividade visual e uma curiosidade constante pela arquitetura na nuvem.',
      'Me destaco por la proactividad, el pensamiento analítico frente a problemas inéditos y el compromiso con las buenas prácticas: diseño adaptativo accesible, código limpio y trabajo colaborativo. Incorporo herramientas de IA para investigar, prototipar y automatizar tareas, siempre con criterio propio y revisión humana.':
        'Destaco-me pela proatividade, pelo pensamento analítico diante de problemas inéditos e pelo compromisso com boas práticas: design responsivo acessível, código limpo e trabalho colaborativo. Incorporo ferramentas de IA para pesquisar, prototipar e automatizar tarefas, sempre com critério próprio e revisão humana.',
      'Código claro, modular y mantenible':
        'Código claro, modular e sustentável',
      'Accesibilidad y diseño responsive':
        'Acessibilidade e design responsivo',
      'Aprendizaje continuo y curiosidad técnica':
        'Aprendizagem contínua e curiosidade técnica',
      'Comunicación y trabajo en equipo': 'Comunicação e trabalho em equipe',
      '+2 años': '+2 anos',
      'Desarrollo web y ReactJS en entornos reales.':
        'Desenvolvimento web e ReactJS em ambientes reais.',
      Idiomas: 'Idiomas',
      'Cloud Practitioner validado · Solutions Architect en curso.':
        'Cloud Practitioner validado · Solutions Architect em andamento.',
      'First Certificate in English · Portugués fluido.':
        'First Certificate in English · Português fluente.',
      'Bachiller Técnico en Tecnología y Comunicación.':
        'Ensino Médio Técnico em Tecnologia e Comunicação.',

      Trayectoria: 'Trajetória',
      'Experiencia profesional': 'Experiência profissional',
      'Desarrollo de producto, resolución de problemas y criterio audiovisual: dos recorridos que se complementan.':
        'Desenvolvimento de produto, resolução de problemas e critério audiovisual: duas trajetórias que se complementam.',
      'Historial profesional': 'Histórico profissional',
      'Desarrollo de software': 'Desenvolvimento de software',
      'Programador Front-end': 'Programador Front-end',
      'Colaboración en empresa familiar · Remoto / Híbrido':
        'Colaboração em empresa familiar · Remoto / Híbrido',
      'Bases de datos': 'Bancos de dados',
      'Multimedia & audiovisual': 'Multimídia & audiovisual',
      'Editor de Video Independiente': 'Editor de Vídeo Independente',
      'Freelance · Proyectos audiovisuales':
        'Freelance · Projetos audiovisuais',
      Herramientas: 'Ferramentas',
      'Diseño sonoro': 'Design de som',

      'Proyectos y casos de trabajo': 'Projetos e estudos de caso',
      'Una selección de trabajos que muestran cómo aplico el criterio técnico, el detalle visual y la mirada de producto.':
        'Uma seleção de trabalhos que mostra como aplico o critério técnico, o detalhe visual e o olhar de produto.',
      'Trabajo seleccionado': 'Trabalho selecionado',
      Multimedia: 'Multimídia',
      'Colaboración en la empresa familiar':
        'Colaboração na empresa familiar',
      'Desarrollo y mantenimiento de pantallas y componentes reutilizables para aplicaciones internas, con foco en claridad, consistencia y rendimiento.':
        'Desenvolvimento e manutenção de telas e componentes reutilizáveis para aplicações internas, com foco em clareza, consistência e desempenho.',
      Consultar: 'Falar sobre',
      'Portfolio editorial personal': 'Portfólio editorial pessoal',
      'Diseño y desarrollo de este sitio: arquitectura SCSS modular, JavaScript nativo, SEO on-page, accesibilidad y una carga optimizada sin librerías externas.':
        'Design e desenvolvimento deste site: arquitetura SCSS modular, JavaScript nativo, SEO on-page, acessibilidade e carregamento otimizado sem bibliotecas externas.',
      'Laboratorio de servicios AWS': 'Laboratório de serviços AWS',
      'Exploración práctica de servicios cloud: cómputo, almacenamiento, redes y serverless, como base para la certificación Solutions Architect.':
        'Exploração prática de serviços em nuvem: computação, armazenamento, redes e serverless, como base para a certificação Solutions Architect.',
      'Post-producción audiovisual': 'Pós-produção audiovisual',
      'Montaje, corrección de color y sincronización de audio para proyectos independientes, con criterio narrativo y atención al detalle.':
        'Montagem, correção de cor e sincronização de áudio para projetos independentes, com critério narrativo e atenção ao detalhe.',

      Capacidades: 'Capacidades',
      '01 / Frontend': '01 / Frontend',
      '02 / Backend & Cloud': '02 / Backend & Nuvem',
      '03 / Tooling': '03 / Ferramentas',
      '04 / Multimedia': '04 / Multimídia',
      'Habilidades & stack técnico': 'Habilidades & stack técnico',
      'Competencias agrupadas por área funcional, desde la interfaz y el back-end hasta la infraestructura y el trabajo en equipo.':
        'Competências agrupadas por área funcional, da interface e do back-end à infraestrutura e ao trabalho em equipe.',
      'Desarrollo web & UI': 'Desenvolvimento web & UI',
      'Interfaces modulares, accesibles y centradas en el usuario.':
        'Interfaces modulares, acessíveis e centradas no usuário.',
      'Backend, APIs & cloud': 'Backend, APIs & nuvem',
      'Servidores AWS': 'Servidores AWS',
      'APIs, modelado de datos y servicios en la nube, de punta a punta.':
        'APIs, modelagem de dados e serviços na nuvem, de ponta a ponta.',
      'Herramientas & entorno': 'Ferramentas & ambiente',
      'Optimización de PC / Windows / GPU':
        'Otimização de PC / Windows / GPU',
      'Flujo de trabajo ordenado, automatización con IA y ajuste fino de rendimiento.':
        'Fluxo de trabalho organizado, automação com IA e ajuste fino de desempenho.',
      'Audiovisual & edición': 'Audiovisual & edição',
      'Criterio estético y narrativo aplicado a la edición.':
        'Critério estético e narrativo aplicado à edição.',
      IA: 'IA',
      Color: 'Cor',
      Audio: 'Áudio',
      Responsive: 'Responsivo',
      Cloud: 'Nuvem',
      '05 / Competencias': '05 / Competências',
      'Habilidades blandas': 'Habilidades comportamentais',
      'Trabajo en equipo': 'Trabalho em equipe',
      Proactividad: 'Proatividade',
      'Resolución de problemas': 'Resolução de problemas',
      'Aprendizaje continuo': 'Aprendizagem contínua',
      'Pensamiento crítico': 'Pensamento crítico',
      'Comunicación clara, responsabilidad y foco en resultados.':
        'Comunicação clara, responsabilidade e foco em resultados.',
      '06 / Idiomas': '06 / Idiomas',
      'Comunicación global': 'Comunicação global',
      Inglés: 'Inglês',
      Portugués: 'Português',
      Funcional: 'Funcional',
      Español: 'Espanhol',
      Nativo: 'Nativo',
      'Documentación técnica y equipos multinacionales.':
        'Documentação técnica e equipes multinacionais.',

      'Educación & certificaciones': 'Educação & certificações',
      'Formación técnica, certificaciones cloud y cursos de especialización con proyectos evaluados.':
        'Formação técnica, certificações em nuvem e cursos de especialização com projetos avaliados.',
      'Credenciales AWS': 'Credenciais AWS',
      'Amazon Web Services · Octubre 2024':
        'Amazon Web Services · Outubro de 2024',
      'Conocimientos fundamentales sobre la infraestructura global de AWS, servicios clave, seguridad, cumplimiento y modelos de facturación.':
        'Conhecimentos fundamentais sobre a infraestrutura global da AWS, serviços principais, segurança, conformidade e modelos de cobrança.',
      'En curso': 'Em andamento',
      'Amazon Web Services · Actualidad': 'Amazon Web Services · Atualidade',
      'Diseño de arquitecturas escalables, seguras y rentables; alta disponibilidad, desacoplamiento y optimización de costos.':
        'Design de arquiteturas escaláveis, seguras e econômicas; alta disponibilidade, desacoplamento e otimização de custos.',
      'Formación académica & cursos': 'Formação acadêmica & cursos',
      'Título secundario técnico': 'Título de ensino médio técnico',
      'Bachiller Técnico con Orientación en Tecnología y Comunicación':
        'Ensino Médio Técnico com Orientação em Tecnologia e Comunicação',
      'Escuelas ORT Argentina · Diciembre 2015':
        'Escolas ORT Argentina · Dezembro de 2015',
      'Formación técnica orientada a tecnologías de la información, comunicación audiovisual y pensamiento algorítmico.':
        'Formação técnica voltada a tecnologias da informação, comunicação audiovisual e pensamento algorítmico.',
      'Cursos de especialización': 'Cursos de especialização',
      'Desarrollo web, JavaScript, ReactJS & AWS':
        'Desenvolvimento web, JavaScript, ReactJS & AWS',
      'Desarrollo Web (HTML, CSS)': 'Desenvolvimento Web (HTML, CSS)',
      'Feb 2022': 'Fev 2022',
      'Sep 2022': 'Set 2022',
      'Oct 2023': 'Out 2023',
      'Capacitaciones complementarias': 'Capacitações complementares',
      'Trabajo en Equipo y Liderazgo — SIAM (Abril 2015)':
        'Trabalho em Equipe e Liderança — SIAM (Abril de 2015)',
      'Creatividad — JVC, Lic. Manuela Pelleri Ghilardi (Junio 2015)':
        'Criatividade — JVC, Lic. Manuela Pelleri Ghilardi (Junho de 2015)',

      'Iniciemos una conversación': 'Vamos iniciar uma conversa',
      'Si buscás un desarrollador front-end con experiencia en back-end, manejo de herramientas de IA y pasión por la nube de AWS, resolutivo, proactivo y listo para integrarse a tu equipo, escribime. También estoy abierto a proyectos freelance y colaboraciones.':
        'Se você procura um desenvolvedor front-end com experiência em back-end, domínio de ferramentas de IA e paixão pela nuvem da AWS —resolutivo, proativo e pronto para integrar sua equipe— escreva para mim. Também estou aberto a projetos freelance e colaborações.',
      'Disponible para oportunidades full-time, híbridas o remotas.':
        'Disponível para oportunidades full-time, híbridas ou remotas.',
      'Correo electrónico': 'E-mail',
      'WhatsApp / Teléfono': 'WhatsApp / Telefone',
      Ubicación: 'Localização',
      'Ciudad Autónoma de Buenos Aires':
        'Cidade Autônoma de Buenos Aires',
      'CABA, Argentina': 'Buenos Aires, Argentina',
      Email: 'E-mail',
      'Copiar email': 'Copiar e-mail',
      'Enviar un mensaje directo': 'Enviar uma mensagem direta',
      'Contame brevemente sobre la oportunidad o el proyecto. Te responderé a la brevedad.':
        'Conte brevemente sobre a oportunidade ou o projeto. Responderei em breve.',
      'Nombre completo *': 'Nome completo *',
      'Ej: Roberto Fernández': 'Ex.: Roberto Fernández',
      'Correo electrónico *': 'E-mail *',
      'Asunto / motivo *': 'Assunto / motivo *',
      'Seleccioná una opción': 'Selecione uma opção',
      'Oportunidad laboral': 'Oportunidade de trabalho',
      'Proyecto freelance': 'Projeto freelance',
      'Consulta técnica': 'Consulta técnica',
      Otro: 'Outro',
      'Mensaje *': 'Mensagem *',
      'Hola Nicolás, nos gustaría coordinar una entrevista...':
        'Olá Nicolás, gostaríamos de agendar uma entrevista...',
      'Incluí el contexto, el rol o el plazo estimado.':
        'Inclua o contexto, a função ou o prazo estimado.',
      Empresa: 'Empresa',
      'Enviar mensaje': 'Enviar mensagem',
      'Respondo personalmente cada mensaje. Tus datos se usan únicamente para contactarte.':
        'Respondo pessoalmente a cada mensagem. Seus dados são usados apenas para entrar em contato.',

      'Desarrollador Front-end & AWS Certified':
        'Desenvolvedor Front-end & Certificado AWS',
      'Volver arriba ↑': 'Voltar ao topo ↑',
      'Nicolás G. Borrelli. Todos los derechos reservados.':
        'Nicolás G. Borrelli. Todos os direitos reservados.',
      'Diseñado y desarrollado con HTML, SCSS y Vanilla JS.':
        'Projetado e desenvolvido com HTML, SCSS e Vanilla JS.',

      'Menú editorial': 'Menu editorial',
      'Índice del portfolio': 'Índice do portfólio',
      'Stack técnico': 'Stack técnico',
      Trabajo: 'Trabalho',
      Educación: 'Educação',
      Disponible: 'Disponível',
      Idioma: 'Idioma',
    },

    html: {
      'about.credentials':
        'Tenho a certificação oficial <strong>AWS Cloud Practitioner</strong> e atualmente me preparo para <strong>AWS Solutions Architect</strong>, consolidando habilidades para projetar e implantar infraestruturas escaláveis junto a soluções de software modernas. Complemento esse perfil com experiência em back-end: desenvolvimento e consumo de APIs, gestão de bancos de dados e conhecimentos de servidores na AWS.',
      'exp.job1.b1':
        '<strong>Desenvolvimento e manutenção de interfaces</strong> com HTML5, CSS3, SASS, Vanilla JavaScript e também ReactJS.',
      'exp.job1.b2':
        '<strong>Implementação de novas funcionalidades</strong> melhorando a experiência do usuário e a eficiência das aplicações.',
      'exp.job1.b3':
        '<strong>Controle de versão colaborativo</strong> com Git e GitHub para manter o código rastreável e organizado.',
      'exp.job1.b4':
        '<strong>Diagnóstico, depuração e otimização</strong> de desempenho em diferentes navegadores e tamanhos de tela.',
      'exp.job1.impact':
        '<strong>Impacto:</strong> interfaces mais consistentes e sustentáveis, com um fluxo de trabalho colaborativo e entregas verificáveis.',
      'exp.job2.b1':
        '<strong>Edição e pós-produção integral:</strong> montagem, correção de cor, etalonagem e ajustes de áudio.',
      'exp.job2.b2':
        '<strong>Coordenação e sincronização</strong> de som e efeitos especiais para projetos audiovisuais.',
      'exp.job2.b3':
        '<strong>Domínio de ferramentas profissionais</strong> como Sony Vegas, Adobe Premiere Pro e DaVinci Resolve.',
      'exp.job2.b4':
        '<strong>Alinhamento com os requisitos estéticos</strong> de cada cliente, cumprindo prazos e padrões de qualidade.',
      'exp.job2.impact':
        '<strong>Impacto:</strong> peças audiovisuais com narrativa clara, cor consistente e áudio preciso.',
      'contact.formNote':
        'Seus dados são usados apenas para responder à sua consulta. Se preferir, escreva diretamente para <a href="mailto:nicolasgborrelli@gmail.com">nicolasgborrelli@gmail.com</a>.',
    },

    attrs: {
      'Navegación principal': 'Navegação principal',
      'Abrir menú de navegación': 'Abrir menu de navegação',
      'Cerrar menú de navegación': 'Fechar menu de navegação',
      'Cerrar menú': 'Fechar menu',
      'Canales de contacto rápido': 'Canais de contato rápido',
      'Tecnologías principales': 'Principais tecnologias',
      'Tarjeta de credenciales profesionales':
        'Cartão de credenciais profissionais',
      'Principios de trabajo': 'Princípios de trabalho',
      'Datos destacados del perfil': 'Destaques do perfil',
      'Tecnologías utilizadas': 'Tecnologias utilizadas',
      'Herramientas utilizadas': 'Ferramentas utilizadas',
      Tecnologías: 'Tecnologias',
      Herramientas: 'Ferramentas',
      'Habilidades blandas': 'Habilidades comportamentais',
      'Ej: Roberto Fernández': 'Ex.: Roberto Fernández',
      'roberto@empresa.com': 'nome@empresa.com',
      'Hola Nicolás, nos gustaría coordinar una entrevista...':
        'Olá Nicolás, gostaríamos de agendar uma entrevista...',
      'Tecnologías front-end': 'Tecnologias front-end',
      'Tecnologías back-end y cloud': 'Tecnologias back-end e nuvem',
      'Herramientas de desarrollo': 'Ferramentas de desenvolvimento',
      'Herramientas audiovisuales': 'Ferramentas audiovisuais',
      'Niveles de idioma': 'Níveis de idioma',
      'Canales de contacto': 'Canais de contato',
      'Navegación del pie de página': 'Navegação do rodapé',
      'Navegación móvil': 'Navegação móvel',
      'Volver al inicio de la página': 'Voltar ao topo',
      'Seleccionar idioma': 'Selecionar idioma',
      'Idioma del sitio': 'Idioma do site',
    },
  },
};
