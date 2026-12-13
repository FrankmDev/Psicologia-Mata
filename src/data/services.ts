export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  approaches: string[];
  duration: string;
  iconName: 'user' | 'users' | 'brain' | 'sparkles' | 'home';
  shortDescription?: string;
}

export const services: Service[] = [
  {
    id: "individual",
    number: "01",
    title: "Terapia Individual",
    shortDescription: "Ansiedad, estrés, autoestima o cambios vitales. Atención presencial, online o a domicilio en Córdoba, según disponibilidad y adecuación.",
    description: "Un espacio para abordar ansiedad, estado de ánimo, autoestima y cambios vitales. Se valoran las necesidades, se acuerdan objetivos y se revisa el proceso. Atención en consulta, online o a domicilio en Córdoba.",
    approaches: ["TCC", "ACT y mindfulness", "Consulta, online o a domicilio"],
    duration: "50 minutos",
    iconName: "user"
  },
  {
    id: "pareja",
    number: "02",
    title: "Terapia de Pareja",
    shortDescription: "Para abordar conversaciones que terminan en discusión, distancia emocional o desacuerdos que se repiten.",
    description: "Se exploran los conflictos que se repiten, las formas de comunicación y los acuerdos posibles, sin decidir por vosotros si la relación debe continuar. Sesiones presenciales en Córdoba u online.",
    approaches: ["Pautas de comunicación", "Gestión de conflictos", "Acuerdos concretos"],
    duration: "60 minutos",
    iconName: "users"
  },
  {
    id: "familiar",
    number: "03",
    title: "Terapia Familiar",
    shortDescription: "Un espacio para hablar de conflictos, convivencia, roles y límites que afectan a la familia.",
    description: "La terapia familiar explora cómo se relacionan sus integrantes y qué cambios o acuerdos podrían ayudar a abordar el motivo de consulta. La participación y los objetivos se valoran con la familia. Atención presencial y online.",
    approaches: ["Perspectiva sistémica", "Límites y acuerdos", "Pautas para casa"],
    duration: "75 minutos",
    iconName: "home"
  },
  {
    id: "evaluacion",
    number: "04",
    title: "Evaluación Neuropsicológica",
    shortDescription: "Valoración de cambios en memoria, atención u otras funciones, con pruebas seleccionadas según el motivo.",
    description: "La evaluación incluye entrevista y pruebas seleccionadas según la pregunta de consulta. Describe el funcionamiento cognitivo y orienta siguientes pasos; el informe y su alcance se acuerdan previamente. Presencial y online cuando procede.",
    approaches: ["Entrevista y pruebas", "Informe acordado", "Orientación"],
    duration: "90-120 minutos",
    iconName: "brain"
  },
  {
    id: "cognitiva",
    number: "05",
    title: "Estimulación Cognitiva",
    shortDescription: "Actividades cognitivas para personas mayores, online o a domicilio en Córdoba, adaptadas a sus intereses y ritmo.",
    description: "Actividades para trabajar memoria, atención u orientación, adaptadas a los intereses y al ritmo de la persona. Modalidad online o a domicilio en Córdoba, con objetivos y seguimiento acordados.",
    approaches: ["Online o domicilio", "Materiales adaptados", "Seguimiento"],
    duration: "45-60 minutos",
    iconName: "sparkles"
  }
];

export const mainServices = services.slice(0, 3);
export const allServices = services;

/** Tarifas publicadas: fuente única para /servicios/ y datos estructurados. */
export interface ServicePrice {
  id: string;
  number: string;
  title: string;
  description: string;
  price?: number;
  priceLabel: string;
  duration: string;
  billingDuration: string;
  tags: string[];
  url: string;
}

export const servicePricing: ServicePrice[] = [
  {
    id: 'individual',
    number: '01',
    title: 'Terapia Individual',
    description: 'Ansiedad, autoestima y cambios personales. En consulta, online o a domicilio en Córdoba.',
    price: 60,
    priceLabel: '60',
    duration: '50 minutos',
    billingDuration: '50 min',
    tags: ['Presencial', 'Online', 'A domicilio'],
    url: '/servicios/#individual',
  },
  {
    id: 'pareja',
    number: '02',
    title: 'Terapia de Pareja',
    description: 'Comunicación, conflictos repetidos y distancia emocional.',
    price: 70,
    priceLabel: '70',
    duration: '60 minutos',
    billingDuration: '60 min',
    tags: ['Presencial', 'Online'],
    url: '/servicios/#pareja',
  },
  {
    id: 'familiar',
    number: '03',
    title: 'Terapia Familiar',
    description: 'Roles, límites y convivencia cuando el conflicto se repite.',
    price: 80,
    priceLabel: '80',
    duration: '75 minutos',
    billingDuration: '75 min',
    tags: ['Presencial', 'Online'],
    url: '/servicios/#familiar',
  },
  {
    id: 'evaluacion',
    number: '04',
    title: 'Evaluación Neuropsicológica',
    description: 'Entrevista y pruebas; informe según el alcance acordado.',
    priceLabel: '—',
    duration: '90–120 minutos',
    billingDuration: '90–120 min',
    tags: ['Consultar precio', 'Informe según alcance'],
    url: '/servicios/#evaluacion',
  },
  {
    id: 'cognitiva',
    number: '05',
    title: 'Estimulación Cognitiva',
    description: 'Estimulación cognitiva para personas mayores, online o a domicilio en Córdoba. Orientación también para cuidadores.',
    priceLabel: '—',
    duration: '45–60 minutos',
    billingDuration: '45–60 min',
    tags: ['A domicilio', 'Online'],
    url: '/servicios/#cognitiva',
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id);
}
