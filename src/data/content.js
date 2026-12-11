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
    intro: "Integrated automation and process engineering solutions designed to monitor, regulate and optimise distillery operations for improved productivity, process consistency and operational reliability.",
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
    intro: "Advanced process design and engineering solutions integrating chemical process simulation, equipment modelling and process optimisation to support efficient, reliable and economically viable industrial operations.",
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

/* ---------------------------------------------------------------- distillery automation page
   Full copy for /services/distillery-automation (rendered by ServiceLongPage). */
export const DISTILLERY = {
  title: "Distillery Process Automation",
  intro: "Integrated automation and process engineering solutions designed to monitor, regulate and optimise distillery operations for improved productivity, process consistency and operational reliability.",
  heroCta: "Discuss Your Automation Requirements",
  coverageTitle: "Automation coverage",
  areasLabel: "Process Coverage",
  controlsLabel: "Control Technologies",
  overviewTitle: "Integrated Automation Solutions for Modern Distillery Plants",
  overview: [
    "Modern distillery operations require precise process control, efficient resource utilisation and consistent production performance. From raw material preparation and fermentation to distillation and utility management, every stage of the production process demands effective coordination between equipment, instrumentation and control systems.",
    "Petroplantico Group brings an integrated engineering approach to distillery process automation, combining process engineering, plant design and automation considerations to address complex operational requirements.",
    "Our approach focuses on understanding process behaviour, identifying operational challenges and developing engineering solutions aligned with plant capacity, production objectives and technical specifications. Whether developing a new distillery or modernising an existing facility, effective automation can support improved process visibility, reduced operational variations and efficient plant performance.",
  ],
  areasTitle: "End-to-End Distillery Process Automation",
  areasIntro: [
    "Distillery automation involves integrating multiple production stages within a coordinated control environment. Effective process monitoring and control enable plant operators to maintain consistent operating conditions, identify deviations and make informed operational decisions.",
    "Depending on the plant configuration and project requirements, distillery process automation can address the following areas.",
  ],
  areas: [
    { icon: "silo", title: "Raw Material Handling and Preparation", text: "Efficient raw material preparation is essential for maintaining consistent downstream production. Automation can support material transfer, feed measurement, equipment sequencing and preparation processes. Coordinated control of material handling systems helps maintain production continuity, reduce unnecessary manual intervention and improve process consistency." },
    { icon: "ferment", title: "Fermentation Process Automation", text: "Fermentation requires careful monitoring of biological and process conditions to maintain production efficiency. Automated monitoring of temperature, pH, feed flow and other relevant process parameters helps operators identify variations and maintain stable operating conditions. Process engineering and automation can work together to improve fermentation consistency and support efficient production management." },
    { icon: "column", title: "Distillation Process Control", text: "Distillation is a critical stage that influences product quality, recovery efficiency and energy consumption. Integrated process control systems can monitor and regulate temperature, pressure, liquid levels, steam consumption and flow rates. Effective coordination of distillation equipment and control parameters supports stable operation, consistent product characteristics and efficient resource utilisation." },
    { icon: "drop", title: "Evaporation and Utility Automation", text: "Utility systems play an important role in overall distillery performance. Automation of steam distribution, cooling water circulation, pumping systems and evaporation processes can improve operational coordination. Monitoring utility consumption alongside production data helps identify opportunities for energy optimisation and more efficient plant operation." },
    { icon: "tank", title: "Storage and Material Transfer Automation", text: "Automated monitoring of storage tanks, liquid levels, pumps and transfer systems supports effective inventory visibility and material movement. Coordinated equipment operation and appropriate control interlocks can help reduce operational errors and support safer handling across production and storage areas." },
  ],
  controlsTitle: "Advanced Control Systems for Distillery Automation",
  controlsIntro: "An effective distillery automation strategy requires suitable control technologies that align with process complexity, plant infrastructure and operational requirements.",
  controls: [
    { icon: "automation", title: "PLC-Based Automation", text: "Programmable Logic Controllers (PLCs) support automated equipment operation, process sequencing and control functions. PLC-based automation can coordinate pumps, motors, valves and other field devices according to defined operational requirements." },
    { icon: "chart", title: "SCADA and Process Visualisation", text: "Supervisory Control and Data Acquisition (SCADA) systems provide centralised visibility into industrial processes. Through graphical interfaces, alarms, historical trends and operational data, SCADA enables plant operators to monitor production conditions and identify process deviations." },
    { icon: "layers", title: "Distributed Control Systems", text: "Distributed Control Systems (DCS) provide an integrated approach to managing complex industrial processes involving multiple interconnected control loops. These systems are particularly relevant to continuous production environments requiring coordinated monitoring and process regulation." },
    { icon: "compass", title: "Process Instrumentation and Monitoring", text: "Accurate process measurement forms the foundation of reliable automation. Temperature sensors, pressure transmitters, flow meters, level instruments and analytical devices provide essential operational information for effective process monitoring and control." },
  ],
  controlsNote: "The selection of automation technologies should be based on plant requirements, existing infrastructure, system compatibility and long-term operational objectives.",
  benefitsTitle: "Benefits of Distillery Process Automation",
  benefits: [
    { icon: "clock", title: "Improved Production Efficiency", text: "Coordinated process control can reduce operational interruptions, improve equipment utilisation and support consistent production schedules across interconnected plant systems." },
    { icon: "layers", title: "Consistent Product Quality", text: "Monitoring and regulating critical process parameters helps maintain stable production conditions and reduce variations that may affect final product quality." },
    { icon: "bolt", title: "Energy and Resource Optimisation", text: "Continuous monitoring of steam, electricity, water and other utilities can help identify inefficient operating conditions and opportunities to reduce avoidable resource consumption." },
    { icon: "shield", title: "Enhanced Operational Safety", text: "Appropriate alarms, equipment interlocks and process monitoring help operators identify abnormal conditions and respond effectively. Automation should complement the plant's wider process safety measures." },
    { icon: "handshake", title: "Reduced Manual Intervention", text: "Automated equipment sequencing and routine monitoring can reduce repetitive manual activities, allowing operational teams to focus on process supervision and performance improvement." },
    { icon: "doc", title: "Data-Driven Operational Decisions", text: "Historical process data, production trends and performance reports provide valuable insights for troubleshooting, maintenance planning and continuous process optimisation." },
  ],
  integratedTitle: "Integrated Engineering for New and Existing Distilleries",
  integratedIntro: "Petroplantico Group approaches distillery automation as part of a wider industrial engineering framework. Effective automation requires a clear understanding of process flows, equipment relationships, piping systems and plant infrastructure.",
  integratedCases: [
    { title: "New distillery projects", text: "For new distillery projects, integrating automation requirements during the engineering design stage can improve coordination between process equipment, control systems and plant layouts." },
    { title: "Existing facilities", text: "For existing facilities, evaluating current processes and operational limitations can help identify opportunities for control system modernisation, equipment integration and process performance improvement." },
  ],
  integratedClose: "By connecting process engineering with piping design and detailed 3D plant modelling, Petroplantico focuses on developing coordinated engineering solutions that consider operational accessibility, system reliability and long-term maintainability.",
  approachTitle: "Our Engineering Approach to Distillery Automation",
  steps: [
    { title: "Process Assessment", text: "Evaluate existing or proposed production processes, operational requirements, equipment configurations and automation objectives." },
    { title: "Conceptual Engineering", text: "Identify process control requirements, system interfaces and suitable automation concepts based on project-specific needs." },
    { title: "Engineering Development", text: "Coordinate process designs, equipment requirements and automation considerations within an integrated engineering framework." },
    { title: "Design Validation", text: "Evaluate engineering requirements, system compatibility, operational considerations and applicable safety requirements." },
    { title: "Engineering Documentation", text: "Develop agreed technical documentation to support project implementation, system integration and future operational requirements." },
  ],
  applicationsTitle: "Industrial Applications",
  applicationsIntro: "Distillery process automation is relevant across various alcohol production and industrial processing environments, including:",
  applications: [
    "Grain-based distilleries",
    "Molasses-based distilleries",
    "Ethanol production plants",
    "Extra Neutral Alcohol (ENA) manufacturing facilities",
    "Industrial alcohol production facilities",
    "Existing distillery expansion and modernisation projects",
  ],
  applicationsNote: "Automation requirements vary according to feedstock, production capacity, process technology and facility infrastructure.",
  whyTitle: "Why Choose Petroplantico for Distillery Process Automation?",
  why: [
    "Petroplantico Group combines multidisciplinary engineering capabilities with a practical understanding of industrial process requirements. Our integrated approach connects process development, equipment modelling, industrial piping engineering and digital plant design with automation considerations.",
    "We focus on developing engineering solutions aligned with client specifications, operational efficiency, design reliability and project economics. Through coordinated engineering and technology-driven design, Petroplantico aims to support efficient, maintainable and future-ready industrial facilities.",
  ],
  cta: {
    title: "Engineer a More Efficient Distillery with Petroplantico",
    text: "Whether you are establishing a new distillery, expanding production capacity or optimising an existing plant, Petroplantico Group can help you explore engineering and automation solutions aligned with your technical and operational requirements. Connect with our engineering team to discuss your next distillery automation project.",
    eyebrow: "Your Next Distillery Project",
    label: "Discuss Your Project",
  },
};

