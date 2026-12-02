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

/* ---------------------------------------------------------------- services */
export const SERVICES = [
  {
    slug: "process-design",
    icon: "process",
    title: "Process Design & Engineering",
    short: "Simulation, flowsheets and equipment modelling.",
    text: "From concept to construction documents — simulation-led designs that improve efficiency and optimize capital cost.",
    items: ["Process simulation", "Conceptual flowsheets", "Equipment modelling", "Process optimization"],
    image: { ...plant, alt: "Process plant with distillation columns, reactors and heat exchangers", position: "40% 50%", sizes: "(min-width: 1024px) 34vw, 92vw" },
    headerImage: { ...plant, alt: "", position: "40% 45%" },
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
    image: { ...refinery, alt: "Insulated process piping and pipe racks across a petrochemical plant", position: "60% 85%", sizes: "(min-width: 1024px) 60vw, 150vw" },
    headerImage: { ...refinery, alt: "", position: "60% 80%" },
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
    image: { ...model, alt: "Illustrative isometric 3D plant model with structure, vessels and pipe routing", position: "50% 50%", sizes: "(min-width: 1024px) 34vw, 92vw" },
    headerImage: { ...model, alt: "", position: "50% 50%" },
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
  { key: "feature", icon: "layers", title: "Integrated Engineering Expertise", text: "Process, piping, equipment, structures and controls specialists — one design team." },
  { key: "tech", icon: "cube", title: "Advanced Design Technology", text: "Leading process simulators and modelling software." },
  { key: "quality", icon: "shield", title: "Quality & Safety", text: "Designed to international quality standards." },
  { key: "cost", icon: "coin", title: "Cost-Effective Solutions", text: "Optimized designs for new builds and revamps." },
  { key: "client", icon: "handshake", title: "Client-Centric Approach", text: "Continuous communication at every stage." },
  { key: "schedule", icon: "clock", title: "Committed to Schedules", text: "Timely execution, within project timelines." },
];

/* ---------------------------------------------------------------- about page */
export const ABOUT = {
  intro: "With integrated expertise in advanced design technologies, we deliver comprehensive solutions for optimal plant performance.",
  story: [
    "Petroplantico offers engineering design services to the chemical, petrochemical and power industries, with in-depth experience in long-term partnerships across the petrochemical, chemical, gas and oil sectors.",
    "We design with advanced chemical process simulators and leading modelling software. Our engineers produce detailed industrial 3D designs for reactors, evaporators and condensers, and efficient, functional piping designs for oil & gas, chemical and petrochemical facilities.",
  ],
  whyUs: "Petroplantico is a technical partner that helps plant owners build new, profitable plants and optimize existing ones through well-engineered plant, process and piping designs. Our team combines in-depth knowledge of engineering principles with a clear understanding of the limits and demands of today's industry.",
  pillars: [
    { icon: "layers", title: "Expertise", text: "Detailed 3D modelling, process simulation and piping development — from plant layout to equipment placement and spacing — so engineers can build safe, operable and maintainable plants." },
    { icon: "shield", title: "Quality", text: "Designs that meet major industry and client specifications whatever the complexity, following international quality standards and reducing the complexity of refineries and processing facilities." },
    { icon: "compass", title: "Ethics & Compliance", text: "Clear rules and policies that safeguard the quality of our services, and engineers dedicated to accurate, reliable designs that help plants operate safely." },
    { icon: "clock", title: "Innovation & Commitment", text: "A culture of timely execution, purposeful innovation and steady commitment to clients — always rethinking how the best results are achieved." },
  ],
  vision: "To deliver design services that comply with international industry standards, and to help create a sustainable living environment through the effective use of advanced digital technologies.",
  mission: "To equip diverse industries with high-quality, future-ready plant, process and piping design solutions — efficient and cost-effective, built on state-of-the-art design technologies.",
};

/* ---------------------------------------------------------------- contact (not yet supplied — do not invent) */
export const CONTACT = [
  { label: "Address", value: null },
  { label: "Email", value: null },
  { label: "Phone", value: null },
];
