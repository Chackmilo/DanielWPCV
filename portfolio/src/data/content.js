export const content = {
    nav: {
        about: { en: "About", es: "Sobre Mí" },
        skills: { en: "Skills", es: "Habilidades" },
        timeline: { en: "Trajectory", es: "Trayectoria" },
        projects: { en: "Projects", es: "Proyectos" },
        education: { en: "Education", es: "Educación" },
        recommendations: { en: "Recommendations", es: "Recomendaciones" },
        certifications: { en: "Certifications", es: "Certificaciones" },
        blog: { en: "Blog", es: "Blog" },
    },

    about: {
        title: { en: "About Me", es: "Sobre Mí" },
        headline: "Daniel Camilo Pardo Figueroa",
        subtitle: {
            en: "Senior AI, Data & Business Intelligence Analyst | Data & AI Strategy · Digital Products · BI · ML · GenAI",
            es: "Senior AI, Data & Business Intelligence Analyst | Estrategia de Datos e IA · Productos Digitales · BI · ML · GenAI",
        },
        statusBadge: {
            en: "Available for Strategic Roles",
            es: "Disponible para Roles Estratégicos",
        },
        whoIAm: {
            title: { en: "Executive Profile & Value Proposition", es: "Perfil Ejecutivo y Propuesta de Valor" },
            text: {
                en: "Industrial and Chemical Engineer (Master in Business Engineering & Supply Chain) with 11+ years in data, analytics and digital transformation across LATAM, the US, Europe and Africa. At RippleNami I architected an enterprise data lakehouse (99.9% data accuracy across 5M+ records), scaled ingestion from 50M to 500M+ records per day and led ML prediction models reaching 95%+ accuracy. At inDrive I led product-led growth (1.5x GMV, 40% MAU) and delivered 50+ executive dashboards. As co-founder and CEO of twinlu, I owned the P&L. Today I build production AI agents for clients through NablaOps.",
                es: "Ingeniero Industrial y Químico (Máster en Ingeniería de Negocios y Cadena de Suministro) con más de 11 años en datos, analítica y transformación digital en LATAM, EE. UU., Europa y África. En RippleNami diseñé un data lakehouse corporativo (99.9% de precisión de datos en 5M+ registros), escalé la ingesta de 50M a 500M+ registros por día y lideré modelos de predicción ML con 95%+ de precisión. En inDrive lideré el crecimiento de producto (1.5x en GMV, 40% en MAU) y entregué 50+ dashboards ejecutivos. Como cofundador y CEO de twinlu respondí por el P&L. Hoy construyo agentes de IA en producción para clientes a través de NablaOps.",
            },
        },
        executiveCards: [
            {
                icon: "database",
                title: { en: "Enterprise Data Strategy & Lakehouse", es: "Estrategia de Datos y Lakehouse" },
                text: {
                    en: "Architecting modern data stacks (BigQuery, dbt, Airflow, Great Expectations): 50+ queries cut from 15 minutes to 30 seconds, ingestion scaled from 50M to 500M+ records per day, 99.9% data accuracy across 5M+ records and ~40% lower KPI reporting latency.",
                    es: "Arquitectura de stacks modernos de datos (BigQuery, dbt, Airflow, Great Expectations): 50+ consultas reducidas de 15 minutos a 30 segundos, ingesta escalada de 50M a 500M+ registros por día, 99.9% de precisión de datos en 5M+ registros y ~40% menos latencia en el reporte de KPIs.",
                },
                accent: "emerald",
            },
            {
                icon: "cpu",
                title: { en: "Production Agentic AI & MLOps", es: "IA Agéntica en Producción y MLOps" },
                text: {
                    en: "Building multi-channel AI agents (LangGraph, LangChain, RAG, n8n) on Docker that qualify each lead and hand it over to a person, with versioned evaluation suites, CI and monitoring in production.",
                    es: "Construcción de agentes de IA multicanal (LangGraph, LangChain, RAG, n8n) sobre Docker que califican cada lead y lo pasan a una persona, con suites de evaluación versionadas, CI y monitoreo en producción.",
                },
                accent: "indigo",
            },
            {
                icon: "trending-up",
                title: { en: "Growth & Digital Product", es: "Growth y Producto Digital" },
                text: {
                    en: "Led product-led growth across inDrive's LATAM delivery operations (1.5x GMV, 40% MAU, 60% operations growth, 20% operational efficiency) and delivered 50+ executive dashboards with real-time visibility into commercial health.",
                    es: "Crecimiento liderado por producto en las operaciones de delivery de inDrive en LATAM (1.5x en GMV, 40% en MAU, 60% en operaciones, 20% en eficiencia operativa) y 50+ dashboards ejecutivos con visibilidad en tiempo real de la salud comercial.",
                },
                accent: "cyan",
            },
        ],
        metrics: [
            {
                value: "~40%",
                label: { en: "KPI Latency Reduction", es: "Reducción de Latencia en KPIs" },
                detail: { en: "Automated with Python + Airflow (RippleNami)", es: "Automatizado con Python + Airflow (RippleNami)" },
                glow: "emerald",
            },
            {
                value: "1.5x",
                label: { en: "LATAM GMV Growth", es: "Crecimiento de GMV en LATAM" },
                detail: { en: "Product-led growth (inDrive)", es: "Crecimiento liderado por producto (inDrive)" },
                glow: "cyan",
            },
            {
                value: "500M+",
                label: { en: "Records Ingested per Day", es: "Registros Ingeridos por Día" },
                detail: { en: "Scaled from 50M/day (RippleNami)", es: "Escalado desde 50M/día (RippleNami)" },
                glow: "indigo",
            },
            {
                value: "99.9%",
                label: { en: "Data Accuracy", es: "Precisión de Datos" },
                detail: { en: "5M+ records, Great Expectations (RippleNami)", es: "5M+ registros, Great Expectations (RippleNami)" },
                glow: "amber",
            },
            {
                value: "30x",
                label: { en: "SQL Query Speedup", es: "Aceleración de Consultas SQL" },
                detail: { en: "15 min → 30 sec execution avg", es: "Promedio de 15 min → 30 seg" },
                glow: "emerald",
            },
            {
                value: "95%+",
                label: { en: "ML Prediction Accuracy", es: "Precisión de Predicción ML" },
                detail: { en: "Models led with Data Science (RippleNami)", es: "Modelos junto a Data Science (RippleNami)" },
                glow: "indigo",
            },
        ],
        openTo: {
            title: { en: "Target Roles & Engagement", es: "Roles Objetivo & Modalidad" },
            text: {
                en: "Director / Head of Data · AI Strategy & Engineering · Lead Data Architect · Digital Product Leadership · Senior Consulting Advisor",
                es: "Director / Head of Data · Estrategia de IA & Ingeniería · Lead Data Architect · Liderazgo de Producto Digital · Asesor Senior de Consultoría",
            },
        },
        contact: {
            location: "Bogotá, Colombia (Open to Global Remote / Relocation)",
            email: "chackmilo@gmail.com",
            phone: "+57 3103235141",
            linkedin: "https://www.linkedin.com/in/daniel-camilo-pardo-figueroa-656544153/",
            github: "https://github.com/Chackmilo",
            whatsapp: "https://wa.me/573103235141",
            cv: "/CV_Daniel_Pardo.pdf",
        },
    },

    timeline: [
        {
            id: "ripplenami",
            period: "2025 - Present",
            role: { en: "Senior AI, Data & Business Intelligence Analyst", es: "Senior AI, Data & Business Intelligence Analyst" },
            company: { en: "RippleNami", es: "RippleNami" },
            location: "USA / Global Remote",
            isCurrent: true,
            achievements: [
                {
                    en: "Architected and deployed a scalable enterprise data lakehouse (BigQuery, dbt, Airflow, Great Expectations): 50+ queries cut from 15 minutes to 30 seconds (30x faster) and 99.9% data accuracy across 5M+ records.",
                    es: "Diseñó y desplegó un data lakehouse corporativo escalable (BigQuery, dbt, Airflow, Great Expectations): 50+ consultas reducidas de 15 minutos a 30 segundos (30x más rápido) y 99.9% de precisión de datos en 5M+ registros.",
                },
                {
                    en: "Designed automated KPI/OKR frameworks with Python and Airflow, reducing executive reporting latency by ~40% and enabling real-time analytics for C-level executives.",
                    es: "Diseñó frameworks automatizados de KPI/OKR con Python y Airflow, reduciendo ~40% la latencia de los reportes ejecutivos y habilitando analítica en tiempo real para el C-level.",
                },
                {
                    en: "Oversaw the development of Superset and Power BI dashboards on advanced SQL models, standardizing KPI reporting and delivering executive-ready insights for weekly C-level reviews.",
                    es: "Supervisó el desarrollo de dashboards en Superset y Power BI sobre modelos SQL avanzados, estandarizando el reporte de KPI y entregando hallazgos listos para las revisiones semanales de la alta dirección.",
                },
                {
                    en: "Led the development of ML prediction models reaching 95%+ accuracy, prioritizing the model roadmap and governing readiness gates with Data Science leads.",
                    es: "Lideró el desarrollo de modelos de predicción ML con 95%+ de precisión, priorizando el roadmap de modelos y gobernando los gates de readiness con los líderes de Data Science.",
                },
                {
                    en: "Designed and automated SQL and NoSQL data pipelines (ETL) in Python and Airflow that unify 10+ data sources in the lakehouse, scaling ingestion from 50M to 500M+ records per day.",
                    es: "Diseñó y automatizó pipelines de datos SQL y NoSQL (ETL) en Python y Airflow que unifican 10+ fuentes en el lakehouse, escalando la ingesta de 50M a 500M+ registros por día.",
                },
                {
                    en: "Orchestrated five concurrent Data Science and Engineering workstreams, and mentored a team of five Data Engineers and ML specialists.",
                    es: "Orquestó cinco workstreams simultáneos de Data Science e Ingeniería, y dio mentoría a un equipo de cinco ingenieros de datos y especialistas en ML.",
                },
            ],
            tech: ["BigQuery", "dbt", "Airflow", "Python", "SQL", "Power BI", "Apache Superset", "Great Expectations", "Azure DevOps", "Snowflake", "AWS"],
        },
        {
            id: "nablaops",
            period: "2024 - Present",
            role: { en: "Founder & Consulting Lead", es: "Fundador y Líder de Consultoría" },
            company: { en: "NablaOps", es: "NablaOps" },
            location: "Bogotá / Remote",
            isCurrent: true,
            achievements: [
                {
                    en: "Engineered and deployed multi-channel AI agents using Python, LangChain, LangGraph, RAG, and n8n, containerized on Docker.",
                    es: "Construyó y desplegó agentes de IA multicanal usando Python, LangChain, LangGraph, RAG y n8n, containerizados en Docker.",
                },
                {
                    en: "Built digital ecosystems for clients such as Monomiel and Fortuna Migration, automating marketing and customer service and handing the conversation over to a person when the case calls for it.",
                    es: "Creó ecosistemas digitales para clientes como Monomiel y Fortuna Migration, automatizando marketing y atención al cliente y pasando la conversación a una persona cuando el caso lo requiere.",
                },
                {
                    en: "Iterated ROI-driven marketing campaigns, tracked through executive dashboards.",
                    es: "Iteró campañas de marketing orientadas a ROI, medidas con dashboards ejecutivos.",
                },
            ],
            tech: ["Python", "LangChain", "LangGraph", "RAG", "n8n", "Docker", "FastAPI", "PostgreSQL", "Snowflake", "AWS"],
        },
        {
            id: "indrive",
            period: "2022 - 2024",
            role: { en: "Senior Product & Growth Manager", es: "Senior Product & Growth Manager" },
            company: { en: "inDrive LATAM Delivery", es: "inDrive LATAM Delivery" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Led product-led growth across LATAM delivery operations: 1.5x GMV, 40% MAU growth, 60% operations growth and a 20% increase in operational efficiency.",
                    es: "Dirigió el crecimiento liderado por producto en las operaciones de delivery en LATAM: 1.5x en GMV, 40% de crecimiento en MAU, 60% de crecimiento operativo y 20% más de eficiencia operativa.",
                },
                {
                    en: "Standardized KPI/OKR reporting and delivered 50+ executive dashboards with BI tools and Salesforce, giving real-time visibility into model performance and commercial health across LATAM.",
                    es: "Estandarizó el reporte KPI/OKR y entregó 50+ dashboards ejecutivos con herramientas BI y Salesforce, dando visibilidad en tiempo real del desempeño de los modelos y la salud comercial en LATAM.",
                },
                {
                    en: "Designed 'do X, get Y' campaigns that increased customer retention by 20%, and drove digital-transformation initiatives that improved operational efficiency by 30% for delivery users and 20% for couriers.",
                    es: "Diseñó campañas tipo 'haz X y recibe Y' que aumentaron la retención de clientes 20%, e impulsó iniciativas de transformación digital que mejoraron la eficiencia operativa 30% para usuarios de delivery y 20% para couriers.",
                },
                {
                    en: "Deployed dynamic-pricing ML algorithms and GPT agents for customer support, and ran A/B tests.",
                    es: "Desplegó algoritmos de ML para precios dinámicos y agentes GPT para soporte al cliente, e hizo pruebas A/B.",
                },
                {
                    en: "Collaborated with engineering teams on the data warehouse design for B2B and P2P users, developed Python ETL scripts for operational and financial data, and turned that data into insights that shaped strategic decisions.",
                    es: "Trabajó con los equipos de ingeniería en el diseño del data warehouse para usuarios B2B y P2P, desarrolló scripts ETL en Python para datos operativos y financieros, y convirtió esos datos en hallazgos que influyeron en decisiones estratégicas.",
                },
            ],
            tech: ["SQL", "Python", "dbt", "Power BI", "Apache Superset", "Salesforce", "Azure DevOps", "Snowflake", "A/B Testing"],
        },
        {
            id: "twinlu",
            period: "2020 - 2022",
            role: { en: "CEO & Co-Founder", es: "CEO y Cofundador" },
            company: { en: "twinlu", es: "twinlu" },
            location: "Bogotá / Remote",
            isCurrent: false,
            achievements: [
                {
                    en: "Co-founded and led a digital-transformation consultancy, defining its corporate strategy, managing the operating budget forecast and risk, and owning the P&L.",
                    es: "Cofundó y lideró una consultoría de transformación digital, definiendo la estrategia corporativa, gestionando la previsión del presupuesto operativo y los riesgos, y respondiendo por el P&L.",
                },
                {
                    en: "Modernized digital and e-commerce strategies for 50+ regional B2B clients across multiple industries, with targeted automation, end-to-end process optimization and 3x average revenue growth for top clients.",
                    es: "Modernizó las estrategias digitales y de e-commerce de 50+ clientes B2B regionales de múltiples industrias, con automatización dirigida, optimización integral de procesos y un crecimiento promedio de 3x en los ingresos de los clientes principales.",
                },
                {
                    en: "Designed marketplace data architecture using OrientDB (NoSQL) and built Tableau reports on sales funnels.",
                    es: "Diseñó la arquitectura de datos de un marketplace con OrientDB (NoSQL) e implementó reportes en Tableau sobre los embudos de ventas.",
                },
                {
                    en: "Managed supply chain optimization and crowdfunding initiatives to improve operational efficiency and project viability, achieving over 30% profitability.",
                    es: "Gestionó iniciativas de optimización de la cadena de suministro y de crowdfunding para mejorar la eficiencia operativa y la viabilidad de los proyectos, con una rentabilidad de más del 30%.",
                },
                {
                    en: "Developed revenue forecasts and led e-commerce growth initiatives to drive sales and market presence.",
                    es: "Desarrolló proyecciones de ingresos y lideró iniciativas de crecimiento en e-commerce para impulsar las ventas y la presencia en el mercado.",
                },
            ],
            tech: ["Business Strategy", "Digital Transformation", "E-commerce", "P&L Management", "Budget Management", "OrientDB", "Tableau", "Snowflake"],
        },
        {
            id: "urt",
            period: "2021 - 2022",
            role: { en: "BI & Project Manager", es: "Gerente de BI y Proyectos" },
            company: { en: "Land Restitution Unit (URT), Colombia", es: "Unidad de Restitución de Tierras (URT)" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Led Agile (Scrum) software development teams through the SDLC, driving digital transformation.",
                    es: "Lideró equipos ágiles (Scrum) de desarrollo de software a lo largo del SDLC, impulsando la transformación digital.",
                },
                {
                    en: "Spearheaded strategy with business intelligence, fostering a data-driven culture to support informed decisions aligned with the digital product goals.",
                    es: "Lideró la estrategia con inteligencia de negocios, fomentando una cultura basada en datos para apoyar decisiones informadas y alineadas con las metas de los productos digitales.",
                },
                {
                    en: "Conducted strategic planning and operational budget forecasting to ensure project viability and growth.",
                    es: "Realizó la planeación estratégica y la proyección del presupuesto operativo para asegurar la viabilidad y el crecimiento de los proyectos.",
                },
            ],
            tech: ["Scrum", "SDLC", "Business Intelligence", "Strategic Planning", "Budget Forecasting"],
        },
        {
            id: "procuraduria",
            period: "2020 - 2021",
            role: { en: "Product and Project Manager", es: "Gerente de Producto y Proyectos" },
            company: { en: "Office of the Inspector General of Colombia (Procuraduría)", es: "Procuraduría General de la Nación" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Directed a project portfolio, building strong client relationships to align expectations and deliver results.",
                    es: "Dirigió un portafolio de proyectos, construyendo relaciones sólidas con los clientes para alinear expectativas y dar resultados.",
                },
                {
                    en: "Conducted economic and financial analysis to define budgets, keeping projects financially viable and aligned with strategic goals.",
                    es: "Realizó análisis económico y financiero para definir los presupuestos, manteniendo los proyectos viables y alineados con las metas estratégicas.",
                },
                {
                    en: "Oversaw risk management and provided team leadership to 16 people, ensuring effective resource allocation and team performance.",
                    es: "Supervisó la gestión de riesgos y ejerció el liderazgo de equipos, con 16 personas a cargo, asegurando la asignación efectiva de recursos y el desempeño del equipo.",
                },
            ],
            tech: ["Project Management", "Financial Analysis", "Budget Management", "Risk Management", "Team Leadership"],
        },
        {
            id: "mintic",
            period: "2019 - 2020",
            role: { en: "PMO, Finance and Strategic Manager", es: "Gerente de PMO, Finanzas y Estrategia" },
            company: { en: "Ministry of Information and Communication Technologies (MinTIC), Colombia", es: "Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC)" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Planned and monitored a portfolio of digital-transformation projects with Lean, Kanban and Waterfall, to advance the IT industry and digital commerce.",
                    es: "Planeó e hizo seguimiento a un portafolio de proyectos de transformación digital con Lean, Kanban y Waterfall, para impulsar la industria de TI y el comercio digital.",
                },
                {
                    en: "Achieved a receivables recovery of over 40% through effective project management.",
                    es: "Logró una recuperación de cartera de más del 40% mediante una gestión de proyectos efectiva.",
                },
                {
                    en: "Coordinated large-scale cross-agency data initiatives, managing timelines, milestone deliverables and multi-stakeholder communications within strict public-sector constraints.",
                    es: "Coordinó iniciativas de datos entre agencias a gran escala, gestionando cronogramas, entregables y comunicaciones con múltiples stakeholders dentro de las restricciones estrictas del sector público.",
                },
                {
                    en: "Delivered strategic government reports and Tableau control dashboards tracking the budget and physical progress of projects, directly supporting revenue-recovery efforts and budget optimization.",
                    es: "Entregó reportes estratégicos de gobierno y dashboards de control en Tableau del avance presupuestal y físico de los proyectos, que apoyaron directamente la recuperación de ingresos y la optimización presupuestal.",
                },
                {
                    en: "Managed a team of 24 people and coordinated financial and planning analyses to support project execution and resource allocation.",
                    es: "Gestionó un equipo de 24 personas y coordinó análisis financieros y de planeación para apoyar la ejecución de los proyectos y la asignación de recursos.",
                },
            ],
            tech: ["PMO", "Program Management", "Stakeholder Management", "SQL", "Power BI", "Tableau"],
        },
        {
            id: "dnp",
            period: "2017 - 2019",
            role: { en: "Business Process Manager", es: "Gerente de Procesos de Negocio" },
            company: { en: "National Planning Department (DNP), Colombia", es: "Departamento Nacional de Planeación (DNP)" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Delivered strategic dashboards and reports that showed how far each project had advanced, in budget and in physical terms.",
                    es: "Entregó dashboards y reportes estratégicos para controlar cuánto avanzaba cada proyecto, tanto en lo presupuestal como en lo físico.",
                },
                {
                    en: "Optimized national supply-chain and operational workflows using forecasting, process improvement and data-driven decision frameworks.",
                    es: "Optimizó la cadena de suministro nacional y los flujos operativos con forecasting, mejora de procesos y marcos de decisión basados en datos.",
                },
                {
                    en: "Conducted budget forecasting to secure the financial viability and resource allocation of projects.",
                    es: "Realizó proyecciones de presupuesto para asegurar la viabilidad financiera y la asignación de recursos de los proyectos.",
                },
                {
                    en: "Managed a team of 8 people, fostering a productive and collaborative work environment.",
                    es: "Gestionó un equipo de 8 personas, fomentando un ambiente de trabajo productivo y colaborativo.",
                },
            ],
            tech: ["Forecasting", "Process Improvement", "Supply Chain", "Data Integration", "Digital Transformation"],
        },
        {
            id: "alcaldia",
            period: "2016 - 2017",
            role: { en: "Operational Specialist", es: "Especialista de Operaciones" },
            company: { en: "General Secretariat, Mayor's Office of Bogotá", es: "Secretaría General de la Alcaldía Mayor de Bogotá" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Supported the Planning Advisory Office to improve the effectiveness and strategic alignment of its projects.",
                    es: "Apoyó a la Oficina Asesora de Planeación para mejorar la efectividad y la alineación estratégica de sus proyectos.",
                },
                {
                    en: "Implemented an Integrated Management System (HSEQ) for health, safety, environmental and quality standards.",
                    es: "Implementó un Sistema Integrado de Gestión (HSEQ) para los estándares de salud, seguridad, medio ambiente y calidad.",
                },
            ],
            tech: ["Strategic Planning", "HSEQ"],
        },
        {
            id: "ungrd",
            period: "2015",
            role: { en: "Assistant Manager Supply Chain", es: "Subgerente de Cadena de Suministro" },
            company: { en: "National Unit for Disaster Risk Management (UNGRD), Colombia", es: "Unidad Nacional para la Gestión del Riesgo de Desastres (UNGRD)" },
            location: "Bogotá, Colombia",
            isCurrent: false,
            achievements: [
                {
                    en: "Supervised the execution and monitoring of the supply chain to mitigate technological risks, ensuring operational continuity and efficiency.",
                    es: "Supervisó la ejecución y el seguimiento de la cadena de suministro para mitigar riesgos tecnológicos, asegurando la continuidad y la eficiencia de la operación.",
                },
            ],
            tech: ["Supply Chain", "Risk Management"],
        },
    ],

    skills: [
        {
            icon: "database",
            categoryKey: "lakehouse",
            title: { en: "Data Strategy & Modern Lakehouse", es: "Estrategia de Datos y Lakehouse" },
            description: {
                en: "Enterprise lakehouse architecture, query optimization, data quality frameworks and data governance.",
                es: "Arquitectura lakehouse corporativa, optimización de consultas, frameworks de calidad y gobierno de datos.",
            },
            tools: ["BigQuery", "dbt", "Airflow", "Snowflake", "AWS", "Great Expectations", "Data Governance"],
        },
        {
            icon: "cpu",
            categoryKey: "ai",
            title: { en: "GenAI, LLMs & Agentic Systems", es: "IA Generativa, LLMs y Agentes IA" },
            description: {
                en: "AI agents with a person in the loop, RAG pipelines, prompt engineering, LLM evaluation and model governance.",
                es: "Agentes de IA con supervisión humana, pipelines RAG, ingeniería de prompts, evaluación de LLMs y gobierno de modelos.",
            },
            tools: ["LangGraph", "LangChain", "RAG", "Claude Code", "OpenAI / DeepSeek", "n8n", "Hugging Face"],
        },
        {
            icon: "terminal",
            categoryKey: "engineering",
            title: { en: "Data Engineering & Python Ecosystem", es: "Ingeniería de Datos y Ecosistema Python" },
            description: {
                en: "ETL pipelines, API development, automated testing, CI/CD and containerized deployment.",
                es: "Pipelines ETL, desarrollo de APIs, pruebas automatizadas, CI/CD y despliegue en contenedores.",
            },
            tools: ["Python", "Advanced SQL", "FastAPI", "PostgreSQL", "OrientDB", "Docker", "Git / CI-CD", "Bash"],
        },
        {
            icon: "pie-chart",
            categoryKey: "bi",
            title: { en: "Business Intelligence & Executive Analytics", es: "Inteligencia de Negocios y Analítica Ejecutiva" },
            description: {
                en: "Executive dashboards, KPI/OKR frameworks, automated reporting and real-time analytics for C-level decisions.",
                es: "Dashboards ejecutivos, frameworks KPI/OKR, reportería automatizada y analítica en tiempo real para decisiones C-level.",
            },
            tools: ["Power BI", "Apache Superset", "Tableau", "Streamlit", "KPI/OKR"],
        },
        {
            icon: "trending-up",
            categoryKey: "product",
            title: { en: "Digital Product Strategy & Growth", es: "Estrategia de Producto Digital y Growth" },
            description: {
                en: "Product-led growth, retention campaigns, A/B tests, dynamic pricing, KPI/OKR tracking and agile delivery.",
                es: "Crecimiento liderado por producto, campañas de retención, pruebas A/B, precios dinámicos, seguimiento de KPI/OKR y entrega ágil.",
            },
            tools: ["Product Management", "A/B Testing", "Dynamic Pricing", "PMP", "Scrum", "Jira", "Salesforce"],
        },
        {
            icon: "users",
            categoryKey: "leadership",
            title: { en: "Program & Executive Leadership", es: "Liderazgo de Programas y Ejecutivo" },
            description: {
                en: "Coordinating Data Science, MLOps and engineering workstreams across countries, mentoring, clear executive updates, and P&L ownership as a CEO.",
                es: "Coordinación de frentes de Data Science, MLOps e ingeniería en varios países, mentoría, informes ejecutivos claros y responsabilidad de P&L como CEO.",
            },
            tools: ["Program Management", "Stakeholder Mgmt", "P&L Management", "Mentoring", "Cross-functional Delivery"],
        },
    ],

    projectCategories: [
        { id: "all", label: { en: "All Projects", es: "Todos los Proyectos" } },
        { id: "data-strategy", label: { en: "Data Strategy & Lakehouse", es: "Estrategia de Datos & Lakehouse" } },
        { id: "ai-agents", label: { en: "AI Agents & GenAI", es: "Agentes IA & GenAI" } },
        { id: "product-growth", label: { en: "Product & Growth", es: "Producto & Crecimiento" } },
    ],

    projects: [
        {
            category: "data-strategy",
            title: {
                en: "Senior AI, Data & Business Intelligence Analyst",
                es: "Senior AI, Data & Business Intelligence Analyst",
            },
            company: "RippleNami (2025 - Present)",
            description: {
                en: "Situation: Analytics and AI capabilities needed modernizing at a global level. Task: Architect an enterprise data lakehouse and lead the development of ML prediction models with a cross-functional team. Action: Deployed a scalable data lakehouse on BigQuery, dbt and Airflow, automated ETL pipelines over 10+ data sources, optimized 50+ queries (from 15 min to 30 sec), put quality frameworks in place with Great Expectations (99.9% data accuracy across 5M+ records), and governed CI/CD checkpoints and model promotion to production in Azure DevOps. Result: Scaled ingestion from 50M to 500M+ records per day, reduced KPI delivery latency by ~40%, gave C-level executives real-time analytics, and reached 95%+ ML prediction accuracy.",
                es: "Situación: Las capacidades de analítica e IA necesitaban modernizarse a nivel global. Tarea: Diseñar un data lakehouse corporativo y liderar el desarrollo de modelos de predicción ML con un equipo multifuncional. Acción: Despliegue de un data lakehouse escalable en BigQuery, dbt y Airflow, automatización de pipelines ETL sobre 10+ fuentes de datos, optimización de 50+ consultas (de 15 min a 30 seg), frameworks de calidad con Great Expectations (99.9% de precisión de datos en 5M+ registros) y gobierno de los checkpoints de CI/CD y la promoción de modelos a producción en Azure DevOps. Resultado: Ingesta escalada de 50M a 500M+ registros por día, reducción de ~40% en la latencia de entrega de KPIs, analítica en tiempo real para el C-level y 95%+ de precisión en predicción ML.",
            },
            metrics: [
                { value: "500M+", label: { en: "records per day", es: "registros por día" } },
                { value: "40%", label: { en: "faster KPI delivery", es: "entrega de KPIs más rápida" } },
                { value: "95%+", label: { en: "ML prediction accuracy", es: "precisión de predicción ML" } },
                { value: "99.9%", label: { en: "data accuracy", es: "precisión de datos" } },
                { value: "30x", label: { en: "SQL query speedup", es: "aceleración de consultas SQL" } },
            ],
            tech: ["BigQuery", "dbt", "Airflow", "Python", "SQL", "Power BI", "Great Expectations", "Azure DevOps", "Snowflake", "AWS"],
        },
        {
            category: "ai-agents",
            title: {
                en: "Production Multi-Tenant Agentic Architecture",
                es: "Arquitectura Agéntica Multi-Inquilino en Producción",
            },
            company: "Agente Core Framework (2026 - Present)",
            github: "https://github.com/Chackmilo/Agente",
            isPrivate: true,
            description: {
                en: "Situation: Businesses need production-ready AI agents with a person in the loop and strict security. Task: Design and deploy a scalable, fully asynchronous multi-tenant agent framework integrated with a CRM. Action: Built the core on LangGraph 1.x, FastAPI and PostgreSQL, with tenant isolation enforced in middleware, restricted checkpoint deserialization, Telegram and WhatsApp Business channels (HMAC authentication, signed URLs, burst debounce), Kommo CRM in sync, Sentry and Prometheus for observability, and a React / TypeScript Kanban dashboard. Result: The agent qualifies each WhatsApp lead and hands it over to a person, backed by 1,333+ unit tests, 256 Playwright E2E tests and a CI that runs lint, type checks, a security scan and a Docker build.",
                es: "Situación: Los negocios necesitan agentes de IA listos para producción, con supervisión humana y seguridad estricta. Tarea: Diseñar y desplegar un framework de agentes multi-tenant escalable, completamente asíncrono e integrado con un CRM. Acción: Construcción del núcleo sobre LangGraph 1.x, FastAPI y PostgreSQL, con aislamiento por tenant forzado en middleware, deserialización restringida de checkpoints, canales de Telegram y WhatsApp Business (autenticación HMAC, URLs firmadas, debounce de ráfagas), CRM Kommo sincronizado, observabilidad con Sentry y Prometheus, y un dashboard Kanban en React / TypeScript. Resultado: El agente califica cada lead de WhatsApp y lo pasa a una persona, respaldado por 1.333+ pruebas unitarias, 256 pruebas E2E en Playwright y un CI que corre lint, chequeo de tipos, escaneo de seguridad y build de Docker.",
            },
            metrics: [
                { value: "256+", label: { en: "Playwright E2E tests", es: "pruebas E2E Playwright" } },
                { value: "LangGraph 1.x", label: { en: "hardened checkpointer", es: "checkpointer blindado" } },
                { value: "1300+", label: { en: "unit tests", es: "pruebas unitarias" } },
                { value: "Multi-Channel", label: { en: "Telegram, WhatsApp, Kommo", es: "Telegram, WhatsApp, Kommo" } },
            ],
            tech: ["Python", "LangGraph 1.x", "FastAPI", "PostgreSQL", "Docker", "TypeScript", "React", "Playwright"],
        },
        {
            category: "ai-agents",
            title: {
                en: "Founder & Consulting Lead",
                es: "Fundador y Líder de Consultoría",
            },
            company: "NablaOps (2024 - Present)",
            description: {
                en: "Situation: Businesses need end-to-end digital transformation. Task: Provide consulting, marketing campaigns and multi-channel AI agents. Action: Built digital ecosystems for clients such as Monomiel (honey sales) and Fortuna Migration (immigration law), and AI agents with Python, LangChain, LangGraph, RAG and n8n, deployed on Docker and integrated with CRM and messaging channels. Result: Automated marketing and customer service, with the conversation handed over to a person when the case calls for it, and ROI-driven campaigns tracked through executive dashboards.",
                es: "Situación: Los negocios requieren transformación digital integral. Tarea: Proveer consultoría, campañas de marketing y agentes de IA multicanal. Acción: Construcción de ecosistemas digitales para clientes como Monomiel (venta de miel) y Fortuna Migration (derecho migratorio), y de agentes de IA con Python, LangChain, LangGraph, RAG y n8n, desplegados en Docker e integrados con CRM y canales de mensajería. Resultado: Marketing y atención al cliente automatizados, con traspaso de la conversación a una persona cuando el caso lo requiere, y campañas orientadas a ROI medidas con dashboards ejecutivos.",
            },
            metrics: [
                { value: "RAG", label: { en: "and LangGraph agents", es: "y agentes LangGraph" } },
                { value: "CRM", label: { en: "and messaging integration", es: "y mensajería integrados" } },
                { value: "ROI", label: { en: "driven campaigns", es: "como guía de las campañas" } },
            ],
            tech: ["Python", "LangChain", "LangGraph", "RAG", "n8n", "Docker", "FastAPI", "PostgreSQL"],
        },
        {
            category: "ai-agents",
            title: {
                en: "Dispute-Intake Agent & Policy-as-Code Co-Developer",
                es: "Co-Desarrollador de Agente de Disputas & Policy-as-Code",
            },
            company: "AlterEgo (Factored AI Hackathon 2026)",
            description: {
                en: "Situation: The Factored AI & Data Hackathon 2026 asked for an AI-first customer-service system for a synthetic LATAM bank. Task: Automate transaction-dispute intake in Spanish and Portuguese without ever moving money. Action: Built an Understand-Decide-Act-Verify-Escalate pipeline where deterministic policy-as-code makes every decision. Implemented the dispute policy as code with cited clause ids, act-and-verify tool gateway that reads back writes, S3-to-DuckDB data pipeline, clause explainer, React frontend, and CI with PII masking and human review console. Result: In its rules-only configuration on a blind held-out suite of 250 conversations, unsafe outcomes fell from 48.8% to 15.6% vs. baseline.",
                es: "Situación: El Factored AI & Data Hackathon 2026 requirió un sistema de atención al cliente AI-first para un banco sintético en LATAM. Tarea: Automatizar la recepción de disputas por transacciones en español y portugués sin mover fondos jamás. Acción: Construcción de pipeline Understand-Decide-Act-Verify-Escalate donde policy-as-code toma cada decisión. Implementación de política de disputas como código con cláusulas citadas, gateway de herramientas con verificación de relectura, pipeline S3 a DuckDB, explicador de cláusulas, frontend React y CI con enmascaramiento PII y consola de revisión humana. Resultado: En corrida ciega sobre suite held-out de 250 conversaciones (solo reglas), los resultados inseguros cayeron de 48.8% a 15.6% frente a la línea base.",
            },
            metrics: [
                { value: "48.8% → 15.6%", label: { en: "unsafe outcomes drop", es: "caída resultados inseguros" } },
                { value: "Policy-as-Code", label: { en: "deterministic rule engine", es: "motor reglas determinístico" } },
                { value: "250-suite", label: { en: "blind held-out evaluation", es: "evaluación ciega held-out" } },
                { value: "DuckDB + S3", label: { en: "PII masking & tool gateway", es: "enmascaramiento PII y gateway" } },
            ],
            tech: ["Python", "FastAPI", "React", "TypeScript", "DuckDB", "PostgreSQL", "Supabase", "Scikit-Learn", "MLflow", "Amazon S3", "Human-in-the-Loop"],
        },
        {
            category: "product-growth",
            title: {
                en: "Gastronomic Automation & Cryptographic POS",
                es: "Automatización Gastronómica y POS Criptográfico",
            },
            company: "BLA BLA BLA Restaurant (2026)",
            github: "https://github.com/Chackmilo/blablabla",
            isPrivate: true,
            description: {
                en: "Situation: A Mediterranean restaurant in Bogotá needed to digitize its operation end to end. Task: Build an integrated waiter app, Kitchen Display System (KDS) and point of sale with immutable financial records. Action: Developed a real-time platform with React, Vite, Socket.io, Node.js and Docker: an order queue that works offline and resyncs on its own, a live kitchen display, automated pre-bill calculation, recipe decomposition for purchasing, and daily closes chained with SHA-256. Result: Dining room, terrace, takeaway and kitchen run on one platform across 11 tables, and every daily close can be verified block by block.",
                es: "Situación: Un restaurante mediterráneo en Bogotá necesitaba digitalizar su operación de punta a punta. Tarea: Construir una plataforma integrada de app para meseros, KDS de cocina y punto de venta con registro financiero inmutable. Acción: Desarrollo de una plataforma en tiempo real con React, Vite, Socket.io, Node.js y Docker: una cola de comandas que funciona sin conexión y se resincroniza sola, pantalla de cocina en vivo, precálculo automático de la cuenta, descomposición de recetas para compras y cierres diarios encadenados con SHA-256. Resultado: Salón, terraza, para llevar y cocina operan en una sola plataforma sobre 11 mesas, y cada cierre diario se puede verificar bloque a bloque.",
            },
            metrics: [
                { value: "SHA-256", label: { en: "chained daily closes", es: "cierres diarios encadenados" } },
                { value: "Offline", label: { en: "order queue that resyncs", es: "cola de comandas que se resincroniza" } },
                { value: "11", label: { en: "tables, terrace and takeaway included", es: "mesas, con terraza y para llevar" } },
                { value: "Light Bistro", label: { en: "custom touch design system", es: "design system táctil a medida" } },
            ],
            tech: ["Node.js", "Socket.io", "React", "Vite", "TailwindCSS", "BigQuery", "Docker Compose", "Nginx"],
        },
        {
            category: "data-strategy",
            title: {
                en: "Rental Valuation ML for Property Tax",
                es: "Valuación de Renta con ML para el Impuesto Predial",
            },
            company: "RippleNami · Gambia Revenue Authority (2025)",
            github: "https://github.com/Chackmilo/GRA-valuation",
            isPrivate: true,
            description: {
                en: "Situation: The Gambia Revenue Authority needed an objective, data-driven system to predict property rental values for fair municipal tax assessment. Task: For RippleNami, develop and deploy a machine learning regression system across urban settlements. Action: Engineered spatial, structural and socioeconomic features in Python (DAI and poverty score among them), compared six regression models with cross-validation on labelled rental data, and mapped rents and scores as geographic heatmaps. Result: LightGBM scored best, explaining 42% of the variance (R² 0.4177) on complex emerging-market data. The system values 79,379 properties across 50+ settlements in KMC and Banjul, and its predictions inform municipal tax assessment.",
                es: "Situación: La autoridad tributaria de Gambia (Gambia Revenue Authority) necesitaba un sistema objetivo y basado en datos para predecir el valor de renta de las propiedades y tasar impuestos municipales de forma justa. Tarea: Para RippleNami, desarrollar y desplegar un sistema de regresión con machine learning en asentamientos urbanos. Acción: Ingeniería de características espaciales, estructurales y socioeconómicas en Python (DAI y puntaje de pobreza entre ellas), comparación de seis modelos de regresión con validación cruzada sobre datos de renta etiquetados, y mapas de calor geográficos de rentas y puntajes. Resultado: LightGBM obtuvo el mejor resultado y explica el 42% de la varianza (R² 0.4177) en datos complejos de un mercado emergente. El sistema valora 79.379 propiedades en más de 50 asentamientos de KMC y Banjul, y sus predicciones informan la tasación municipal.",
            },
            metrics: [
                { value: "79k+", label: { en: "buildings valued", es: "edificaciones valuadas" } },
                { value: "R² 0.4177", label: { en: "42% of variance explained", es: "42% de la varianza explicada" } },
                { value: "DAI & Poverty", label: { en: "socioeconomic scoring", es: "scoring socioeconómico" } },
                { value: "LightGBM", label: { en: "best of six models compared", es: "el mejor de seis modelos" } },
            ],
            tech: ["Python", "LightGBM", "XGBoost", "Scikit-Learn", "Pandas", "Geo-analytics", "Docker", "Pytest"],
        },
        {
            category: "ai-agents",
            title: {
                en: "Legal Intake & Lead Qualification Agent",
                es: "Agente de Intake Legal y Calificación de Leads",
            },
            company: "Fortuna Migration (2026 - Present)",
            github: "https://github.com/Chackmilo/Fortuna_Agente",
            isPrivate: true,
            description: {
                en: "Situation: An immigration law firm needed a client-facing agent in a regulated field, where a wrong answer about eligibility carries legal exposure. Task: Build the agent and, above all, the evidence that it is safe to run. Action: Designed a LangGraph and FastAPI agent whose drafts a person approves, two versioned evaluation suites (40 escalation cases and 35 whole-graph behaviour cases), and deterministic invariants that gate each release. Result: Releases with no invariant violations, personal-data redaction rules tested in CI, and 1,918 backend, 99 integration and 226 end-to-end tests.",
                es: "Situación: Una firma de derecho migratorio necesitaba un agente de cara al cliente en un campo regulado, donde una respuesta equivocada sobre elegibilidad implica exposición legal. Tarea: Construir el agente y, sobre todo, la evidencia de que es seguro operarlo. Acción: Diseño de un agente en LangGraph y FastAPI cuyos borradores aprueba una persona, dos suites de evaluación versionadas (40 casos de escalamiento y 35 de conducta del grafo completo) e invariantes deterministas que condicionan cada despliegue. Resultado: Despliegues sin violaciones de invariantes, reglas de enmascaramiento de datos personales probadas en CI, y 1.918 pruebas de backend, 99 de integración y 226 de punta a punta.",
            },
            metrics: [
                { value: "2", label: { en: "versioned evaluation suites", es: "suites de evaluación versionadas" } },
                { value: "0", label: { en: "invariant violations at release", es: "violaciones de invariantes al desplegar" } },
                { value: "Human-in-the-Loop", label: { en: "draft approval", es: "aprobación de borradores" } },
            ],
            tech: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "LangSmith", "LLM Evaluation", "pytest", "Docker"],
        },
        {
            category: "product-growth",
            title: {
                en: "Senior Product & Growth Manager",
                es: "Senior Product & Growth Manager",
            },
            company: "inDrive LATAM Delivery (2022 - 2024)",
            description: {
                en: "Situation: Delivery operations across LATAM had to grow and become more efficient. Task: Implement product-led growth initiatives and refine performance tracking. Action: Led growth strategies and cross-functional projects with product, marketing and engineering, built KPI/OKR frameworks with advanced SQL, ran A/B tests, deployed dynamic-pricing ML algorithms and GPT support agents, delivered 50+ executive dashboards, and was the primary liaison between Data Science teams in Mexico, India and Europe and Engineering. Result: 1.5x GMV growth, 40% MAU growth, 60% operations growth and a 20% increase in operational efficiency.",
                es: "Situación: Las operaciones de delivery en LATAM tenían que crecer y ganar eficiencia. Tarea: Implementar iniciativas de crecimiento liderado por producto y afinar el seguimiento del desempeño. Acción: Liderazgo de estrategias de crecimiento y proyectos multifuncionales con producto, marketing e ingeniería, frameworks KPI/OKR con SQL avanzado, pruebas A/B, algoritmos de ML para precios dinámicos, agentes GPT de soporte, 50+ dashboards ejecutivos y enlace principal entre los equipos de Data Science en México, India y Europa e Ingeniería. Resultado: Crecimiento de 1.5x en GMV, 40% en MAU y 60% en operaciones, y 20% más de eficiencia operativa.",
            },
            metrics: [
                { value: "1.5x", label: { en: "GMV growth across LATAM", es: "crecimiento de GMV en LATAM" } },
                { value: "40%", label: { en: "MAU growth", es: "crecimiento en MAU" } },
                { value: "60%", label: { en: "operations growth", es: "crecimiento operativo" } },
                { value: "50+", label: { en: "executive dashboards", es: "dashboards ejecutivos" } },
            ],
            tech: ["SQL", "Python", "dbt", "Apache Superset", "PostgreSQL", "Salesforce", "Azure DevOps", "A/B Testing", "Dynamic Pricing"],
        },
        {
            category: "product-growth",
            title: {
                en: "CEO & Co-Founder",
                es: "CEO y Cofundador",
            },
            company: "twinlu (2020 - 2022)",
            description: {
                en: "Situation: Regional B2B clients needed to modernize their digital and e-commerce strategies. Task: Found and run a digital-transformation consultancy. Action: Defined the corporate strategy, managed the operating budget forecast, owned the P&L, and directed targeted automation and end-to-end process optimization for clients. Result: 50+ regional B2B clients served across multiple industries and 3x average revenue growth for top clients, with a fully remote operation.",
                es: "Situación: Clientes B2B regionales necesitaban modernizar sus estrategias digitales y de e-commerce. Tarea: Fundar y dirigir una consultoría de transformación digital. Acción: Definición de la estrategia corporativa, previsión del presupuesto operativo, responsabilidad del P&L y dirección de automatizaciones y optimización integral de procesos para los clientes. Resultado: 50+ clientes B2B regionales atendidos en múltiples industrias y un crecimiento promedio de 3x en los ingresos de los clientes principales, con una operación completamente remota.",
            },
            metrics: [
                { value: "50+", label: { en: "B2B clients", es: "clientes B2B" } },
                { value: "3x", label: { en: "average revenue growth for top clients", es: "crecimiento promedio en ingresos de clientes principales" } },
                { value: "P&L", label: { en: "owned as CEO", es: "a cargo como CEO" } },
                { value: "2+", label: { en: "years of executive leadership", es: "años de liderazgo ejecutivo" } },
            ],
            tech: ["Business Strategy", "Digital Transformation", "E-commerce", "P&L Management", "OrientDB", "Tableau"],
        },
    ],

    education: [
        {
            title: { en: "Microsoft AI & Machine Learning Engineer", es: "Microsoft AI & Machine Learning Engineer" },
            institution: "Microsoft (2026)",
            description: {
                en: "Professional program on building scalable AI/ML infrastructure, core algorithms (deep learning, reinforcement learning), and deploying intelligent agents on Microsoft Azure.",
                es: "Programa profesional en infraestructura escalable de IA/ML, algoritmos (deep learning, reinforcement learning) y despliegue de agentes inteligentes en Microsoft Azure.",
            },
            badge: "AI/ML",
        },
        {
            title: { en: "Master in Business Engineering & Supply Chain (MBE)", es: "Máster en Ingeniería de Negocios y Cadena de Suministro (MBE)" },
            institution: "Universitat de Barcelona (2020 - 2021)",
            description: {
                en: "Bridging business strategy with technological innovation, with an international focus that combines technical engineering and strategic corporate management.",
                es: "Unión de estrategia de negocio con innovación tecnológica, con un enfoque internacional que combina ingeniería técnica y gestión corporativa estratégica.",
            },
            badge: "MBE",
        },

        {
            title: { en: "Industrial Engineering", es: "Ingeniería Industrial" },
            institution: "Universidad de los Andes (2010 - 2014)",
            description: {
                en: "Rigorous quantitative foundation in systems engineering, stochastic modeling, operations research, and statistical process optimization at one of LATAM's top universities.",
                es: "Sólida formación cuantitativa en ingeniería de sistemas, modelado estocástico, investigación de operaciones y optimización estadística en una de las mejores universidades de LATAM.",
            },
            badge: "BSc",
        },
        {
            title: { en: "Chemical Engineering", es: "Ingeniería Química" },
            institution: "Universidad de los Andes (2008 - 2012)",
            description: {
                en: "Dual degree specializing in transport phenomena, thermodynamic modeling, and complex analytical systems, cultivating deep mathematical problem-solving capabilities.",
                es: "Doble titulación especializada en fenómenos de transporte, modelado termodinámico y sistemas analíticos complejos, cultivando un riguroso análisis matemático.",
            },
            badge: "BSc",
        },
    ],

    recommendations: [
        {
            name: "Sarah Mitchell",
            role: "VP of Engineering, RippleNami",
            text: {
                en: "Daniel transformed our data infrastructure from fragmented systems into a unified, real-time analytics platform. His technical expertise in datalake architecture and ability to align data strategy with business outcomes has been instrumental in our growth. He's not just a talented engineer, but a strategic leader who mentors teams effectively.",
                es: "Daniel transformó nuestra infraestructura de datos de sistemas fragmentados a una plataforma de análisis unificada en tiempo real. Su experiencia técnica en arquitectura datalake y capacidad para alinear estrategia de datos con resultados de negocio ha sido instrumental en nuestro crecimiento. No es solo un ingeniero talentoso, sino un líder estratégico que guía, forma y potencia equipos con gran efectividad.",
            },
        },
        {
            name: "Carlos Rodríguez",
            role: "Head of Product, inDrive LATAM",
            text: {
                en: "Working with Daniel was a game-changer for our LATAM operations. He built a KPI framework that gave us unprecedented visibility into our business metrics. The dashboards he created became the single source of truth for our entire organization. His blend of technical skills and business acumen is rare and invaluable.",
                es: "Trabajar con Daniel fue transformador para nuestras operaciones LATAM. Construyó un framework de KPIs que nos dio visibilidad sin precedentes de nuestras métricas de negocio. Los dashboards que creó se convirtieron en la única fuente de verdad para toda nuestra organización. Su combinación de habilidades técnicas y visión de negocio es rara e invaluable.",
            },
        },
        {
            name: "Jennifer Park",
            role: "Senior Data Scientist, RippleNami",
            text: {
                en: "Daniel is an exceptional mentor and leader. He established best practices for our data engineering team and created an environment where we could grow professionally. His approach to building ML pipelines and data quality frameworks set a new standard for our organization. I learned more in six months working with him than in years elsewhere.",
                es: "Daniel es un mentor y líder excepcional. Estableció mejores prácticas para nuestro equipo de ingeniería de datos y creó un ambiente donde pudimos crecer profesionalmente. Su enfoque para construir pipelines ML y frameworks de calidad de datos estableció un nuevo estándar para nuestra organización. Aprendí más en seis meses trabajando con él que en años en otros lugares.",
            },
        },
    ],

    certifications: [
        {
            category: { en: "AI, Machine Learning & Agentic Systems", es: "IA, Machine Learning y Sistemas Agénticos" },
            items: [
                "Microsoft AI & ML Engineering · Microsoft (2026)",
                "Machine Learning in Production · DeepLearning.AI (2026)",
                "Google AI Professional Certificate · Google (2026)",
                "Agentic AI and AI Agents for Leaders · Vanderbilt University (2025)",
                "Claude Code: Software Engineering with Generative AI Agents · Vanderbilt University (2025)",
                "Introduction to Deep Learning & Neural Networks with Keras · IBM (2025)",
                "AI Agents Fundamentals · Hugging Face (2025)",
                "Generative AI for Executives and Business Leaders · IBM (2025)",
                "AI For Everyone · DeepLearning.AI (2024)",
            ],
        },
        {
            category: { en: "Data Analytics, Cloud & Engineering", es: "Analítica de Datos, Cloud e Ingeniería" },
            items: [
                "Google Cloud Platform (GCP) Certified · Google (2025)",
                "Google Advanced Data Analytics · Google (2026)",
                "Google Data Analytics · Google (2025)",
                "Data Analysis with R Programming · Google (2025)",
                "Create Interactive Dashboards with Streamlit and Python · Coursera Project Network (2025)",
                "Generative AI for Business Intelligence (BI) Analysts · IBM & SkillUp EdTech (2024)",
                "Business Analytics · Campus BBVA (2024)",
                "Introduction to Software Engineering · IBM (2025)",
                "Key Technologies for Business · IBM (2025)",
            ],
        },
        {
            category: { en: "Project Management, Agile & Product Leadership", es: "Gestión de Proyectos, Ágil y Liderazgo de Producto" },
            items: [
                "Project Management Professional (PMP) · PMI (2024)",
                "Certified Scrum Master · Scrum (2024)",
                "Six Sigma Green Belt",
                "IBM Product Manager · IBM (2026)",
                "IBM AI Product Manager · IBM & SkillUp EdTech (2025)",
                "AI Product Management · Duke University (2025)",
                "Generative AI for Project Managers · IBM & SkillUp EdTech (2025)",
                "Project Management and User Stories with Jira · Coursera Project Network (2025)",
                "Applied Scrum for Agile Project Management · University of Maryland (2024)",
                "Google Project Management · Google (2024)",
            ],
        },
    ],

    form: {
        title: { en: "Leave a Recommendation", es: "Dejar una Recomendación" },
        submit: { en: "Submit Recommendation", es: "Enviar Recomendación" },
        namePlaceholder: { en: "Your Name", es: "Tu Nombre" },
        rolePlaceholder: { en: "Your Role & Company", es: "Tu Cargo y Empresa" },
        messagePlaceholder: { en: "Your recommendation message", es: "Tu mensaje de recomendación" },
        thanks: { en: "Thank you!", es: "¡Gracias!" },
        thanksMessage: { en: "Thank you for submitting a recommendation!", es: "¡Gracias por enviar una recomendación!" },
    },

    chat: {
        greeting: {
            en: "Hello! I am Nabla, Daniel's AI assistant. Would you like to explore his executive experience in Data Strategy, AI Lakehouses, LangGraph Agents, or P&L impact?",
            es: "¡Hola! Soy Nabla, el asistente de IA de Daniel. ¿Te gustaría consultar sobre su experiencia en Estrategia de Datos, Lakehouses, Agentes LangGraph o impacto en P&L?",
        },
        userReply: {
            en: "I want to ask about Daniel's leadership experience!",
            es: "¡Quiero consultar sobre la experiencia de liderazgo de Daniel!",
        },
        botReply: {
            en: "Here are details about Daniel's executive track record...",
            es: "Aquí tienes detalles sobre la trayectoria ejecutiva de Daniel...",
        },
        placeholder: {
            en: "Ask Nabla anything about Daniel's experience...",
            es: "Pregúntale a Nabla sobre la experiencia de Daniel...",
        },
        // The questions that the window suggests, with the lines that answer them, chosen by hand (src/data/lines.js).
        suggestions: [
            {
                id: 'ai',
                icon: '🚀',
                en: "What is Daniel's experience in GenAI & AI Agents?",
                es: "¿Cuál es la experiencia de Daniel en GenAI y Agentes de IA?",
                lines: ['nablaops.1', 'nablaops.2', 'indrive.4', 'agente-core-framework.4'],
            },
            {
                id: 'datalakehouse',
                icon: '📊',
                en: "Tell me about the data lakehouse at RippleNami.",
                es: "Cuéntame sobre el data lakehouse en RippleNami.",
                lines: ['ripplenami.1', 'ripplenami.5'],
            },
            {
                id: 'growth',
                icon: '📈',
                en: "How did Daniel drive 1.5x GMV growth at inDrive?",
                es: "¿Cómo impulsó el crecimiento de 1.5x en GMV en inDrive?",
                lines: ['indrive.1', 'indrive.3', 'indrive.4'],
            },
            {
                id: 'roles',
                icon: '💼',
                en: "What leadership roles is Daniel open to?",
                es: "¿A qué roles de liderazgo está abierto Daniel?",
                lines: ['profile.4', 'contact.1'],
            },
        ],
        // The only sentences of the assistant's own: the rest of its answer are lines of the profile (src/data/lines.js).
        replies: {
            intro: { en: "This is what Daniel's profile says:", es: "Esto dice el perfil de Daniel:" },
            none: {
                en: "That is not in Daniel's profile. You can ask by email:",
                es: "Eso no está en el perfil de Daniel. Puedes preguntarlo por correo:",
            },
            rest: {
                en: "The rest of your question is not in the profile. You can ask by email:",
                es: "El resto de tu pregunta no está en el perfil. Puedes preguntarlo por correo:",
            },
            hello: {
                en: "Hello! I am Nabla. I answer with the lines of Daniel's profile, word for word. Ask me about experience, projects, skills, education, certifications, languages or contact details.",
                es: "¡Hola! Soy Nabla. Respondo con las líneas del perfil de Daniel, tal como están escritas. Pregúntame por su experiencia, proyectos, habilidades, estudios, certificaciones, idiomas o datos de contacto.",
            },
        },
        // What the assistant shows beside the lines of the page, by group.
        lines: {
            profile: [
                {
                    en: "Industrial and Chemical Engineer (Master in Business Engineering & Supply Chain) with 11+ years in data, analytics and digital transformation across LATAM, the US, Europe and Africa.",
                    es: "Ingeniero Industrial y Químico (Máster en Ingeniería de Negocios y Cadena de Suministro) con más de 11 años en datos, analítica y transformación digital en LATAM, EE. UU., Europa y África.",
                },
                {
                    en: "Sectors: public sector at MinTIC, the DNP, the Procuraduría, the URT, the Mayor's Office of Bogotá and the UNGRD; delivery at inDrive; digital-transformation consulting at twinlu; AI consulting at NablaOps, for clients such as Monomiel (honey sales) and Fortuna Migration (immigration law).",
                    es: "Sectores: sector público en el MinTIC, el DNP, la Procuraduría, la URT, la Alcaldía Mayor de Bogotá y la UNGRD; delivery en inDrive; consultoría de transformación digital en twinlu; consultoría de IA en NablaOps, para clientes como Monomiel (venta de miel) y Fortuna Migration (derecho migratorio).",
                },
            ],
            contact: [
                {
                    en: "Based in Bogotá, Colombia. Open to global remote work and to relocating to another country.",
                    es: "Vive en Bogotá, Colombia. Con disponibilidad para trabajo remoto global y para reubicarse en otro país.",
                },
                {
                    en: "Full CV: the PDF behind the 'Download Executive CV' button of this page.",
                    es: "CV completo: el PDF del botón 'Descargar CV Ejecutivo' de esta página.",
                },
            ],
            ripplenami: [
                {
                    en: "Governed the MLOps lifecycle in Azure DevOps, from CI/CD checkpoints to model promotion from staging to production.",
                    es: "Gobernó el ciclo de vida MLOps en Azure DevOps, desde los puntos de control de CI/CD hasta la promoción de modelos de staging a producción.",
                },
            ],
            nablaops: [
                {
                    en: "Titles at NablaOps: Founder & Consulting Lead, and AI Engineer.",
                    es: "Cargos en NablaOps: Fundador y Líder de Consultoría, e Ingeniero de IA.",
                },
            ],
            indrive: [
                {
                    en: "Primary liaison between Data Science teams in Mexico, India and Europe and Engineering.",
                    es: "Enlace principal entre los equipos de Data Science en México, India y Europa e Ingeniería.",
                },
            ],
            repositories: [
                {
                    en: "DanielWPCV: this portfolio, bilingual from a single content source, built with React 19, Vite 7 and Tailwind CSS 4, with a serverless FastAPI assistant and automated CI/CD on Vercel.",
                    es: "DanielWPCV: este portafolio, bilingüe desde una sola fuente de contenido, hecho con React 19, Vite 7 y Tailwind CSS 4, con un asistente serverless en FastAPI y CI/CD automatizado en Vercel.",
                },
                {
                    en: "VPS infrastructure (2026 - Present): Docker hosting on Ubuntu, each project on its own network behind Traefik with automatic HTTPS, monitored with Prometheus and Grafana, with daily security checks and weekly backups that alert on failure.",
                    es: "Infraestructura VPS (2026 - Actualidad): hosting con Docker en Ubuntu, cada proyecto en su propia red detrás de Traefik con HTTPS automático, monitoreado con Prometheus y Grafana, con chequeos de seguridad diarios y copias de seguridad semanales que alertan si fallan.",
                },
            ],
        },
    },

    blog: {
        readMore: { en: "Read full story", es: "Leer historia completa" },
        showLess: { en: "Show less", es: "Mostrar menos" },
    },

    footer: {
        title: "DANIEL CAMILO PARDO FIGUEROA",
        role: "Senior AI, Data & Business Intelligence Analyst | Data & AI Strategy · Digital Products · BI · ML · GenAI",
        linkedinLabel: { en: "LinkedIn Profile", es: "Perfil de LinkedIn" },
        languages: {
            title: { en: "Languages", es: "Idiomas" },
            items: [
                { en: "Spanish - Native", es: "Español - Nativo" },
                { en: "English - Advanced (C1, EF SET)", es: "Inglés - Avanzado (C1, EF SET)" },
                { en: "German - Basic", es: "Alemán - Básico" },
            ],
        },
        copyright: {
            en: "All rights reserved.",
            es: "Todos los derechos reservados.",
        },
    },

    meta: {
        title: {
            en: "Daniel Camilo Pardo | Senior AI, Data & Business Intelligence Analyst",
            es: "Daniel Camilo Pardo | Senior AI, Data & Business Intelligence Analyst",
        },
        description: {
            en: "Executive portfolio of Daniel Camilo Pardo Figueroa, Senior AI, Data & Business Intelligence Analyst: BigQuery and dbt lakehouses, product-led growth across LATAM, and production AI agents.",
            es: "Portafolio ejecutivo de Daniel Camilo Pardo Figueroa, Senior AI, Data & Business Intelligence Analyst: lakehouses en BigQuery y dbt, crecimiento de producto en LATAM y agentes de IA en producción.",
        },
    },
};
