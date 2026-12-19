const profileLinks = {
  linkedin: 'https://www.linkedin.com/in/raphael-cordon/',
  github: 'https://github.com/raphaelcordon',
};

const strengths = [
  {
    number: '01',
    backgroundImage: '/strengths/project-delivery-bg.jpg',
    eyebrow: 'PROJECT & TECHNICAL DELIVERY',
    title: 'Turning complex work into coordinated delivery.',
    text: 'More than a decade leading IT projects across software, data, infrastructure, governance, and cross-functional teams.',
    detail: 'MBA · PMP · PSM I · Agile and hybrid delivery · Business-Technical bridge' ,
  },
  {
    number: '02',
    backgroundImage: '/strengths/software-development-bg.jpg',
    eyebrow: 'SOFTWARE DEVELOPMENT',
    title: 'Building maintainable software with delivery context.',
    text: 'Hands-on .NET engineering experience, with ownership across requirements, integrations, databases, deployment, and operations.',
    detail: 'C# · ASP.NET Core · SQL Databases · Docker · Full Stack',
  },
];

const career = [
  {
    period: '2024–2026',
    title: 'Full-Stack .NET Developer',
    organization: 'Sefit · Switzerland',
    description: 'Product engineering, system integration, and production readiness for a regulated medical and wellness platform.',
  },
  {
    period: '2021–2023',
    title: 'Project Manager',
    organization: 'Olympic Committee · Switzerland',
    description: 'Business–IT delivery across data, platform, governance, and cross-functional initiatives.',
  },
  {
    period: '2017–2020',
    title: 'Project Manager / Scrum Master',
    organization: 'BoyleSports · Ireland',
    description: 'Software delivery across web, CRM, and retail development teams.',
  },
  {
    period: '2010–2016',
    title: 'IT Project Management and Consulting',
    organization: 'Brazil',
    description: 'Project, Programme, PMO, infrastructure, and IT service work across large enterprise environments.',
  },
];

const projects = [
  {
    name: 'Gradivo',
    type: 'LIVE WEB APP',
    description: 'Gradivo helps you understand your language knowledge. It isn’t a language course or a replacement for lessons.',
    url: 'https://gradivolearn.ch',
    thumbnail: '/projects/gradivo-logo.png',
    technologies: ['ASP.NET Core', '.NET', 'PostgreSQL', 'Docker', 'NGinx', 'VPS'],
  },
  {
    name: 'RaphaelCordon.com',
    type: 'LIVE PORTFOLIO',
    description: 'A statically rendered React portfolio, deployed on Azure Static Web Apps, showcasing my experience in IT project delivery and software development.',
    url: 'https://raphaelcordon.com',
    thumbnail: '/projects/raphaelcordon-portfolio.png',
    technologies: ['React', 'Vite', 'Azure', 'Github Actions'],
  }
];

