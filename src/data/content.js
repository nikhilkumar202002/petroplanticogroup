/* Site content. Copy is condensed from the company documents
   ("Chemstruct - revised.docx" and "Automation of Distillery Processes.docx").
   Items marked `pending: true` need client confirmation (see README). */

export const NAV = [
  { id: "home", label: "Home", to: "/" },
  { id: "about", label: "About Us", to: "/about" },
  { id: "services", label: "Services", to: "/services", mega: true },
  { id: "industries", label: "Industries", to: "/industries" },
  { id: "projects", label: "Projects", to: "/projects" },
  { id: "contact", label: "Contact", to: "/contact" },
];

/* ---------------------------------------------------------------- images */
const plant = { src: `${import.meta.env.BASE_URL}images/process-plant-800.webp`, srcSet: `${import.meta.env.BASE_URL}images/process-plant-800.webp 800w, ${import.meta.env.BASE_URL}images/process-plant-1448.webp 1448w`, width: 1448, height: 1060 };
const refinery = { src: `${import.meta.env.BASE_URL}images/hero-refinery-1200.webp`, srcSet: `${import.meta.env.BASE_URL}images/hero-refinery-1200.webp 1200w, ${import.meta.env.BASE_URL}images/hero-refinery-1920.webp 1920w`, width: 1920, height: 892 };
const model = { src: `${import.meta.env.BASE_URL}images/3d-plant-model-800.webp`, srcSet: `${import.meta.env.BASE_URL}images/3d-plant-model-800.webp 800w, ${import.meta.env.BASE_URL}images/3d-plant-model-1600.webp 1600w`, width: 1600, height: 1100 };
const engineers = { src: `${import.meta.env.BASE_URL}images/engineers-on-site-800.webp`, srcSet: `${import.meta.env.BASE_URL}images/engineers-on-site-800.webp 800w, ${import.meta.env.BASE_URL}images/engineers-on-site-1600.webp 1600w`, width: 1600, height: 1067 };

export const IMAGES = { plant, refinery, model, engineers };

/* Service images (square 1254×1254 originals in public/services/) */
const svc = (name) => ({ src: `${import.meta.env.BASE_URL}images/service-${name}-800.webp`, srcSet: `${import.meta.env.BASE_URL}images/service-${name}-800.webp 800w, ${import.meta.env.BASE_URL}images/service-${name}-1254.webp 1254w`, width: 1254, height: 1254 });
const svcProcess = svc("process-design");
const svcPiping = svc("piping-design");
const svc3d = svc("3d-plant-design");

