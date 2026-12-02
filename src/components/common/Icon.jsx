import {
  FaArrowRight,
  FaArrowUp,
  FaBolt,
  FaBottleWater,
  FaChartLine,
  FaCheck,
  FaChevronDown,
  FaClock,
  FaCoins,
  FaCompass,
  FaCube,
  FaDatabase,
  FaDesktop,
  FaDiagramProject,
  FaDroplet,
  FaEnvelope,
  FaFileLines,
  FaFlask,
  FaHandshake,
  FaIndustry,
  FaLayerGroup,
  FaLocationDot,
  FaPhone,
  FaPlus,
  FaShieldHalved,
  FaSoap,
  FaWarehouse,
} from "react-icons/fa6";

const ICONS = {
  arrow: FaArrowRight,
  "arrow-up": FaArrowUp,
  chevron: FaChevronDown,
  plus: FaPlus,
  process: FaIndustry,
  piping: FaDiagramProject,
  cube: FaCube,
  automation: FaDesktop,
  flask: FaFlask,
  refinery: FaIndustry,
  drop: FaDroplet,
  bolt: FaBolt,
  capsule: FaBottleWater,
  tank: FaDatabase,
  shield: FaShieldHalved,
  layers: FaLayerGroup,
  compass: FaCompass,
  coin: FaCoins,
  handshake: FaHandshake,
  clock: FaClock,
  chart: FaChartLine,
  doc: FaFileLines,
  check: FaCheck,
  pin: FaLocationDot,
  mail: FaEnvelope,
  phone: FaPhone,
  silo: FaWarehouse,
  ferment: FaFlask,
  column: FaIndustry,
  vessel: FaDatabase,
  clean: FaSoap,
  bottle: FaBottleWater,
  data: FaDatabase,
};

export default function Icon({ name, className = "" }) {
  const Component = ICONS[name];
  const size = /(^|\s)size-/.test(className) ? "" : "size-5 ";

  if (!Component) {
    throw new Error(`Unknown icon: ${name}`);
  }

  return <Component className={`shrink-0 ${size}${className}`} aria-hidden="true" focusable="false" />;
}
