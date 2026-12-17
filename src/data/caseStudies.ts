export type CaseStudySection = {
  title: string;
  body: string;
  items?: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  status: string;
  notice?: string;
  technologies: string[];
  sections: CaseStudySection[];
  architecture: { label: string; detail: string }[];
  links?: { demo?: string; code?: string };
};

const pt: Record<string, CaseStudy> = {
  adqpal: {
    slug: 'adqpal',
    title: 'ADQPAL: Sistema de Gestão Clínica',
    eyebrow: 'Estudo de caso profissional',
    summary: 'Uma aplicação full stack que concentra fluxos clínicos, administrativos e financeiros em uma única operação.',
    status: 'Em evolução',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ'],
    architecture: [
      { label: 'Interface web', detail: 'React, formulários tipados e estado de servidor' },
      { label: 'API REST', detail: 'Express, autenticação, autorização e regras de negócio' },
      { label: 'Dados e filas', detail: 'PostgreSQL, Prisma, Redis e BullMQ' },
      { label: 'Serviços externos', detail: 'Boletos, comunicação e nota fiscal' },
    ],
    sections: [
      { title: 'Visão geral e problema', body: 'O sistema reduz a fragmentação entre agenda, cadastro de pacientes, documentos, financeiro e rotinas administrativas de uma clínica.' },
      { title: 'Contexto e objetivos', body: 'Centralizar a operação em uma interface responsiva e manter as regras sensíveis no backend, com rastreabilidade para integrações assíncronas.' },
      { title: 'Minha participação', body: 'Atuação full stack na arquitetura, APIs REST, modelagem relacional, regras de negócio e construção da interface.', items: ['Fluxos de agenda e pacientes', 'Autenticação e permissões por perfil', 'Integrações financeiras e fiscais', 'Componentes e validações no frontend'] },
      { title: 'Tecnologias e justificativas', body: 'PostgreSQL e Prisma dão suporte a dados relacionais e consultas tipadas. Redis e BullMQ desacoplam tarefas assíncronas. React e TypeScript estruturam uma interface modular e validada.' },
      { title: 'Principais desafios', body: 'Proteger dados clínicos, impedir operações financeiras sem chave de idempotência e integrar serviços externos sem acoplar o domínio ao provedor.' },
      { title: 'Decisões arquiteturais', body: 'A API separa domínio, casos de uso, infraestrutura e interfaces. Integrações passam por adaptadores e tarefas fiscais usam fila com retentativas e backoff exponencial.' },
      { title: 'Soluções implementadas', body: 'Foram implementados módulos de agenda, pacientes, prontuários, usuários, financeiro e documentos, além de cache, filas e controles de acesso. A integração de boletos usa uma fronteira de serviço e exige idempotência em operações críticas.' },
      { title: 'Testes e validação', body: 'O repositório contém testes de casos de uso, DTOs, segurança, persistência, notificações, serviços e componentes. Backend e frontend possuem scripts próprios de testes.' },
      { title: 'Resultados verificáveis', body: 'É possível verificar no repositório público a separação de camadas, os módulos entregues, os testes automatizados e as integrações implementadas. Métricas de negócio não são publicadas por falta de dados autorizados.' },
      { title: 'Aprendizados e melhorias', body: 'O projeto reforçou a importância de idempotência, filas resilientes e autorização por perfil. Próximos passos incluem ampliar observabilidade e cobertura de cenários de integração.' },
    ],
    links: { demo: 'https://adqpal.com.br/', code: 'https://github.com/Edilson591/clinicaAdqpal' },
  },
  'ja-agendei': {
    slug: 'ja-agendei',
    title: 'Já Agendei: Plataforma de Agendamentos',
    eyebrow: 'Estudo de caso em construção',
    summary: 'Investigação de arquitetura para reservas concorrentes, expiração e integração entre agendamento e pagamento.',
    status: 'Em desenvolvimento',
    notice: 'Conteúdo pendente de validação: o repositório e a stack ainda não foram disponibilizados para revisão. Os itens abaixo descrevem objetivos e decisões planejadas, não funcionalidades concluídas.',
    technologies: ['Stack a confirmar'],
    architecture: [
      { label: 'Cliente', detail: 'Consulta disponibilidade e inicia a reserva' },
      { label: 'Serviço de agenda', detail: 'Valida regras e coordena o ciclo de vida' },
      { label: 'Persistência', detail: 'Transação e restrição de unicidade planejadas' },
      { label: 'Pagamento', detail: 'Confirmação idempotente via eventos planejada' },
    ],
    sections: [
      { title: 'Visão geral e problema', body: 'O projeto busca evitar que duas pessoas confirmem o mesmo horário durante picos de concorrência.' },
      { title: 'Contexto e objetivos', body: 'Modelar uma reserva desde a seleção do horário até a confirmação ou expiração, mantendo agenda e pagamento consistentes.' },
      { title: 'Minha participação', body: 'Responsabilidade e escopo ainda precisam de confirmação antes da publicação definitiva.' },
      { title: 'Tecnologias e justificativas', body: 'Stack pendente de confirmação. A escolha deverá considerar suporte a transações, restrições de unicidade, expiração e processamento idempotente de eventos.' },
      { title: 'Principais desafios', body: 'Concorrência pelo mesmo horário, reservas abandonadas, falhas entre pagamento e confirmação e repetição de callbacks.', items: ['Prevenção de conflitos', 'Reservas temporárias com expiração', 'Rollback em falhas', 'Idempotência de eventos'] },
      { title: 'Decisões arquiteturais', body: 'Planejado: tratar o banco como última linha de defesa contra duplicidade, usar transações atômicas e modelar estados explícitos para a reserva.' },
      { title: 'Soluções implementadas', body: 'Pendente de validação. Nenhuma solução é apresentada como concluída até a revisão da implementação.' },
      { title: 'Testes e validação', body: 'Planejado: testes de corrida concorrente, expiração, repetição de webhook, falha de pagamento e rollback.' },
      { title: 'Resultados verificáveis', body: 'Ainda não há resultados ou métricas verificáveis autorizados para publicação.' },
      { title: 'Aprendizados e melhorias', body: 'Esta seção será atualizada após a validação do código e dos cenários executados.' },
    ],
  },
};