const evidenceTracks = [
  {
    id: 'delivery',
    number: '01',
    title: 'Project & technical delivery',
    examples: [
      {
        organization: 'OLYMPIC COMMITTEE · SWITZERLAND',
        title: 'Paris 2024 data integration',
        text: 'Coordinated the consolidation of user databases ahead of Paris 2024 ticket sales, bringing business, legal and technical stakeholders together to resolve data governance and integration requirements. Delivered the agreed scope on schedule following six months of cross-functional coordination.',
        tags: ['Complex delivery', 'Data integration', 'Stakeholder alignment'],
      },
      {
        organization: 'OLYMPIC COMMITTEE · SWITZERLAND',
        title: 'GDPR process transformation',
        text: 'Redesigned the Data Subject Access Request (DSAR) process through workshops, process mapping, automation and system integration. Reduced the need for manual intervention in over 75% of requests, addressing compliance risks and establishing a documented improvement roadmap.',
        tags: ['75%+ reduction in manual intervention', 'Compliance', 'Process improvement'],
      },
      {
        organization: 'BOYLESPORTS · IRELAND',
        title: 'Software and hardware integration at retail scale',
        text: 'Led a loyalty-card implementation within a nationwide retail network of approximately 250 shops, coordinating hardware selection, card readers, shop tills, web and CRM development, testing, deployment and staff training. Combined Scrum and Waterfall to align iterative software development with physical rollout.',
        tags: ['Retail technology', 'Hardware integration', 'Hybrid delivery'],
      },
      {
        organization: 'BOYLESPORTS · IRELAND',
        title: 'Engineering delivery under fixed deadlines',
        text: 'Coordinated software delivery in an event-driven sports betting environment, balancing business commitments with engineering estimates, technical dependencies and release readiness. Negotiated scope, timelines and resources to maintain realistic delivery plans and protect critical operational deadlines.',
        tags: ['Agile delivery', 'Negotiation', 'Technical dependencies'],
      },
      {
        organization: 'CSC · BRAZIL',
        title: 'Recovery of a complex ITSM implementation',
        text: 'Replanned an enterprise ITSM rollout following scope expansion and stakeholder conflict. Reassessed technical debt, reprioritised requirements and negotiated an achievable MVP, preserving the original budget, delivery deadlines and key technical resources.',
        tags: ['Project recovery', 'Conflict resolution', 'Consulting'],
      },
      {
        organization: 'CONTAX · BRAZIL',
        title: 'US$30 million programme management',
        text: 'Developed the programme plan and board-level business case for a US$30 million investment. Following approval, coordinated 12 projects and nine project managers, establishing financial controls, governance standards, forecasts and executive reporting across multiple operational and technical disciplines.',
        tags: ['US$30M', '12 projects', '9 project managers'],
      },
    ],
  },
  {
    id: 'engineering',
    number: '02',
    title: 'Software development',
    examples: [
      {
        organization: 'SEFIT · COMMERCIAL DEVELOPMENT',
        title: 'From early-stage application to market readiness',
        text: 'Helped evolve an existing medical/wellness platform into an integrated, production-oriented product. Modernised the .NET architecture, migrated the database to PostgreSQL and established automated testing, deployment controls, security measures and operational documentation in preparation for market launch.',
        tags: ['C#', '.NET 10', 'PostgreSQL', 'Security', 'Automated testing'],
      },
      {
        organization: 'SEFIT · COMMERCIAL DEVELOPMENT',
        title: 'Standalone License Management platform',
        text: 'Designed and developed a licensing platform covering customer, licence and application instance lifecycles, secure authentication and remote validation. Integrated asynchronous messaging, background workers, failure recovery and a Blazor WASM administration interface.',
        tags: ['ASP.NET Core', 'Blazor WASM', 'RabbitMQ', 'PostgreSQL', 'JWT'],
      },
      {
        organization: 'SEFIT · COMMERCIAL DEVELOPMENT',
        title: 'Virtual reality and physical device integration',
        text: 'Extended a Unity application running on PICO VR headsets, implementing camera-based QR authentication and communication with backend services. Improved large-video delivery through resumable downloads, caching, background prefetching and device storage management.',
        tags: ['Unity', 'C#', 'PICO VR', 'REST APIs', 'Device integration'],
      },
      {
        organization: 'SEFIT · COMMERCIAL DEVELOPMENT',
        title: 'Business autonomy through CMS architecture',
        text: 'Challenged an initial request for a hardcoded Knowledge Base and proposed an Orchard Core CMS solution instead. Designed and implemented the integration, allowing business users to manage content independently without requiring software changes or developer intervention.',
        tags: ['Orchard Core', '.NET', 'CMS', 'Product thinking'],
      },
      {
        organization: 'GRADIVO · INDEPENDENT PRODUCT',
        title: 'From product concept to deployed MVP',
        text: 'Independently designed, developed and deployed Gradivo\'s MVP, taking ownership of product decisions, software architecture, authentication, data persistence, frontend development, email integration, cloud infrastructure and automated deployment.',
        tags: ['ASP.NET Core', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Linux'],
      },
      {
        organization: 'BEESMART · CONSTRUCTOR ACADEMY',
        title: 'Collaborative Python full-stack development',
        text: 'Developed and deployed a full-stack application within a four-person team, applying DDD modelling concepts, REST API development, JWT authentication and role-based authorisation. The project included automated builds and containerised cloud deployment.',
        tags: ['Python', 'Django REST Framework', 'React', 'GitLab CI/CD', 'DigitalOcean'],
      },
    ],
  },
];

const credentials = [
  { id: 'pmp', title: 'Project Management Professional (PMP)', image: '/learning/pmp.png', preview: '/learning/previews/pmp.jpg' },
  { id: 'psm1', title: 'Professional Scrum Master I (PSM I)', image: '/learning/psm1.png', preview: '/learning/previews/psm1.jpg' },
  { id: 'itil', title: 'ITIL v3 Foundation', image: '/learning/itil.png', preview: '/learning/previews/itil.jpg' },
  { id: 'fiappos', title: 'Postgraduate qualification in .NET Systems Architecture with Azure', image: '/learning/fiappos.png', preview: '/learning/previews/fiappos.jpg' },
  { id: 'fiapmba', title: 'MBA in Project Management with PMI Practices', image: '/learning/fiapmba.png', preview: '/learning/previews/fiapmba.jpg' },
  { id: 'fiapexecutive', title: 'Executive Program of Singularity University', image: '/learning/fiapexecutive.png', preview: '/learning/previews/fiapexecutive.jpg' },
  { id: 'bsc', title: 'BSc in IT Management' },
];

const additionalCertificates = [
  {
    id: 'german-b1-1',
    title: 'German intensive course · B1.1',
    group: 'GERMAN',
    image: '/learning/DE-B1.1.png',
    preview: '/learning/previews/de-b1.1.jpg',
  },
  {
    id: 'plidab1',
    title: 'Plida B1 certificate',
    group: 'ITALIAN',
    image: '/learning/plidab1.png',
    preview: '/learning/previews/plidab1.jpg',
  },
  {
    id: 'cs50x',
    title: 'HarvardX/edX - CS50x: Introduction to Computer Science',
    group: 'TECHNICAL COURSES',
    image: '/learning/CS50x.png',
    pages: [
      '/learning/CS50x.png',
      '/learning/CS50xVerified2026.png'
    ],
    preview: '/learning/previews/CS50x.jpg',
  },
  {
    id: 'constructorbootcamp',
    title: 'Constructor Academy Full-Stack Bootcamp',
    group: 'TECHNICAL COURSES',
    image: '/learning/constructorbootcamp.png',
    preview: '/learning/previews/constructorbootcamp.jpg',
  },
];

const shortCourses = [
  {
    id: 'fiap-blockchain-advanced',
    title: 'Blockchain advanced',
    provider: 'FIAP',
    image: '/learning/fiap_blockchain_advanced.png',
    preview: '/learning/previews/fiap-blockchain-advanced.jpg',
  },
  {
    id: 'balta-csharp-fundamentals',
    title: 'C# Fundamentals',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-7A4BE7BA3E68F263_page_1.png',
    preview: '/learning/previews/balta/csharp-fundamentals.jpg',
  },
  {
    id: 'balta-dotnet-developer-fundamentals',
    title: '.NET Developer Fundamentals',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-0AC709A36794003F_page_1.png',
    preview: '/learning/previews/balta/dotnet-developer-fundamentals.jpg',
  },
  {
    id: 'balta-oop-fundamentals',
    title: 'Object-Oriented Programming Fundamentals',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-384FE62F08E573A8_page_1.png',
    preview: '/learning/previews/balta/oop-fundamentals.jpg',
  },
  {
    id: 'balta-sql-server-fundamentals',
    title: 'SQL Server Fundamentals',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-2048C45DA24AC002_page_1.png',
    preview: '/learning/previews/balta/sql-server-fundamentals.jpg',
  },
  {
    id: 'balta-entity-framework-fundamentals',
    title: 'Entity Framework Fundamentals',
    image: '/learning/balta/certificado-9A90CE2BCE046FBC_page_1.png',
    preview: '/learning/previews/balta/entity-framework-fundamentals.jpg',
    provider: 'Balta.io',
  },
  {
    id: 'balta-data-access-dapper',
    title: 'Data Access with .NET, C#, Dapper, and SQL',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-DD5C3A84F1113981_page_1.png',
    preview: '/learning/previews/balta/data-access-dapper.jpg',
  },
  {
    id: 'balta-blazor-server-fundamentals',
    title: 'Blazor Server Fundamentals',
    provider: 'Balta.io',
    image: '/learning/balta/certificado-4687E0D574C24AEC_page_1.png',
    preview: '/learning/previews/balta/blazor-server-fundamentals.jpg',
  },
  {
    id: 'alura-agile-manager',
    title: 'Agile Manager - Agile Methodology',
    provider: 'Alura',
    image: '/learning/alura/Alura_Agile_Metodology_page_1.png',
    pages: [
      '/learning/alura/Alura_Agile_Metodology_page_1.png',
      '/learning/alura/Alura_Agile_Metodology_page_2.png',
    ],
    preview: '/learning/previews/alura/agile-manager.jpg',
  },
  {
    id: 'alura-csharp-oop',
    title: 'C# and Object Oriented programming',
    provider: 'Alura',
    image: '/learning/alura/Alura_C%23andOOP_page_1.png',
    pages: [
      '/learning/alura/Alura_CsharpandOOP_page_1.png',
      '/learning/alura/Alura_CsharpandOOP_page_2.png',
    ],
    preview: '/learning/previews/alura/csharp-oop.jpg',
  },
  {
    id: 'alura-dotnet6-relating-entities',
    title: '.NET 6: Relating Entities',
    provider: 'Alura',
    image: '/learning/alura/Alura_.NET_%20Relating_Entities_page_1.png',
    pages: [
      '/learning/alura/Alura_.NET_%20Relating_Entities_page_1.png',
      '/learning/alura/Alura_.NET_%20Relating_Entities_page_2.png',
    ],
    preview: '/learning/previews/alura/dotnet6-relating-entities.jpg',
  },
  {
    id: 'alura-dotnet6-identity',
    title: '.NET 6 and Identity: Implementing User Control',
    provider: 'Alura',
    image: '/learning/alura/Alura_.NET6_Identity_page_1.png',
    pages: [
      '/learning/alura/Alura_.NET6_Identity_page_1.png',
      '/learning/alura/Alura_.NET6_Identity_page_2.png',
    ],
    preview: '/learning/previews/alura/dotnet6-identity.jpg',
  },
];

const certificateImages = [
  ...credentials.filter((credential) => credential.image),
  ...additionalCertificates,
  ...shortCourses.filter((course) => course.image),
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

function CertificatePreview({ certificate }) {
  return (
    <a
      className="credential-preview"
      href={certificate.image}
      data-certificate-dialog={`certificate-${certificate.id}`}
      aria-label={`View certificate: ${certificate.title}`}
    >
      <img src={certificate.preview} alt="" loading="lazy" draggable="false" />
      <span>View</span>
    </a>
  );
}

function ProjectThumbnail({ project }) {
  if (project.thumbnail) {
    return <img className="project-thumbnail-image" src={project.thumbnail} alt={`${project.name} project thumbnail`} loading="lazy" />;
  }

  return (
    <div className="project-thumbnail-fallback" aria-hidden="true">
      <div className="thumb-orbit thumb-orbit-one" />
      <div className="thumb-orbit thumb-orbit-two" />
      <div className="thumb-window">
        <div className="thumb-window-bar"><i /><i /><i /></div>
        <div className="thumb-brand">G<span>.</span></div>
        <div className="thumb-lines"><i /><i /><i /></div>
      </div>
      <span className="thumb-caption">LEARN · PRACTICE · GROW</span>
    </div>
  );
}

function App() {
  return (
    <main className="page-shell">
      <div className="site-frame">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Raphael Cordon, home">RC<span>.</span></a>
          <nav aria-label="Main navigation" className="main-nav">
            <a href="#profile">Profile</a>
            <a href="#career">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#credentials">Learning</a>
          </nav>
          <div className="header-socials" aria-label="Professional profiles">
            <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon /></a>
            <a href={profileLinks.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
          </div>
        </header>

        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy" id="profile">
            <p className="eyebrow"><span className="status-dot" /> IT PROFESSIONAL <span className="eyebrow-separator">·</span> SWITZERLAND</p>
            <h1 id="hero-title">Raphael Cordon</h1>
            <p className="hero-headline">IT project leadership<br className="desktop-break" /> and hands-on software development.</p>
            <p className="hero-description">Nearly two decades in IT, with over 10 years in project leadership and hands-on .NET development experience.</p>
          </div>
        </section>

        <section className="track-grid" aria-label="Professional focus areas">
          {strengths.map((track) => (
            <article
              className="track-card"
              key={track.number}
              style={{ '--track-image': `url("${track.backgroundImage}")` }}
            >
              <div className="track-topline">
                <span className="track-number">{track.number}</span>
                <span className="track-eyebrow">{track.eyebrow}</span>
              </div>
              <h2>{track.title}</h2>
              <p>{track.text}</p>
              <div className="track-footer"><span className="track-detail">{track.detail}</span></div>
            </article>
          ))}
        </section>

        <section className="content-section career-section" id="career" aria-labelledby="career-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">A CONTINUOUS IT CAREER</p>
              <h2 id="career-title">Experience across disciplines<span>.</span></h2>
            </div>
            <p className="section-intro">Project leadership and software development are complementary parts of one career in technology.</p>
          </div>
          <ol className="career-list">
            {career.map((role) => (
              <li className="career-item" key={role.title}>
                <div className="career-period">{role.period}</div>
                <div className="career-marker" aria-hidden="true"><span /></div>
                <div className="career-copy">
                  <h3>{role.title}</h3>
                  <p className="career-organization">{role.organization}</p>
                  <p className="career-description">{role.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">PERSONAL WORK</p>
              <h2 id="projects-title">Projects in practice<span>.</span></h2>
            </div>
            <p className="section-intro">A curated set of live products and public work. Every project link opens separately.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <ProjectThumbnail project={project} />
                <div className="project-card-body">
                  <div className="project-card-topline">
                    <span className="project-type">{project.type}</span>
                    <span className="project-status"><i /> Live</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="technology-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-links">
                    <a href={project.url} target="_blank" rel="noopener noreferrer">Visit live project <ArrowIcon /></a>
                    {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer">Source code <ArrowIcon /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section evidence-section" id="evidence" aria-labelledby="evidence-title">
          <div className="section-heading evidence-heading">
            <div>
              <p className="section-kicker">OPTIONAL DETAIL</p>
              <h2 id="evidence-title">Selected evidence<span>.</span></h2>
            </div>
            <p className="section-intro">Selected examples of cross-functional delivery and hands-on engineering, grouped by track.</p>
          </div>
          <div className="evidence-switcher">
            {evidenceTracks.map((track) => (
              <details className="evidence-disclosure" name="evidence-tracks" key={track.id}>
                <summary>
                  <span className="evidence-number">{track.number}</span>
                  <span className="evidence-track-title">{track.title}</span>
                  <span className="evidence-count">{track.examples.length} examples</span>
                  <span className="evidence-toggle" aria-hidden="true">+</span>
                </summary>
                <div className="evidence-examples">
                  {track.examples.map((example) => (
                    <article className="evidence-example" key={example.title}>
                      <p className="evidence-organization">{example.organization}</p>
                      <h3>{example.title}</h3>
                      <p>{example.text}</p>
                      <ul className="evidence-tags" aria-label="Highlights">
                        {example.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="content-section credentials-section" id="credentials" aria-labelledby="credentials-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">CREDENTIALS & CONTINUOUS LEARNING</p>
              <h2 id="credentials-title">Learning, applied<span>.</span></h2>
            </div>
            <p className="section-intro">A curated selection of formal qualifications and ongoing learning. Select a certificate to view it here.</p>
          </div>
          <div className="credentials-layout">
            <div className="credential-list" aria-label="Formal qualifications and certifications">
              {credentials.map((credential) => (
                <div className="credential-row" key={credential.id}>
                  <span className="credential-check" aria-hidden="true">✓</span>
                  <span className="credential-title">{credential.title}</span>
                  {credential.image && (
                    <a
                      className="credential-preview"
                      href={credential.image}
                      data-certificate-dialog={`certificate-${credential.id}`}
                      aria-label={`View certificate: ${credential.title}`}
                    >
                      <img src={credential.preview} alt="" loading="lazy" draggable="false" />
                      <span>View</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
            <aside className="learning-panel">
              <p className="panel-label">ADDITIONAL LEARNING</p>
              <h3>Small steps, consistent progress.</h3>
              <div className="learning-group">
                <span>GERMAN</span>
                <div className="learning-certificate">
                  <p>Intensive course certificates · B1.1, A2.2, A2.1, A1.2, A1.1</p>
                  <CertificatePreview certificate={additionalCertificates.find((certificate) => certificate.id === 'german-b1-1')} />
                </div>
              </div>
              <div className="learning-group">
                <span>ITALIAN</span>
                {additionalCertificates.filter((certificate) => certificate.group === 'ITALIAN').map((certificate) => (
                  <div className="learning-certificate" key={certificate.id}>
                    <p>{certificate.title}</p>
                    <CertificatePreview certificate={certificate} />
                  </div>
                ))}
              </div>
              <div className="learning-group">
                <span>TECHNICAL COURSES</span>
                {additionalCertificates.filter((certificate) => certificate.group === 'TECHNICAL COURSES').map((certificate) => (
                  <div className="learning-certificate" key={certificate.id}>
                    <p>{certificate.title}</p>
                    <CertificatePreview certificate={certificate} />
                  </div>
                ))}
                <details className="learning-course-disclosure">
                  <summary>
                    <span>Short courses</span>
                    <span className="learning-course-count">{shortCourses.length}</span>
                    <span className="learning-course-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="learning-course-content">
                    {['Balta.io', 'Alura', 'FIAP'].map((provider) => (
                      <div className="learning-course-provider" key={provider}>
                        <h4>{provider}</h4>
                        {shortCourses.filter((course) => course.provider === provider).map((course) => (
                          <div className="learning-certificate" key={course.id}>
                            <p>{course.title}</p>
                            {course.image && <CertificatePreview certificate={course} />}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </aside>
          </div>
          <div className="certificate-viewers" aria-label="Certificate images">
            {certificateImages.map((credential) => (
              <dialog className="certificate-viewer" id={`certificate-${credential.id}`} key={credential.id} aria-labelledby={`certificate-title-${credential.id}`}>
                <div className="certificate-viewer-panel">
                  <button className="certificate-viewer-close" type="button" data-certificate-close aria-label="Close certificate viewer">×</button>
                  <h3 id={`certificate-title-${credential.id}`}>{credential.title}</h3>
                  {(credential.pages || [credential.image]).map((page, index) => (
                    <img
                      className="certificate-document"
                      key={page}
                      src={page}
                      alt={`${credential.title} credential${credential.pages ? `, page ${index + 1}` : ''}`}
                      draggable="false"
                      loading="lazy"
                    />
                  ))}
                </div>
              </dialog>
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <span>© Raphael Cordon</span>
          <span>Project delivery <i>·</i> Software engineering</span>
          <div className="footer-socials">
            <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon /></a>
            <a href={profileLinks.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon /></a>
          </div>
        </footer>
      </div>
    </main>
  );
}

export default App;