/* ---------------------------------------------------------------- process design page
   Full copy for /services/process-design (rendered by ServiceLongPage). */
export const PROCESS_DESIGN = {
  title: "Process Design and Engineering",
  intro: "Advanced process design and engineering solutions integrating chemical process simulation, equipment modelling and process optimisation to support efficient, reliable and economically viable industrial operations.",
  heroCta: "Discuss Your Engineering Requirements",
  overviewTitle: "Integrated Process Engineering Solutions for Industrial Plants",
  overview: [
    "Effective process design is fundamental to the development of efficient, safe and commercially viable industrial facilities. From initial process concepts to detailed engineering documentation, every stage requires a comprehensive understanding of process behaviour, equipment requirements, operating conditions and production objectives.",
    "Petroplantico Group provides integrated process design and engineering services for chemical, petrochemical, oil & gas, power and other process-driven industries. By combining engineering expertise with advanced chemical process simulation and modelling technologies, we develop practical solutions that address complex industrial requirements.",
    "Our approach supports the development of new manufacturing facilities, expansion of existing plants and optimisation of industrial processes. We focus on developing technically sound process designs that consider production efficiency, resource utilisation, operational reliability and project economics.",
  ],
  coverageTitle: "Engineering capabilities",
  areasLabel: "Our Services",
  areasTitle: "Comprehensive Process Design and Engineering Services",
  areasIntro: [
    "Petroplantico offers multidisciplinary process engineering capabilities that support industrial projects from conceptual development to detailed design and engineering documentation.",
  ],
  areas: [
    { icon: "chart", title: "Chemical Process Simulation", text: [
      "Chemical process simulation enables engineers to evaluate complex industrial processes within a digital environment before implementation. By modelling process behaviour under different operating conditions, we support the assessment of process performance, equipment requirements and alternative design configurations.",
      "Simulation-led engineering helps identify potential process limitations, evaluate operating parameters and support informed technical decisions during plant development and optimisation.",
    ] },
    { icon: "piping", title: "Conceptual Process Design and Flowsheet Development", text: [
      "Conceptual process design establishes the engineering foundation for industrial production systems. Our approach involves understanding feed material characteristics, production requirements and process objectives to develop functional process flowsheets.",
      "These flowsheets define the sequence of unit operations, equipment interactions and material movement throughout the production process. Evaluating alternative process configurations during conceptual development helps identify practical engineering solutions aligned with capital investment and operational requirements.",
    ] },
    { icon: "drop", title: "Thermodynamic and Physical Property Evaluation", text: [
      "Understanding the thermodynamic behaviour and physical properties of process materials is essential for accurate chemical process design.",
      "Our engineering approach incorporates the evaluation of material properties, phase behaviour, temperature and pressure conditions, and their influence on industrial processes. These assessments support process simulation, equipment modelling and the development of suitable operating conditions for complex chemical processing systems.",
    ] },
    { icon: "flask", title: "Reaction Kinetics and Process Development", text: [
      "Chemical reaction behaviour directly influences process efficiency, equipment requirements and production performance. Reaction kinetics evaluation helps engineers understand how process conditions affect reaction rates and overall system behaviour.",
      "By incorporating reaction-related considerations into process design, Petroplantico supports the development and evaluation of chemical production processes based on project-specific technical requirements.",
    ] },
    { icon: "cube", title: "Process Equipment Modelling", text: [
      "Accurate process equipment modelling is essential for evaluating equipment performance and ensuring effective integration within industrial production systems.",
      "Our capabilities cover the modelling of industrial process equipment, including reactors, evaporators, condensers and associated processing systems. Through engineering analysis and digital modelling, we evaluate equipment behaviour, operating requirements and interactions within the wider process environment.",
    ] },
    { icon: "compass", title: "Process Optimisation and Troubleshooting", text: [
      "Existing industrial facilities may experience operational inefficiencies, production limitations and process-related challenges that affect overall plant performance.",
      "Petroplantico's process optimisation approach focuses on evaluating existing operating conditions, identifying potential inefficiencies and exploring practical engineering improvements. Through process simulation and technical analysis, we support troubleshooting, capacity improvement assessments and more efficient resource utilisation.",
    ] },
  ],
  controlsLabel: "Unit Operations",
  controlsTitle: "Engineering Solutions for Industrial Unit Operations",
  controlsIntro: "Industrial manufacturing processes involve multiple interconnected unit operations that require effective engineering design and coordination. Our process engineering capabilities address a range of industrial applications, including:",
  controls: [
    { icon: "layers", title: "Separation Processes", text: "Engineering evaluation and process design for separating components within chemical mixtures based on relevant physical and chemical properties." },
    { icon: "tank", title: "Evaporation Systems", text: "Process design and equipment modelling for evaporation operations involving concentration, solvent removal and thermal processing requirements." },
    { icon: "cube", title: "Crystallisation Processes", text: "Engineering solutions considering operating conditions, material properties and process requirements associated with crystal formation and product recovery." },
    { icon: "drop", title: "Condensation Systems", text: "Process engineering and equipment modelling for condensation operations, with consideration for thermal performance and operating conditions." },
    { icon: "flask", title: "Chemical Reaction Processes", text: "Development and evaluation of chemical reaction systems based on feed characteristics, reaction behaviour and production objectives." },
  ],
  benefitsTitle: "Benefits of Advanced Process Design and Engineering",
  benefits: [
    { icon: "chart", title: "Improved Process Efficiency", text: "Simulation-led engineering helps identify opportunities to improve process performance, optimise operating conditions and support efficient production." },
    { icon: "coin", title: "Optimised Capital Expenditure", text: "Evaluating process alternatives and equipment requirements during the design stage supports informed investment decisions and cost-conscious plant development." },
    { icon: "bolt", title: "Reduced Operating Costs", text: "Process optimisation can help identify opportunities to improve energy utilisation, reduce material losses and address operational inefficiencies." },
    { icon: "layers", title: "Enhanced Plant Reliability", text: "Coordinated process designs consider equipment performance, operational requirements and system interactions to support reliable industrial operations." },
    { icon: "clock", title: "Reduced Engineering Rework", text: "Evaluating process behaviour and technical requirements during the design stage helps identify potential inconsistencies before construction and implementation." },
    { icon: "shield", title: "Improved Operational Safety", text: "Engineering designs developed with consideration for operating conditions, process limitations and applicable technical standards support safer and more maintainable industrial facilities." },
  ],
  integratedTitle: "Process Engineering for New and Existing Industrial Plants",
  integratedIntro: "Petroplantico Group provides process engineering solutions addressing the requirements of both new plant development and existing facility optimisation.",
  integratedCases: [
    { title: "Greenfield projects", text: "For greenfield industrial projects, our approach focuses on conceptual process development, flowsheet evaluation, equipment modelling and coordination with other engineering disciplines." },
    { title: "Brownfield projects", text: "For brownfield projects, process simulation and engineering assessments can help identify opportunities to improve existing production systems, evaluate capacity expansion and address operational challenges." },
  ],
  integratedClose: "By integrating process engineering with industrial piping design and detailed 3D plant modelling, we support coordinated engineering development that considers construction, operation and long-term maintenance requirements.",
  approachTitle: "Our Process Design and Engineering Approach",
  steps: [
    { title: "Process Assessment", text: "Evaluate feed characteristics, production objectives, operating conditions and project-specific technical requirements." },
    { title: "Conceptual Engineering", text: "Develop preliminary process flowsheets and evaluate alternative process configurations." },
    { title: "Simulation and Modelling", text: "Analyse process behaviour, equipment performance and relevant operating parameters using advanced engineering technologies." },
    { title: "Design Optimisation", text: "Evaluate process efficiency, equipment integration, reliability and capital and operating cost considerations." },
    { title: "Detailed Engineering and Documentation", text: "Develop coordinated engineering designs and technical documentation aligned with the agreed project scope and implementation requirements." },
  ],
  applicationsTitle: "Industries We Serve",
  applicationsIntro: "Our process design and engineering capabilities support a range of industrial sectors, including:",
  applications: [
    "Chemical manufacturing plants",
    "Petrochemical processing facilities",
    "Oil & gas processing facilities",
    "Refineries",
    "Power and energy facilities",
    "Pharmaceutical manufacturing plants",
    "Industrial process and manufacturing facilities",
  ],
  applicationsNote: "Each engineering solution is developed around the specific production requirements, operating conditions and technical objectives of the industrial facility.",
  whyTitle: "Why Choose Petroplantico for Process Design and Engineering?",
  why: [
    "Petroplantico Group combines multidisciplinary engineering expertise, advanced process simulation technologies and practical industrial knowledge to address complex process design requirements.",
    "Our integrated engineering approach connects process development, equipment modelling, piping engineering and digital plant design, supporting effective coordination throughout the engineering lifecycle.",
    "With a focus on technical accuracy, operational efficiency, cost optimisation and project-specific requirements, we develop practical engineering solutions that support reliable industrial plant development and long-term operational performance.",
  ],
  cta: {
    eyebrow: "Your Next Process Project",
    title: "Build Efficiency into Your Industrial Processes",
    text: "Whether you are developing a new chemical production facility, expanding an existing processing plant or looking to improve operational efficiency, Petroplantico Group provides integrated engineering solutions aligned with your technical and commercial objectives. Connect with our engineering team to discuss your process design, simulation and plant optimisation requirements.",
    label: "Discuss Your Process Engineering Project",
  },
};

