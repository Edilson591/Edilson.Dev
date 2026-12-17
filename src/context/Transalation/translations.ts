

export type BaseTranslation = {
  sledu: {
    title: string;
    description: string;
  };
};

export const translations = {
  pt: {
    sledu: {
      title: "Sledu - Sistema de Gestão Escolar",
      description:
        "Plataforma de gestão escolar com foco na interface e experiência do usuário, permitindo o gerenciamento de alunos, professores, turmas e documentos acadêmicos.",
    },
    hero: {
      greeting: "Olá, eu sou Edilson Luciano",
      subtitle: "Desenvolvedor Full Stack | React, TypeScript e Node.js",
      description:
        "Desenvolvo aplicações web e sistemas de gestão, atuando do front-end ao back-end. Tenho experiência com integrações de APIs, regras de negócio, bancos de dados relacionais, pagamentos e desenvolvimento de funcionalidades para sistemas reais.",
      ctaProjects: "Ver Projetos",
      ctaDownload: "Download CV",
    },
    navbar: {
      hero: "Início",
      about: "Sobre",
      skills: "Habilidades",
      projects: "Projetos",
      experience: "Experiência",
      contact: "Contato",
    },
    about: {
      title: "Sobre Mim",
      subtitle:
        "Experiência aplicada a produtos, integrações e regras de negócio",
      role: "Desenvolvedor Full-Stack",
      bio1: "Atuo no desenvolvimento e manutenção de sistemas de gestão para os setores clínico e educacional, construindo interfaces, APIs e integrações.",
      bio2: "Minha experiência inclui implementação de regras de negócio, modelagem de dados relacionais, autenticação, autorização e comunicação entre serviços.",
      bio3: "Tenho interesse especial em arquitetura, qualidade e confiabilidade de software, com foco em soluções que possam evoluir sem perder clareza e segurança.",
      stats: {
        experience: "Ano com Laravel e React",
        projects: "Projetos Completos",
        technologies: "Tecnologias",
        commits: "Commits no GitHub",
      },
    },
    skills: {
      title: "Competências Técnicas",
      subtitle:
        "Conhecimentos aplicados em sistemas e projetos reais",
      categories: {
        frontend: "Front-End",
        backend: "Back-End",
        tools: "Ferramentas",
        data: "Dados e Infraestrutura",
        engineering: "Engenharia de Software",
      },
      appliedIn: "Aplicado em",
      levels: {
        basic: "Básico (0-40%)",
        intermediate: "Intermediário (41-70%)",
        advanced: "Avançado (71-100%)",
      },
    },
    projects: {
      title: "Projetos e Estudos de Caso",
      subtitle: "Problemas, decisões técnicas e entregas verificáveis",
      tabs: {
        personal: "Projetos Pessoais",
        professional: "Experiência Profissional",
      },
      viewMore: "Ver mais projetos no GitHub",
    },
    experience: {
      title: "Experiência Profissional",
      subtitle: "Minha trajetória na área de desenvolvimento de software",
      laravelBadge: "⭐ Experiência com Laravel",
      reactBadge: "💻 Experiência com React",
    },
    contact: {
      title: "Entre em Contato",
      subtitle: "Vamos conversar sobre oportunidades e projetos",
      heading: "Vamos trabalhar juntos!",
      description:
        "Estou sempre aberto a novas oportunidades, projetos interessantes e conversas sobre tecnologia. Se você tem uma ideia ou oportunidade, não hesite em entrar em contato!",
      phone: "Telefone",
      location: "Localização",
      form: {
        name: "Nome",
        namePlaceholder: "Seu nome",
        email: "Email",
        emailPlaceholder: "seu@email.com",
        message: "Mensagem",
        messagePlaceholder: "Sua mensagem...",
        submit: "Enviar Mensagem",
        submitted: "✓ Mensagem enviada!",
      },
    },
    footer: {
      description:
        "Desenvolvedor Full-Stack especializado em criar experiências web modernas e performáticas.",
      quickLinks: "Links Rápidos",
      connect: "Conecte-se",
      rights: "Todos os direitos reservados.",
    },
    projectCard: {
      featured: "Projeto em destaque",
      details: "Detalhes",
      viewDetails: "Ver Detalhes",
      viewDemo: "Ver Demo",
      code: "Código",
      viewCode: "Ver Código",
      caseStudy: "Ver estudo de caso",
      challenge: "Desafio",
      completed: "Concluído",
      development: "Em desenvolvimento",
      validation: "Em validação",
    },
    experienceData: {
      "1": {
        company: "Empresa de Plataforma Educacional",
        role: "Desenvolvedor Full-Stack (PJ)",
        period: "2025 - 2026",
        description:
          "Desenvolvimento e manutenção de uma plataforma educacional com Laravel/PHP no back-end. Implementação de funcionalidades, correção de falhas, integrações com APIs e tradução de regras de negócio para o sistema.",
      },
      "2": {
        company: "Plataforma de Gestão Escolar",
        role: "Desenvolvedor Front-End",
        period: "2025 - 2026",
        description:
          "Construção e evolução de interfaces para gestão escolar com React e TypeScript, incluindo consumo de APIs, implementação de fluxos e adequação da experiência às regras do domínio educacional.",
      },
      "3": {
        company: "Projeto de Gestão de Clínica",
        role: "Desenvolvedor Full-Stack",
        period: "2026 - 2026",
        description:
          "Desenvolvimento full stack de um sistema de gestão clínica com agenda, pacientes, usuários, documentos e financeiro. Atuação na arquitetura, APIs REST, modelagem relacional, permissões e integrações assíncronas.",
      },
      "4": {
        company: "Estudos e Certificações",
        role: "Estudante de Desenvolvimento Web",
        period: "2023 - 2025",
        description:
          "Início da jornada na programação com foco em desenvolvimento web. Aprendizado de HTML, CSS, JavaScript e fundamentos de programação. Participação em bootcamps e cursos online para aprimorar habilidades técnicas.",
      },
    },
    projectData: {
      "1": {
        title: "Lista de tarefas interativas",
        description:
          "Criação de uma lista de tarefas interativa com funcionalidades como adicionar, remover, marcar como concluída, filtrar por status e persistência no localStorage.",
      },
      "2": {
        title: "Agenda de Números",
        description:
          "Aplicativo simples para armazenar e organizar contatos, permitindo adicionar e remover informações de forma prática.",
      },
      "3": {
        title: "Landing Page Bootstrap",
        description:
          "Página web responsiva com design moderno desenvolvida com Bootstrap, adaptável a diferentes dispositivos.",
      },
      "4": {
        title: "Plataforma Educacional Digital",
        description:
          "Plataforma educacional com acesso restrito, área do aluno e biblioteca de conteúdos digitais como eBooks, PDFs e MP3.",
        longDescription:
          "Plataforma educacional desenvolvida para um cliente, com sistema de autenticação e controle de acesso por perfil (aluno e administrador). A área do aluno conta com uma biblioteca de conteúdos digitais onde é possível acessar eBooks, PDFs e arquivos de áudio MP3. O painel administrativo permite o gerenciamento de usuários, upload e organização dos materiais e controle de permissões. O sistema foi construído com Laravel no backend, garantindo segurança e escalabilidade, e Bootstrap no frontend para responsividade em dispositivos móveis.",
        challenge: "Organizar conteúdos e acessos distintos para alunos e administradores.",
        highlights: ["Controle de acesso", "Biblioteca digital", "Painel administrativo"],
      },
      "5": {
        title: "ADQPAL - Sistema de Gestão Clínica",
        description:
          "Sistema para operação clínica, agenda, pacientes, documentos e rotinas financeiras, com integrações assíncronas e controle de acesso.",
        longDescription:
          "Sistema completo de gestão clínica desenvolvido para a ADQPAL. A plataforma oferece cadastro e histórico de pacientes, agendamento de consultas, prontuário eletrônico com anamnese e evolução clínica, controle financeiro com emissão de recibos e relatórios gerenciais. Atuei na arquitetura da aplicação, criação das APIs, modelagem do banco de dados e construção da interface com React e TypeScript. O backend em Node.js com PostgreSQL foi estruturado para manter integridade, organização e performance no armazenamento dos dados clínicos.",
        challenge: "Centralizar regras clínicas e integrações financeiras com consistência.",
        highlights: ["Agenda e prontuários", "Permissões por perfil", "Filas e idempotência"],
      },
      "6": {
        title: "Sledu - Sistema de Gestão Escolar",
        description:
          "Plataforma de gestão escolar com foco na interface e experiência do usuário, permitindo o gerenciamento de alunos, professores, turmas e documentos acadêmicos.",
        longDescription:
          "O Sledu é um sistema de gestão escolar desenvolvido para centralizar processos administrativos e acadêmicos de uma instituição de ensino. Atuei diretamente no desenvolvimento do frontend da aplicação, utilizando React e TypeScript para construir interfaces modernas, responsivas e organizadas, garantindo uma boa experiência para os usuários. A plataforma permite o gerenciamento de alunos, professores, turmas, controle acadêmico e organização de documentos especializados. O sistema conta com um backend responsável pela lógica de negócio e integração de dados, ao qual o frontend se conecta por meio de APIs.",
      },
      "7": {
        title: "Portfólio Pessoal",
        description:
          "Portfólio pessoal desenvolvido com React, TypeScript, Vite e Tailwind CSS para apresentar projetos, habilidades, experiências e informações de contato.",
        longDescription:
          "Portfólio pessoal criado para reunir minha apresentação profissional, habilidades técnicas, experiências, projetos em destaque e formulário de contato. A aplicação conta com tema claro e escuro, tradução entre português e inglês, animações com Framer Motion, componentes reutilizáveis e integração com EmailJS para envio de mensagens.",
      },
      "8": {
        title: "Já Agendei - Plataforma de Agendamentos",
        description: "Projeto em desenvolvimento para estudar concorrência, reservas temporárias e consistência entre agendamento e pagamento.",
        challenge: "Evitar reservas conflitantes quando diferentes usuários disputam o mesmo horário.",
        highlights: ["Escopo em validação", "Reservas temporárias planejadas", "Stack a confirmar"],
      },
    },
  },
  en: {
    sledu: {
      title: "Sledu - School Management System",
      description:
        "School management platform focused on interface and user experience, allowing management of students, teachers, classes, and academic documents.",
    },
    hero: {
      greeting: "Hi, I'm Edilson Luciano",
      subtitle: "Full Stack Developer | React, TypeScript, and Node.js",
      description:
        "I build web applications and management systems across front-end and back-end. My experience includes API integrations, business rules, relational databases, payments, and features for real-world systems.",
      ctaProjects: "View Projects",
      ctaDownload: "Download CV",
    },
    navbar: {
      hero: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    about: {
      title: "About Me",
      subtitle:
        "Experience applied to products, integrations, and business rules",
      role: "Full-Stack Developer",
      bio1: "I develop and maintain management systems for clinical and educational contexts, building interfaces, APIs, and integrations.",
      bio2: "My experience includes business rules, relational data modeling, authentication, authorization, and communication between services.",
      bio3: "I am particularly interested in architecture, quality, and software reliability, focusing on solutions that can evolve without losing clarity or security.",
      stats: {
        experience: "Year with Laravel and React",
        projects: "Completed Projects",
        technologies: "Technologies",
        commits: "GitHub Commits",
      },
    },
    skills: {
      title: "Technical Skills",
      subtitle:
        "Knowledge applied across real systems and projects",
      categories: {
        frontend: "Front-End",
        backend: "Back-End",
        tools: "Tools",
        data: "Data and Infrastructure",
        engineering: "Software Engineering",
      },
      appliedIn: "Applied in",
      levels: {
        basic: "Basic (0-40%)",
        intermediate: "Intermediate (41-70%)",
        advanced: "Advanced (71-100%)",
      },
    },
    projects: {
      title: "Projects and Case Studies",
      subtitle: "Problems, technical decisions, and verifiable deliveries",
      tabs: {
        personal: "Personal Projects",
        professional: "Professional Experience",
      },
      viewMore: "View more projects on GitHub",
    },
    experience: {
      title: "Professional Experience",
      subtitle: "My journey in the software development field",
      laravelBadge: "⭐ Experience with Laravel",
      reactBadge: "💻 Experience with React",
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Let's talk about opportunities and projects",
      heading: "Let's work together!",
      description:
        "I'm always open to new opportunities, interesting projects, and conversations about technology. If you have an idea or opportunity, don't hesitate to get in touch!",
      phone: "Phone",
      location: "Location",
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "your@email.com",
        message: "Message",
        messagePlaceholder: "Your message...",
        submit: "Send Message",
        submitted: "✓ Message sent!",
      },
    },
    footer: {
      description:
        "Full-Stack Developer specialized in creating modern and high-performance web experiences.",
      quickLinks: "Quick Links",
      connect: "Connect",
      rights: "All rights reserved.",
    },
    projectCard: {
      featured: "Featured project",
      details: "Details",
      viewDetails: "View Details",
      viewDemo: "View Demo",
      code: "Code",
      viewCode: "View Code",
      caseStudy: "View case study",
      challenge: "Challenge",
      completed: "Completed",
      development: "In development",
      validation: "Pending validation",
    },
    experienceData: {
      "1": {
        company: "Educational Platform Company",
        role: "Full-Stack Developer (Freelance)",
        period: "2025 - Present",
        description:
          "Developed and maintained an educational platform with Laravel/PHP on the backend. Implemented features, fixed defects, integrated APIs, and translated business rules into the system.",
      },
      "2": {
        company: "School Management Platform",
        role: "Front-End Developer",
        period: "2025 - Present",
        description:
          "Built and evolved school-management interfaces with React and TypeScript, including API consumption, user flows, and adaptation to educational business rules.",
      },
      "3": {
        company: "Clinic Management Project",
        role: "Full-Stack Developer",
        period: "2026 - 2026",
        description:
          "Full-stack development of a clinic management system covering scheduling, patients, users, documents, and finance. Worked on architecture, REST APIs, relational modeling, permissions, and asynchronous integrations.",
      },
      "4": {
        company: "Studies and Certifications",
        role: "Web Development Student",
        period: "2023 - 2025",
        description:
          "Beginning of the programming journey focused on web development. Learning HTML, CSS, JavaScript, and programming fundamentals. Participation in bootcamps and online courses to improve technical skills.",
      },
    },
    projectData: {
      "1": {
        title: "Interactive Task List",
        description:
          "Creation of an interactive task list with features such as add, remove, mark as complete, filter by status, and localStorage persistence.",
      },
      "2": {
        title: "Phone Book",
        description:
          "Simple application to store and organize contacts, allowing adding and removing information in a practical way.",
      },
      "3": {
        title: "Bootstrap Landing Page",
        description:
          "Responsive web page with modern design developed with Bootstrap, adaptable to different devices.",
      },
      "4": {
        title: "Digital Educational Platform",
        description:
          "Educational platform with restricted access, student area, and library of digital content such as eBooks, PDFs, and MP3.",
        longDescription:
          "Educational platform developed for a client, with an authentication system and access control by profile (student and administrator). The student area has a digital content library where you can access eBooks, PDFs, and MP3 audio files. The admin panel allows user management, upload and organization of materials, and permission control. The system was built with Laravel on the backend, ensuring security and scalability, and Bootstrap on the frontend for mobile responsiveness.",
        challenge: "Organize content and distinct access levels for students and administrators.",
        highlights: ["Access control", "Digital library", "Admin dashboard"],
      },
      "5": {
        title: "ADQPAL - Clinic Management System",
        description:
          "System for clinical operations, scheduling, patients, documents, and financial routines, with asynchronous integrations and access control.",
        longDescription:
          "Complete clinical management system developed for ADQPAL. The platform offers patient registration and history, appointment scheduling, electronic medical records with anamnesis and clinical evolution, financial control with receipt issuance, and management reports. I worked on the application architecture, API creation, database modeling, and interface development with React and TypeScript. The Node.js backend with PostgreSQL was structured to keep clinical data organized, consistent, and performant.",
        challenge: "Centralize clinical rules and financial integrations with consistency.",
        highlights: ["Scheduling and records", "Role permissions", "Queues and idempotency"],
      },
      "6": {
        title: "Sledu - School Management System",
        description:
          "School management platform focused on interface and user experience, allowing management of students, teachers, classes, and academic documents.",
        longDescription:
          "Sledu is a school management system developed to centralize administrative and academic processes of an educational institution. I worked directly on developing the application's frontend, using React and TypeScript to build modern, responsive, and organized interfaces, ensuring a great experience for users. The platform allows management of students, teachers, classes, academic control, and organization of specialized documents. The system has a backend responsible for business logic and data integration, which the frontend connects to via APIs.",
      },
      "7": {
        title: "Personal Portfolio",
        description:
          "Personal portfolio developed with React, TypeScript, Vite, and Tailwind CSS to present projects, skills, experience, and contact information.",
        longDescription:
          "Personal portfolio created to bring together my professional presentation, technical skills, experience, featured projects, and contact form. The application includes light and dark themes, Portuguese and English translation, animations with Framer Motion, reusable components, and EmailJS integration for sending messages.",
      },
      "8": {
        title: "Já Agendei - Scheduling Platform",
        description: "Project in development exploring concurrency, temporary holds, and consistency between scheduling and payment.",
        challenge: "Prevent conflicting bookings when different users compete for the same time slot.",
        highlights: ["Scope pending validation", "Temporary holds planned", "Stack to be confirmed"],
      },
    },
  },
};