const en: Record<string, CaseStudy> = {
  adqpal: {
    ...pt.adqpal,
    eyebrow: 'Professional case study',
    title: 'ADQPAL: Clinic Management System',
    summary: 'A full-stack application that brings clinical, administrative, and financial workflows into a single operation.',
    status: 'Evolving',
    architecture: [
      { label: 'Web interface', detail: 'React, typed forms, and server state' },
      { label: 'REST API', detail: 'Express, authentication, authorization, and business rules' },
      { label: 'Data and queues', detail: 'PostgreSQL, Prisma, Redis, and BullMQ' },
      { label: 'External services', detail: 'Billing, communication, and electronic invoices' },
    ],
    sections: [
      { title: 'Overview and problem', body: 'The system reduces fragmentation across scheduling, patient records, documents, finance, and clinic administration.' },
      { title: 'Context and goals', body: 'Centralize operations in a responsive interface while keeping sensitive rules in the backend and making asynchronous integrations traceable.' },
      { title: 'My contribution', body: 'Full-stack work across architecture, REST APIs, relational modeling, business rules, and interface development.', items: ['Scheduling and patient flows', 'Authentication and role permissions', 'Financial and tax integrations', 'Frontend components and validation'] },
      { title: 'Technology choices', body: 'PostgreSQL and Prisma support relational data and typed queries. Redis and BullMQ decouple asynchronous work. React and TypeScript provide a modular, validated interface.' },
      { title: 'Technical challenges', body: 'Protect clinical data, prevent financial operations without idempotency keys, and integrate external services without coupling the domain to providers.' },
      { title: 'Architecture decisions', body: 'The API separates domain, use cases, infrastructure, and interfaces. Integrations use adapters, while tax tasks run through a queue with retries and exponential backoff.' },
      { title: 'Implemented solutions', body: 'Scheduling, patients, medical records, users, finance, and document modules were implemented alongside caching, queues, and access control.' },
      { title: 'Testing and validation', body: 'The repository includes tests for use cases, DTOs, security, persistence, notifications, services, and components. Both applications have dedicated test scripts.' },
      { title: 'Verifiable outcomes', body: 'The public repository verifies the layered architecture, delivered modules, automated tests, and integrations. Business metrics are not published without authorized data.' },
      { title: 'Learnings and improvements', body: 'The project reinforced the value of idempotency, resilient queues, and role-based authorization. Next steps include broader observability and integration coverage.' },
    ],
  },
  'ja-agendei': {
    ...pt['ja-agendei'],
    eyebrow: 'Case study in progress',
    title: 'Já Agendei: Scheduling Platform',
    summary: 'Architecture exploration for concurrent bookings, expiration, and scheduling-payment consistency.',
    status: 'In development',
    notice: 'Pending validation: the repository and stack were not available for review. The items below are planned goals and decisions, not completed features.',
    technologies: ['Stack to be confirmed'],
    architecture: [
      { label: 'Client', detail: 'Checks availability and starts a booking' },
      { label: 'Scheduling service', detail: 'Validates rules and coordinates lifecycle' },
      { label: 'Persistence', detail: 'Transactions and uniqueness constraints planned' },
      { label: 'Payment', detail: 'Idempotent event confirmation planned' },
    ],
    sections: [
      { title: 'Overview and problem', body: 'The project aims to prevent two people from confirming the same time slot under concurrent demand.' },
      { title: 'Context and goals', body: 'Model a booking from slot selection to confirmation or expiration while keeping scheduling and payment consistent.' },
      { title: 'My contribution', body: 'Responsibilities and scope require confirmation before final publication.' },
      { title: 'Technology choices', body: 'Stack pending confirmation. Choices should support transactions, uniqueness constraints, expiration, and idempotent event processing.' },
      { title: 'Technical challenges', body: 'Competing requests, abandoned holds, failures between payment and confirmation, and repeated callbacks.', items: ['Conflict prevention', 'Temporary holds and expiration', 'Rollback on failure', 'Event idempotency'] },
      { title: 'Architecture decisions', body: 'Planned: use the database as the final defense against duplicates, atomic transactions, and explicit booking states.' },
      { title: 'Implemented solutions', body: 'Pending validation. No solution is presented as completed until the implementation is reviewed.' },
      { title: 'Testing and validation', body: 'Planned: race-condition, expiration, repeated webhook, payment failure, and rollback tests.' },
      { title: 'Verifiable outcomes', body: 'There are no authorized, verifiable outcomes or metrics available yet.' },
      { title: 'Learnings and improvements', body: 'This section will be updated after code and executed scenarios are validated.' },
    ],
  },
};

export const caseStudies = { pt, en };