/* Services that use the long-form detail layout, keyed by slug. */
export const SERVICE_PAGES = {
  "distillery-automation": DISTILLERY,
  "process-design": PROCESS_DESIGN,
};

/* ---------------------------------------------------------------- projects page */
export const PROJECTS = {
  title: "Engineering Expertise. Real-World Industrial Solutions.",
  intro: "Explore our industrial engineering projects across process design, piping engineering, 3D plant modelling and automation, where technical expertise meets practical industrial requirements.",
  portfolioLabel: "Our Project Portfolio",
  portfolioTitle: "Transforming Complex Engineering Challenges into Practical Solutions.",
  portfolioText: [
    "Petroplantico Group brings together multidisciplinary engineering expertise and advanced design technologies to address complex industrial project requirements. Our engineering capabilities span chemical process development, industrial piping systems, detailed 3D plant modelling and plant optimisation.",
    "From conceptual engineering to detailed design and technical documentation, our approach focuses on engineering accuracy, operational efficiency, safety and constructability. Whether supporting new industrial plant development or the optimisation of existing facilities, we develop engineering solutions aligned with project-specific technical and commercial objectives.",
  ],
  /* Keyed by service slug; rendered in SERVICES order. */
  services: {
    "distillery-automation": { title: "Distillery Automation", text: "Integrated distillery automation solutions designed to improve process control, operational efficiency and production consistency." },
    "process-design": { title: "Chemical Process Development", text: "Advanced chemical process design and simulation services that support process optimisation, equipment modelling and efficient plant development." },
    "piping-design": { title: "Industrial Piping Engineering", text: "Comprehensive piping design and engineering services covering 3D piping modelling, stress analysis, piping layouts and isometric drawings." },
    "3d-plant-design": { title: "Detailed 3D Plant Modelling", text: "Advanced 3D plant design and modelling solutions that integrate equipment, piping systems and industrial plant layouts." },
  },
  cta: {
    eyebrow: "Work With Us",
    title: "Your Next Industrial Project Starts with the Right Engineering Partner.",
    text: "Planning a new industrial facility, expanding an existing plant or looking to optimize your process systems? Partner with Petroplantico Group for integrated engineering design solutions tailored to your project requirements.",
    label: "Discuss Your Project",
  },
};