/* ---------------------------------------------------------------- services */
/* Order matters: Distillery Automation is listed first everywhere. */
export const SERVICES = [
  {
    slug: "distillery-automation",
    icon: "automation",
    title: "Distillery Process Automation",
    short: "PLC, SCADA and MES control.",
    pending: true,
    text: "PLC, SCADA and MES control across distillery operations — fully or semi-automated.",
    items: ["Fermentation control", "Distillation monitoring", "Data logging & traceability", "Bottling automation"],
    image: { ...plant, alt: "Stainless steel process vessel and columns", position: "88% 40%", sizes: "(min-width: 1024px) 60vw, 150vw" },
    headerImage: { ...plant, alt: "", position: "85% 40%" },
    intro: "Advanced control systems that monitor, regulate and optimize every phase of distillery operations.",
    overview: [
      "Distillery automation uses advanced control systems — PLCs, SCADA and MES — to monitor, regulate and optimize each phase of the process: raw material handling, fermentation, distillation, bottling and reporting.",
      "We provide both fully automated and semi-automated solutions. The result is greater efficiency, consistent product quality, lower operating costs and improved safety, for small and large producers alike.",
    ],
    capabilities: [
      "PLC, SCADA and MES integration",
      "Grain handling and mashing control",
      "Fermentation temperature and timing control",
      "Distillation cut-point and ABV monitoring",
      "Vessel and tank management",
      "Cleaning and sanitation cycles",
      "Bottling and packaging automation",
      "Inventory and recipe management",
    ],
    benefits: [
      { icon: "layers", title: "Process control & consistency", text: "Precise temperature, timing and recipe control maximizes yield and quality and minimizes waste." },
      { icon: "chart", title: "Real-time monitoring", text: "Operators oversee every phase remotely from touch screens or mobile devices." },
      { icon: "doc", title: "Data logging & traceability", text: "Production data, inventory and batch details recorded for compliance and quality reporting." },
      { icon: "clock", title: "Efficiency & productivity", text: "Automated scheduling, cleaning and maintenance reduce downtime and labour." },
      { icon: "shield", title: "Safety", text: "Integrated sensors detect hazards such as ethanol leaks or pressure build-up." },
      { icon: "cube", title: "Scalability", text: "Modular solutions for craft or large distilleries, often retrofitted to existing equipment." },
    ],
    industries: ["Distilleries", "Ethanol plants", "Craft producers"],
  },
  {
    slug: "process-design",
    icon: "process",
    title: "Process Design & Engineering",
    short: "Simulation, flowsheets and equipment modelling.",
    text: "From concept to construction documents — simulation-led designs that improve efficiency and optimize capital cost.",
    items: ["Process simulation", "Conceptual flowsheets", "Equipment modelling", "Process optimization"],
    image: { ...svcProcess, alt: "Engineering workstation showing process flow diagrams and a 3D plant model, with a process plant behind", position: "50% 62%", sizes: "(min-width: 1024px) 34vw, 92vw" },
    headerImage: { ...svcProcess, alt: "", position: "50% 30%" },
    intro: "A full spectrum of process engineering — from concept to definitive design and documentation for construction.",
    overview: [
      "Process design establishes the precise sequence of chemical processes that keeps a plant running smoothly. Our process engineering helps clients improve operational efficiency and optimize capital expenditure, for new plants and for revamps of existing ones.",
      "Work typically begins by characterizing the process feed. Our designers then develop a conceptual flowsheet and assign capital and operating costs, taking the project from concept through definitive design to construction documents.",
      "We keep business managers and flowsheet developers in continuous communication, so decisions on applied process design rest on the most accurate information available — supported by reliability and maintainability analysis.",
    ],
    capabilities: [
      "Process simulation with advanced chemical process simulators",
      "Thermodynamic and physical property modelling",
      "Reaction kinetics and equipment modelling",
      "Conceptual flowsheet development",
      "Capital and operating cost assignment",
      "Process design consulting and troubleshooting",
      "Reliability and maintainability analysis",
      "Unit operations including separation, crystallization and evaporation",
    ],
    benefits: [
      { icon: "chart", title: "Operational efficiency", text: "Optimized designs that improve plant performance." },
      { icon: "coin", title: "Optimized capital cost", text: "Designs that make every unit of capital expenditure count." },
      { icon: "clock", title: "Time-saving workflows", text: "Delivered within project development schedules." },
      { icon: "layers", title: "Operable flowsheets", text: "Functional flowsheets for chemical and petrochemical plants." },
    ],
    note: "Our design team includes specialists in piping, processes, equipment, civil and structures, and instrumentation and control.",
    industries: ["Chemical", "Petrochemical", "Oil & Gas", "Refineries"],
  },
  {
    slug: "piping-design",
    icon: "piping",
    title: "Piping Design & Engineering",
    short: "3D piping, isometrics and stress analysis.",
    text: "Process and utility piping for petrochemical, offshore, refinery and industrial projects, to international codes.",
    items: ["3D piping modelling", "Isometric drawings", "Piping stress analysis", "Underground piping"],
    image: { ...svcPiping, alt: "Process columns and interconnecting piping across a refinery at sunset", position: "50% 70%", sizes: "(min-width: 1024px) 34vw, 92vw" },
    headerImage: { ...svcPiping, alt: "", position: "50% 55%" },
    intro: "Piping engineering, 3D piping models and isometric drawings that meet international standards and codes.",
    overview: [
      "Piping is the indispensable bridge between equipment in utility systems — instrument air, water, steam and plant air — and process systems handling powders, granules, solids and liquids. Proper piping design is essential to operating processing facilities inside and outside the plant.",
      "We provide piping design and engineering to owners and engineering contractors for petrochemical, offshore, refinery, water and industrial projects, conforming to international piping design standards and codes.",
      "Whether the requirement is process piping design or pipe spool design, we pay balanced attention to design quality, safety and ease of use while upholding the project timetable.",
    ],
    capabilities: [
      "Creation of 3D piping computer models",
      "Plant layout",
      "Production of isometric drawings",
      "Drafting of piping specifications, standards and codes",
      "Piping plan drawings and designs",
      "Piping stress analysis",
      "Underground piping system design",
    ],
    benefits: [
      { icon: "compass", title: "Code compliance", text: "Designed to international piping standards and codes." },
      { icon: "shield", title: "Safety & operability", text: "Balanced attention to quality, safety and ease of use." },
      { icon: "clock", title: "On schedule", text: "Projects completed within the stipulated time-frame." },
      { icon: "coin", title: "Lower design cost", text: "Practical engineering that saves on project design cost." },
    ],
    industries: ["Chemical", "Petrochemical", "Pharmaceutical", "Nuclear energy", "Offshore", "Refineries", "Water"],
  },
  {
    slug: "3d-plant-design",
    icon: "cube",
    title: "3D Plant Design",
    short: "Clash-free plant models and layouts.",
    text: "Clash-free 3D models that eliminate rework and construction pitfalls — saving time and cost.",
    items: ["Detailed plant modelling", "Equipment placement", "Reactor modelling", "Evaporators & condensers"],
    image: { ...svc3d, alt: "Isometric 3D model of a chemical plant with columns, vessels and pipe routing over engineering blueprints", position: "50% 50%", sizes: "(min-width: 1024px) 34vw, 92vw" },
    headerImage: { ...svc3d, alt: "", position: "50% 45%" },
    intro: "Clash-free 3D designs and layouts for petrochemical plants and other energy-sector facilities.",
    overview: [
      "Our 3D plant design services maximize engineering efficiency with clash-free digital designs for plants in the oil & gas, chemical and petrochemical industries — including plants with general and specific service facilities.",
      "Detailed 3D modelling of plant structures is carried out with high-end design software, assuring accuracy and efficiency. We model reactors, evaporators and condensers to each client's requirements.",
      "Whether a project is complex or simple, resolving layouts digitally eliminates rework and construction pitfalls — saving both time and money.",
    ],
    capabilities: [
      "Detailed 3D plant structure modelling",
      "Plant layout and equipment placement",
      "Equipment spacing studies",
      "Clash-free layouts",
      "Reactor modelling",
      "Evaporator modelling",
      "Condenser modelling",
    ],
    benefits: [
      { icon: "cube", title: "Clash-free designs", text: "Interfaces resolved before anything reaches site." },
      { icon: "shield", title: "Fewer site problems", text: "Rework and construction pitfalls eliminated." },
      { icon: "chart", title: "Engineering efficiency", text: "Accurate models built with high-end software." },
      { icon: "coin", title: "Time and cost savings", text: "Less rework means faster, cheaper delivery." },
    ],
    industries: ["Oil & Gas", "Chemical", "Petrochemical", "Energy"],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);

/* ---------------------------------------------------------------- industries */
export const INDUSTRIES = [
  { id: "chemical", icon: "flask", name: "Chemical", text: "Process designs for operations from separation, crystallization and evaporation to end-to-end chemical production.", services: ["process-design", "3d-plant-design", "piping-design"] },
  { id: "petrochemical", icon: "refinery", name: "Petrochemical", text: "Functional, operable flowsheets and plant designs for petrochemical plants and refineries, built on long-term partnerships.", services: ["process-design", "piping-design", "3d-plant-design"] },
  { id: "oil-gas", icon: "drop", name: "Oil & Gas", text: "Piping and process design for refinery, offshore and downstream facilities, with reliability and maintainability analysis.", services: ["piping-design", "process-design", "3d-plant-design"] },
  { id: "power-energy", icon: "bolt", name: "Power & Energy", text: "Plant and piping design for power and energy facilities, including steam, water, plant-air and instrument-air systems.", services: ["piping-design", "3d-plant-design"] },
  { id: "pharmaceutical", icon: "capsule", name: "Pharmaceutical", pending: true, text: "Process piping and plant design for pharmaceutical facilities, where layout precision and code compliance are critical.", services: ["piping-design", "3d-plant-design"] },
  { id: "distillery-ethanol", icon: "tank", name: "Distillery & Ethanol", pending: true, text: "Automation for craft and large-scale distilleries — modular solutions that can often be retrofitted to existing equipment.", services: ["distillery-automation"] },
];

/* ---------------------------------------------------------------- distillery stages */
export const STAGES = [
  { icon: "silo", label: "Mashing", title: "Raw Material Handling & Mashing", caps: ["Recipe parameter control", "Temperature & timing regulation"] },
  { icon: "ferment", label: "Fermentation", title: "Fermentation Control", caps: ["Vessel temperature control", "Real-time remote oversight"] },
  { icon: "column", label: "Distillation", title: "Distillation", caps: ["Cut-point & ABV monitoring", "Leak & pressure hazard detection"] },
  { icon: "vessel", label: "Vessels & Tanks", title: "Vessel & Tank Management", caps: ["Vessel & tank status overview", "Inventory movement logging"] },
  { icon: "clean", label: "Cleaning", title: "Cleaning & Sanitation", caps: ["Automated cleaning cycles", "Reduced downtime"] },
  { icon: "bottle", label: "Bottling", title: "Bottling & Packaging", caps: ["Line automation", "Batch-linked records"] },
  { icon: "data", label: "Inventory & Recipes", title: "Inventory & Recipe Management", caps: ["Recipe & inventory data", "Compliance & quality reporting"] },
];

/* ---------------------------------------------------------------- approach (proposed — needs approval) */
export const STEPS = [
  { title: "Understand", text: "Requirements and objectives." },
  { title: "Conceptualize", text: "Concepts and flowsheets." },
  { title: "Engineer", text: "Detailed designs and models." },
  { title: "Validate", text: "Accuracy and safety review." },
  { title: "Deliver", text: "Documentation and deliverables." },
];

export const ADVANTAGES = [
  { key: "feature", icon: "layers", title: "Multidisciplinary Engineering", text: "Integrated process, piping and plant design capabilities for coordinated project development." },
  { key: "tech", icon: "cube", title: "Advanced Design Technologies", text: "Process simulation and digital modelling tools supporting accurate engineering decisions." },
  { key: "quality", icon: "compass", title: "Quality-Focused Engineering", text: "Engineering designs developed with consideration for applicable industry standards and project specifications." },
  { key: "cost", icon: "coin", title: "Cost-Effective Design", text: "Optimised engineering approaches focused on reducing avoidable rework and supporting efficient project execution." },
  { key: "client", icon: "shield", title: "Safety and Reliability", text: "Practical design solutions that consider operational safety, accessibility and maintainability." },
  { key: "schedule", icon: "handshake", title: "Client-Centric Approach", text: "Engineering solutions aligned with each project's technical, operational and commercial requirements." },
];

/* ---------------------------------------------------------------- services page copy
   Wording for the /services overview only; detail pages keep using SERVICES. */
export const SERVICES_PAGE = {
  title: "Integrated Engineering Design Services for Industrial Plants",
  intro: "Comprehensive engineering capabilities covering process development, piping systems, digital plant design and industrial automation.",
  introTitle: "Engineering Solutions Across the Plant Development Lifecycle",
  introText: [
    "Petroplantico Group provides multidisciplinary industrial engineering services to support new plant development, facility expansion and existing process optimisation.",
    "Our integrated design approach brings together process engineering, industrial piping systems and detailed plant modelling to address complex technical requirements.",
    "Using advanced engineering methodologies and digital design technologies, we develop solutions focused on efficiency, reliability, design coordination and practical project execution.",
  ],
  services: {
    "distillery-automation": {
      title: "Distillery Automation Solutions",
      text: [
        "Petroplantico Group provides integrated distillery automation and engineering solutions focused on improving operational efficiency, process consistency and industrial plant performance. Our engineering approach combines process design principles with automation requirements to support the effective coordination of distillery equipment and production systems.",
        "By evaluating process requirements, operating conditions and equipment interactions, we develop engineering approaches aligned with the technical objectives of distillery facilities. Our solutions focus on supporting process monitoring, operational visibility, resource efficiency and consistent production conditions.",
        "We address the engineering and automation requirements of new distillery projects as well as opportunities for improving existing facilities. Through an integrated approach to process engineering and industrial automation, we aim to support reliable, maintainable and efficient distillery operations.",
      ],
      cta: "View Distillery Automation Services",
    },
    "process-design": {
      title: "Process Design Engineering Services",
      text: [
        "Petroplantico Group provides comprehensive process design engineering services for chemical, petrochemical, oil & gas and industrial processing facilities, supporting projects from conceptual development to detailed engineering and construction documentation. Using advanced chemical process simulation technologies, we develop efficient process designs for unit operations such as separation, crystallisation, evaporation and integrated chemical production processes.",
        "Our engineering capabilities encompass thermodynamic analysis, physical property evaluation, reaction kinetics and process equipment modelling to support informed technical decisions. We develop conceptual process flowsheets and evaluate process alternatives with consideration for capital expenditure, operating costs and production efficiency.",
        "Our process engineering solutions support both new plant development and the optimisation of existing facilities through systematic process evaluation and troubleshooting. By integrating process engineering with equipment design, piping systems and plant layouts, we develop practical, reliable and maintainable solutions aligned with project-specific requirements.",
      ],
      cta: "View Process Design Services",
    },
    "piping-design": {
      title: "Piping Design and Engineering Services",
      text: [
        "Petroplantico Group delivers integrated piping design and engineering services for chemical, petrochemical, pharmaceutical, oil & gas, refinery and power sector projects. Our engineering capabilities cover complex process piping and utility systems, including water, steam, instrument air and plant air networks, with consideration for operational safety, reliability and efficiency.",
        "Utilising advanced design and modelling technologies, we develop detailed 3D piping models, optimised piping layouts, isometric drawings and piping plan drawings to support coordinated fabrication and installation. Our engineering scope also includes piping stress analysis, underground piping design and the preparation of piping-related specifications and technical documentation.",
        "Each piping system is developed with consideration for applicable international engineering codes, equipment connectivity, operating conditions, accessibility and maintenance requirements. Through coordinated engineering and design optimisation, we help minimise potential construction conflicts, reduce avoidable rework and support cost-effective project execution.",
      ],
      cta: "View Piping Design Services",
    },
    "3d-plant-design": {
      title: "3D Plant Design Services",
      text: [
        "Petroplantico Group provides advanced 3D plant design and modelling services for chemical, petrochemical, oil & gas, power and industrial processing facilities. Using digital engineering and advanced modelling technologies, we develop detailed plant models that integrate process equipment, piping systems, structural interfaces and facility layouts within a coordinated design environment.",
        "Our expertise extends to the detailed 3D modelling of industrial equipment, including reactors, evaporators and condensers, based on project-specific technical and operational requirements. Through systematic equipment positioning, spacing evaluation, plant layout optimisation and clash detection, we identify potential design conflicts during the engineering stage.",
        "Our digital plant models support multidisciplinary engineering coordination while improving project visualisation, construction planning and the accessibility of equipment for operation and maintenance. By identifying engineering inconsistencies before fabrication and installation, our 3D plant design solutions help reduce avoidable rework, optimise project costs and support efficient industrial plant development.",
      ],
      cta: "View 3D Plant Design Services",
    },
  },
  cta: {
    title: "Find the Right Engineering Solution for Your Project",
    text: "Share your technical requirements with Petroplantico to explore an engineering approach tailored to your industrial facility.",
    label: "Request an Engineering Consultation",
  },
};

/* ---------------------------------------------------------------- homepage copy
   Homepage-only wording. Shared data (SERVICES, INDUSTRIES, STEPS) stays as-is
   because the inner pages use it. */
export const HOME = {
  services: {
    "process-design": {
      title: "Process Design Engineering",
      text: "Develop efficient industrial processes through advanced simulation, equipment modelling and process optimisation.",
      items: ["Chemical process simulation", "Conceptual flowsheet development", "Process equipment modelling", "Process optimisation"],
      cta: "Explore Process Engineering",
    },
    "piping-design": {
      title: "Piping Design & Engineering",
      text: "Develop coordinated industrial piping systems with consideration for safety, reliability, constructability and applicable engineering standards.",
      items: ["3D piping modelling", "Piping layout and isometric drawings", "Piping stress analysis", "Underground piping design"],
      cta: "Explore Piping Engineering",
    },
    "3d-plant-design": {
      title: "3D Plant Design & Modelling",
      text: "Visualise complex industrial facilities through detailed digital plant models that support engineering coordination and efficient construction planning.",
      items: ["Detailed 3D plant modelling", "Equipment layout and positioning", "Clash detection", "Plant layout optimisation"],
      cta: "Explore 3D Plant Design",
    },
    "distillery-automation": {
      title: "Distillery Automation",
      text: "Integrated engineering and automation solutions focused on improving process control, operational consistency and distillery performance.",
      items: [],
      cta: "Explore Distillery Automation",
    },
  },
  industries: [
    { id: "chemical", icon: "flask", name: "Chemical Industry", text: "Process simulation, equipment modelling and engineering design for chemical manufacturing facilities." },
    { id: "petrochemical", icon: "refinery", name: "Petrochemical Industry", text: "Integrated process and piping engineering solutions for complex petrochemical operations." },
    { id: "oil-gas", icon: "drop", name: "Oil & Gas", text: "Engineering design services for refineries, processing facilities and industrial piping infrastructure." },
    { id: "power-energy", icon: "bolt", name: "Power & Energy", text: "Process plant engineering and utility piping design for energy-related industrial facilities." },
    { id: "pharmaceutical", icon: "capsule", name: "Pharmaceutical Industry", text: "Coordinated piping and plant design solutions for pharmaceutical manufacturing facilities." },
  ],
  steps: [
    { title: "Requirement Analysis", text: "Understand project objectives, technical specifications and operational requirements." },
    { title: "Conceptual Engineering", text: "Develop preliminary process concepts, flowsheets and engineering alternatives." },
    { title: "Detailed Engineering", text: "Prepare coordinated process designs, piping layouts and detailed 3D plant models." },
    { title: "Design Validation", text: "Review engineering designs for technical consistency, spatial conflicts and project requirements." },
    { title: "Engineering Documentation", text: "Deliver agreed engineering models, drawings and technical documentation to support project execution." },
  ],
};

/* ---------------------------------------------------------------- about page */
export const ABOUT = {
  title: "An Integrated Industrial Engineering Design Company",
  intro: "Combining engineering expertise, advanced design technologies and practical industrial knowledge to develop reliable plant engineering solutions.",
  whoTitle: "Engineering Expertise for Evolving Industrial Needs",
  story: [
    "Petroplantico Group specialises in industrial engineering design and consultancy services for chemical, petrochemical, oil & gas, power and pharmaceutical industries.",
    "Our integrated engineering capabilities cover process development, chemical process simulation, industrial piping design, equipment modelling, 3D plant design and distillery automation.",
    "We understand the technical complexities involved in developing and operating industrial facilities. Our engineering approach considers process efficiency, equipment integration, plant accessibility, safety and project economics.",
    "From conceptual engineering to detailed design and documentation, we support industrial businesses in developing new facilities and optimising existing plants.",
  ],
  pillarsTitle: "Engineering Excellence. Built on Expertise and Integrity.",
  pillars: [
    { icon: "layers", title: "Engineering Expertise", text: "Integrated process simulation, 3D plant modelling and piping engineering solutions designed to improve plant efficiency, optimise equipment layouts and support safe, reliable and maintainable industrial operations." },
    { icon: "shield", title: "Quality Excellence", text: "Precision-driven engineering designs developed in line with applicable international standards and client specifications, ensuring technical accuracy, design consistency and efficient project execution across complex industrial facilities." },
    { icon: "compass", title: "Ethics & Compliance", text: "Responsible engineering practices guided by professional integrity, applicable industry standards and a commitment to delivering accurate, reliable designs that prioritise operational safety and accountability." },
    { icon: "clock", title: "Innovation & Commitment", text: "Combining advanced engineering technologies, innovative design methodologies and client-focused collaboration to develop cost-effective industrial solutions while maintaining a commitment to quality and timely project delivery." },
  ],
  whyTitle: "Engineering Beyond Design. Delivering Real Industrial Value.",
  whyUs: "At Petroplantico, we bring together multidisciplinary engineering expertise, advanced design technologies and practical industry knowledge to solve complex industrial challenges. From new plant development to existing facility optimisation, our integrated process, piping and plant engineering solutions focus on operational efficiency, design reliability and long-term performance.",
  whyPoints: [
    "Multidisciplinary engineering capabilities",
    "Advanced simulation and digital modelling",
    "Safety and operational reliability",
    "International engineering standards",
    "Design optimisation and cost efficiency",
    "Quality-driven, timely project delivery",
  ],
  vision: "To become a trusted industrial engineering design partner, contributing to efficient, reliable and sustainable industrial development through innovation and responsible engineering practices.",
  mission: "To deliver technically sound and cost-effective process, piping and plant engineering solutions through advanced design technologies, multidisciplinary expertise and a commitment to quality.",
  approachTitle: "From Concept to Engineering Excellence.",
  steps: [
    { title: "Analyse", text: "Assess project requirements and technical objectives." },
    { title: "Conceptualise", text: "Develop engineering concepts and process flowsheets." },
    { title: "Design", text: "Create detailed engineering designs and 3D models." },
    { title: "Validate", text: "Review technical accuracy, safety and design integrity." },
    { title: "Deliver", text: "Provide coordinated designs and engineering documentation." },
  ],
  cta: {
    title: "Partner with Petroplantico for Your Next Industrial Project",
    text: "Discover how our integrated industrial engineering capabilities can support your project requirements.",
    label: "Connect With Our Engineering Team",
  },
};

/* ---------------------------------------------------------------- contact */
export const CONTACT_EMAILS = [
  "info@petroplantico.com",
  "eldhose@petroplantico.com",
  "accounts@petroplantico.com",
];
