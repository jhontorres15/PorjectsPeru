export type SpecialtyId =
  | 'saneamiento'
  | 'salud'
  | 'urbano'
  | 'edificaciones'
  | 'viales'
  | 'hidraulica';

export type SpecialtyCategory = 'todas' | 'agua-ambiente' | 'edificacion' | 'infraestructura';

export interface SpecialtyItem {
  id: SpecialtyId;
  index: string;
  category: Exclude<SpecialtyCategory, 'todas'>;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  standards: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  idealFor: string;
  imageUrl: string;
  imageAlt: string;
}

export interface MethodologyOutput {
  label: string;
  code: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
  technicalNote: string;
}

export interface MethodologyStep {
  index: string;
  title: string;
  sheetCode: string;
  durationLabel: string;
  summary: string;
  outputs: MethodologyOutput[];
  imageUrl: string;
  imageAlt: string;
}

export interface OfficeLocation {
  id: 'iquitos' | 'morales' | 'lima';
  label: string;
  badge: string;
  city: string;
  address: string;
  mapEmbedUrl: string;
  mapExternalUrl: string;
}

export const CONTACT_INFO = {
  company: 'Projects Perú',
  phonePrimary: '+51 952 606 113',
  phonePrimaryRaw: '51952606113',
  phoneSecondary: '+51 903 062 198',
  phoneSecondaryRaw: '51903062198',
  email: 'jgonzales@projectsperu.com.pe',
  address: 'Calle Sargento Lores 1116, Maynas, Iquitos',
  website: 'www.projectsperu.com.pe',
  schedule: 'Lunes a viernes · 08:30 – 18:00',
};

export const COMPANY_INFO = {
  about:
    'Empresa domiciliada en el Perú, creada sobre la base de principios y valores, cuyo objetivo fundamental es la satisfacción de nuestros clientes. Nuestro campo de actuación comprende una amplia gama de proyectos en distintas especialidades: desarrollo urbano, edificaciones y equipamiento, transporte y vialidad, hidráulica e irrigaciones, saneamiento, asesoramiento empresarial y legal, entre otros.',
  aboutExtended:
    'Los servicios que brindamos abarcan todas las fases de gestión del proyecto, desde estudios de preinversión hasta estudios definitivos, ingeniería de detalle y supervisiones, así como asesorías especializadas y gerencia integral de proyectos, proporcionando a lo largo de todo el proceso asistencia técnica, administrativa, financiera y jurídica.',
  mission:
    'Proporcionar un servicio de excelente calidad en el sector de la construcción, cuidando el medio ambiente y buscando superar las expectativas de nuestros clientes, socios de negocios y colaboradores con actitud de servicio, altos estándares de calidad y seguridad.',
  vision:
    'Ser una compañía integral y vanguardista para posicionarnos como una empresa líder a nivel nacional, manteniendo un crecimiento rentable y sostenido por la calidad de nuestros trabajos, ofreciendo servicios personalizados de alto valor agregado que den una respuesta inmediata a las necesidades de los clientes.',
  footerSummary:
    'Somos una empresa perteneciente al sector de la construcción que brinda diversos servicios, con el compromiso de ofrecer innovación y soluciones con excelencia, adaptando nuestros recursos a las necesidades de nuestros clientes para lograr un valor agregado.',
};

export const OFFICES: OfficeLocation[] = [
  {
    id: 'iquitos',
    label: 'Iquitos',
    badge: 'Sede principal · Loreto',
    city: 'Maynas, Loreto',
    address: 'Calle Sargento Lores 1116 - Distrito Maynas - Loreto',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1990.6464541739076!2d-73.25358709785915!3d-3.746244526257399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ea100ca9030895%3A0x70b84267d2ef79b2!2sSgto.%20Lores%201116%2C%20Iquitos%2016002!5e0!3m2!1ses-419!2spe!4v1746846822305!5m2!1ses-419!2spe',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+Sargento+Lores+1116+Iquitos+Loreto+Peru',
  },
  {
    id: 'morales',
    label: 'Morales',
    badge: 'Sucursal · San Martín',
    city: 'Morales, San Martín',
    address: 'Jr. Arequipa 169 - Morales - San Martín',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Jr.+Arequipa+169+Morales+San+Martin+Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Jr.+Arequipa+169+Morales+San+Martin+Peru',
  },
  {
    id: 'lima',
    label: 'San Miguel',
    badge: 'Sucursal · Lima',
    city: 'San Miguel, Lima',
    address: 'Av. La Paz 2308 - Urb. Miramar - San Miguel - Lima',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Av.+La+Paz+2308+San+Miguel+Lima+Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+La+Paz+2308+San+Miguel+Lima+Peru',
  },
];

export const BRAND_SLOGANS = [
  'Saneamiento',
  'Salud y Medio Ambiente',
  'Desarrollo Urbano',
  'Edificaciones y Equipamiento',
  'Proyectos Viales',
  'Hidráulica e Irrigación',
  'Comprometidos desde el primer plano',
  'La base firme de tus grandes proyectos',
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'saneamiento',
    index: '01',
    category: 'agua-ambiente',
    categoryLabel: 'Agua y ambiente',
    title: 'Proyectos de saneamiento',
    shortDescription:
      'Sistemas de agua potable, alcantarillado, reservorios y plantas de tratamiento diseñados para cierre de brechas.',
    fullDescription:
      'Desarrollamos estudios técnicos y ejecución de sistemas integrales de agua potable y alcantarillado tanto en ámbitos urbanos como rurales, garantizando continuidad hidráulica, sostenibilidad operativa y cumplimiento de la normativa vigente.',
    deliverables: [
      'Redes de distribución y líneas de conducción de agua potable',
      'Colectores, emisores y redes de alcantarillado sanitario',
      'Reservorios apoyados, elevados y estaciones de bombeo',
      'Plantas de tratamiento de agua potable (PTAP) y residuales (PTAR)',
    ],
    standards: 'Norma OS / RNE · Lineamientos PNSU y PNSR',
    imageUrl: './src/assets/images/sector_saneamiento_1798609564978.jpg',
    imageAlt: 'Planta de tratamiento de agua potable y reservorio elevado en el Perú',
  },
  {
    id: 'edificaciones',
    index: '02',
    category: 'edificacion',
    categoryLabel: 'Edificación',
    title: 'Edificaciones y equipamiento',
    shortDescription:
      'Obras civiles, complejos institucionales, educativos, comerciales y equipamiento urbano de alta durabilidad.',
    fullDescription:
      'Proyectamos y construimos edificaciones públicas y privadas combinando rigor estructural, arquitectura funcional y eficiencia en costos y plazos de entrega, con supervisión integral en todas las especialidades.',
    deliverables: [
      'Cálculo y diseño estructural sismorresistente',
      'Arquitectura, instalaciones sanitarias, eléctricas y mecánicas',
      'Infraestructura educativa, administrativa y multifamiliar',
      'Equipamiento, acabados e implementación integral',
    ],
    standards: 'Reglamento Nacional de Edificaciones (E.030, E.060)',
    imageUrl: './src/assets/images/sector_edificaciones_1798609565904.jpg',
    imageAlt: 'Edificio moderno en construcción con ingenieros revisando planos en obra',
  },
  {
    id: 'salud',
    index: '03',
    category: 'agua-ambiente',
    categoryLabel: 'Agua y ambiente',
    title: 'Salud y medio ambiente',
    shortDescription:
      'Infraestructura hospitalaria, centros de salud, gestión ambiental y remediación orientada al bienestar público.',
    fullDescription:
      'Integramos ingeniería sanitaria, arquitectura de salud y estudios de impacto ambiental para habilitar establecimientos seguros y proyectos que protegen el entorno natural y cumplen estándares sectoriales.',
    deliverables: [
      'Establecimientos de salud y áreas técnicas especializadas',
      'Estudios de impacto ambiental y planes de manejo',
      'Gestión integral de residuos y sistemas de bioseguridad',
      'Adecuación y equipamiento de infraestructura sanitaria',
    ],
    standards: 'Normas técnicas de salud · Marco SEIA',
    imageUrl: './src/assets/images/sector_salud_1798609564665.jpg',
    imageAlt: 'Centro de salud moderno con arquitectura blanca y áreas verdes accesibles',
  },
  {
    id: 'urbano',
    index: '04',
    category: 'edificacion',
    categoryLabel: 'Edificación',
    title: 'Desarrollo urbano',
    shortDescription:
      'Habilitaciones urbanas, espacios públicos, plazas, parques y ordenamiento de infraestructura comunitaria.',
    fullDescription:
      'Diseñamos intervenciones que mejoran la calidad de vida en la ciudad mediante planificación vial interna, áreas verdes sostenibles, drenaje pluvial y mobiliario urbano preparado para uso intensivo.',
    deliverables: [
      'Habilitaciones urbanas y lotización técnica',
      'Veredas, parques, plazas cívicas y boulevards',
      'Alumbrado público, señalización y accesibilidad universal',
      'Planes de desarrollo e integración de servicios básicos',
    ],
    standards: 'Norma GH.020 y TH · Ordenamiento municipal',
    imageUrl: './src/assets/images/sector_urbano_1798609564626.jpg',
    imageAlt: 'Boulevard urbano revitalizado y parque público con ciclovías y veredas',
  },
  {
    id: 'viales',
    index: '05',
    category: 'infraestructura',
    categoryLabel: 'Infraestructura',
    title: 'Proyectos viales',
    shortDescription:
      'Carreteras, pistas y veredas, puentes vehiculares y peatonales que conectan comunidades y polos productivos.',
    fullDescription:
      'Ejecutamos estudios de tráfico, diseño geométrico, pavimentos rígidos y flexibles, así como obras de arte y drenaje para garantizar vías seguras, transitables y de larga vida útil.',
    deliverables: [
      'Diseño geométrico de vías urbanas y carreteras',
      'Pavimentos asfálticos, de concreto y adoquinados',
      'Puentes, pontones, muros de contención y alcantarillas',
      'Mantenimiento vial y señalización horizontal y vertical',
    ],
    standards: 'Manual de Carreteras MTC · Diseño geométrico DG',
    imageUrl: './src/assets/images/sector_viales_1798609565158.jpg',
    imageAlt: 'Puente vehicular de concreto y carretera asfaltada en valle peruano',
  },
  {
    id: 'hidraulica',
    index: '06',
    category: 'infraestructura',
    categoryLabel: 'Infraestructura',
    title: 'Hidráulica e irrigación',
    shortDescription:
      'Sistemas de abastecimiento, bombeo, irrigación y desagüe para optimizar el recurso hídrico.',
    fullDescription:
      'Brindamos soluciones de ingeniería hidráulica adaptadas a las condiciones geográficas de la costa, sierra y selva, reduciendo riesgos de inundación y fortaleciendo el aprovechamiento agrícola.',
    deliverables: [
      'Sistemas de abastecimiento de agua',
      'Sistemas de bombeo e impulsión',
      'Sistemas de irrigación y canales revestidos',
      'Sistemas de desagües y drenaje pluvial',
    ],
    standards: 'Lineamientos ANA · Ingeniería hidráulica aplicada',
    imageUrl: './src/assets/images/sector_hidraulica_1798609565668.jpg',
    imageAlt: 'Canal de irrigación de concreto con compuerta hidráulica en zona agrícola',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'expedientes',
    index: '01',
    title: 'Elaboración de expedientes técnicos',
    subtitle: 'Profesionales calificados optimizando recursos y tiempo',
    description:
      'Contamos con profesionales altamente calificados para la elaboración y consulta de expedientes técnicos, optimizando los recursos y el tiempo a favor del cliente en cada etapa de estudio e ingeniería de detalle.',
    bullets: [
      'Evaluación estructural',
      'Cotizaciones técnicas y presupuestos',
      'Monitoreo constante de proyecto',
      'Estudios de suelos y mecánica geotécnica',
    ],
    idealFor: 'Entidades públicas, municipalidades e inversión privada',
    imageUrl: './src/assets/images/etapa_diseno_1798609822055.jpg',
    imageAlt: 'Arquitecto e ingeniero revisando planos estructurales, presupuestos y cronograma de obra',
  },
  {
    id: 'ejecucion',
    index: '02',
    title: 'Ejecución de proyectos y construcción',
    subtitle: 'Personal técnico ejecutor para obras civiles e infraestructura',
    description:
      'Nuestro personal técnico ejecutor está a su disponibilidad para desarrollar obras residenciales, institucionales, urbanas y viales con control de calidad, seguridad y cumplimiento de plazos.',
    bullets: [
      'Construcción de viviendas',
      'Edificios multifamiliares y oficinas',
      'Construcción de colegios',
      'Construcción de parques y boulevards',
      'Demoliciones controladas',
      'Construcción de carreteras',
      'Construcción de puentes',
    ],
    idealFor: 'Obras llave en mano, licitaciones y proyectos corporativos',
    imageUrl: './src/assets/images/etapa_ejecucion_1798609822064.jpg',
    imageAlt: 'Obra de edificación en ejecución con estructura de concreto, grúa torre e ingenieros supervisando',
  },
  {
    id: 'generales',
    index: '03',
    title: 'Servicios generales',
    subtitle: 'Soluciones prácticas en acabados, instalaciones y mantenimiento',
    description:
      'Contamos con especialistas listos para dar solución integral a requerimientos de acondicionamiento, restauración, acabados e instalaciones técnicas en edificaciones y espacios de trabajo.',
    bullets: [
      'Ejecución de acabados en drywall',
      'Instalación de mayólicas y porcelanato',
      'Restauración de tabiquería',
      'Acabados en pintura de interiores y exteriores',
      'Servicio electrónico y eléctrico',
      'Servicio en fontanería',
      'Instalación de videovigilancia',
    ],
    idealFor: 'Empresas, industrias, instituciones y propietarios',
    imageUrl: './src/assets/images/sector_salud_1798609564665.jpg',
    imageAlt: 'Edificación moderna con acabados e instalaciones listas para operación',
  },
  {
    id: 'hidraulica-svc',
    index: '04',
    title: 'Proyectos de hidráulica e irrigación',
    subtitle: 'Ingeniería aplicada a sistemas hídricos y de saneamiento',
    description:
      'Nuestro equipo técnico especializado ejecuta sistemas hidráulicos completos para abastecimiento, bombeo, irrigación y evacuación de aguas en zonas urbanas y rurales.',
    bullets: [
      'Sistemas de abastecimiento de agua',
      'Sistemas de bombeo',
      'Sistemas de irrigación',
      'Sistemas de desagües',
      'Otros proyectos hidráulicos a medida',
    ],
    idealFor: 'Municipalidades, proyectos agrarios e inversión privada',
    imageUrl: './src/assets/images/sector_hidraulica_1798609565668.jpg',
    imageAlt: 'Obra hidráulica de canal de riego revestido en concreto',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    index: '01',
    title: 'Diagnóstico y campo',
    sheetCode: 'LÁMINA T-01',
    durationLabel: 'Fase inicial',
    summary:
      'Inspeccionamos el terreno, recopilamos información base y realizamos levantamientos topográficos y estudios geotécnicos para entender cada condicionante real antes de trazar la primera línea.',
    outputs: [
      {
        label: 'Acta de inspección técnica y diagnóstico situacional',
        code: 'T-01.A',
        detail: 'Evaluación física de suelo, testigos y estado actual del área de intervención.',
        imageUrl: './src/assets/images/entregable_acta_inspeccion_1798610044466.jpg',
        imageAlt: 'Ingeniera civil registrando acta de inspección técnica con tableta y testigos de concreto en obra',
        technicalNote: 'Registro de estratos, calicatas de verificación y condiciones de cimentación.',
      },
      {
        label: 'Levantamiento topográfico georreferenciado',
        code: 'T-01.B',
        detail: 'Curvas de nivel, puntos de control (BM) y poligonal con estación total.',
        imageUrl: './src/assets/images/etapa_diagnostico_1798609820898.jpg',
        imageAlt: 'Ingenieros realizando levantamiento topográfico con estación total y diagnóstico en campo',
        technicalNote: 'Poligonal cerrada en coordenadas UTM WGS84 y perfil longitudinal del terreno.',
      },
      {
        label: 'Identificación de riesgos normativos y constructivos',
        code: 'T-01.C',
        detail: 'Detección temprana de fallas, excavaciones críticas y retiros municipales.',
        imageUrl: './src/assets/images/entregable_riesgos_campo_1798610044220.jpg',
        imageAlt: 'Ingeniera estructural inspeccionando fisura en muro de contención y perímetro de riesgo señalizado',
        technicalNote: 'Mapeo de zonas críticas, taludes, interferencias y cumplimiento de RNE.',
      },
    ],
    imageUrl: './src/assets/images/etapa_diagnostico_1798609820898.jpg',
    imageAlt: 'Ingenieros realizando levantamiento topográfico con estación total y diagnóstico en campo',
  },
  {
    index: '02',
    title: 'Diseño y expediente',
    sheetCode: 'LÁMINA E-02',
    durationLabel: 'Ingeniería de detalle',
    summary:
      'Desarrollamos el diseño por especialidades con compatibilización entre arquitectura, estructuras e instalaciones, integrando metrados exactos y presupuestos realistas.',
    outputs: [
      {
        label: 'Memorias de cálculo y planos constructivos',
        code: 'E-02.A',
        detail: 'Compatibilización entre arquitectura, estructuras e instalaciones en detalle.',
        imageUrl: './src/assets/images/etapa_diseno_1798609822055.jpg',
        imageAlt: 'Revisión de planos constructivos, metrados y cálculo estructural en estudio técnico',
        technicalNote: 'Planos por ejes estructurales (E.030 / E.060) y detalles constructivos acotados.',
      },
      {
        label: 'Presupuesto detallado y cronograma de obra',
        code: 'E-02.B',
        detail: 'Análisis de precios unitarios, metrados precisos y ruta crítica Gantt.',
        imageUrl: './src/assets/images/entregable_presupuesto_cronograma_1798610044745.jpg',
        imageAlt: 'Escritorio de ingeniería con cronograma Gantt impreso, hoja de presupuesto, escalímetro y planos',
        technicalNote: 'Programación de hitos, curva S de inversión y desglose de partidas.',
      },
      {
        label: 'Expediente listo para evaluación y aprobación',
        code: 'E-02.C',
        detail: 'Dossier técnico ordenado, foliado y compatible para revisión municipal o sectorial.',
        imageUrl: './src/assets/images/entregable_expediente_aprobacion_1798610046569.jpg',
        imageAlt: 'Archivadores de dossier de ingeniería y planos enrollados listos para aprobación oficial',
        technicalNote: 'Índice de especialidades, memorias firmadas y cuadro normativo de áreas.',
      },
    ],
    imageUrl: './src/assets/images/etapa_diseno_1798609822055.jpg',
    imageAlt: 'Revisión de planos constructivos, metrados, presupuestos y cronograma en estudio técnico',
  },
  {
    index: '03',
    title: 'Ejecución de obra',
    sheetCode: 'LÁMINA C-03',
    durationLabel: 'Construcción controlada',
    summary:
      'Movilizamos equipo técnico, maquinaria y protocolos de seguridad SST para construir conforme al expediente, manteniendo reportes periódicos y control estricto de calidad.',
    outputs: [
      {
        label: 'Control diario de avance y ensayos de laboratorio',
        code: 'C-03.A',
        detail: 'Verificación de asentamiento (slump), probetas cilíndricas y resistencia del concreto.',
        imageUrl: './src/assets/images/entregable_ensayos_laboratorio_1798610062873.jpg',
        imageAlt: 'Ingeniera civil midiendo ensayo de cono de Abrams y probetas de concreto junto a mixer en obra',
        technicalNote: 'Ensayos de compresión f\'c a 7, 14 y 28 días con trazabilidad de lotes.',
      },
      {
        label: 'Supervisión de seguridad ocupacional en frente de obra',
        code: 'C-03.B',
        detail: 'Charlas de inicio, EPP completo, señalización perimetral y prevención SST.',
        imageUrl: './src/assets/images/entregable_seguridad_sst_1798610063594.jpg',
        imageAlt: 'Supervisora de seguridad dando charla SST a cuadrilla con casco y chaleco frente a andamios',
        technicalNote: 'Zonificación de izaje, barandas colectivas, líneas de vida y rutas seguras.',
      },
      {
        label: 'Valorizaciones transparentes por partida ejecutada',
        code: 'C-03.C',
        detail: 'Metrados verificados en campo y reportes visuales de avance real por nivel.',
        imageUrl: './src/assets/images/etapa_ejecucion_1798609822064.jpg',
        imageAlt: 'Ejecución activa de obra con concreto armado, encofrados, grúa torre y supervisión técnica',
        technicalNote: 'Cuadro de avance físico acumulado vs. programado por partida constructiva.',
      },
    ],
    imageUrl: './src/assets/images/etapa_ejecucion_1798609822064.jpg',
    imageAlt: 'Ejecución activa de obra con concreto armado, encofrados, grúa torre y control de calidad',
  },
  {
    index: '04',
    title: 'Entrega y cierre',
    sheetCode: 'LÁMINA A-04',
    durationLabel: 'Recepción final',
    summary:
      'Validamos cada sistema con pruebas operativas, entregamos planos replanteados (as-built) y acompañamos la recepción y liquidación técnica para asegurar continuidad.',
    outputs: [
      {
        label: 'Planos replanteados y dosier de calidad completo',
        code: 'A-04.A',
        detail: 'Documentación as-built consolidada y certificados de materiales instalados.',
        imageUrl: './src/assets/images/etapa_entrega_1798609824142.jpg',
        imageAlt: 'Entrega oficial de obra terminada y dosier técnico de cierre con el cliente',
        technicalNote: 'Elevación y plantas as-built contrastadas contra el expediente aprobado.',
      },
      {
        label: 'Pruebas de funcionamiento y conformidad técnica',
        code: 'A-04.B',
        detail: 'Protocolos hidráulicos, de presión y eléctricos en tableros y equipos.',
        imageUrl: './src/assets/images/entregable_pruebas_conformidad_1798610064060.jpg',
        imageAlt: 'Ingenieros verificando tableros eléctricos, bombas y manómetros en cuarto técnico terminado',
        technicalNote: 'Prueba hidrostática, balanceo de fases y verificación de parámetros nominales.',
      },
      {
        label: 'Acompañamiento en liquidación y garantías',
        code: 'A-04.C',
        detail: 'Revisión de acta de recepción, cierre administrativo y soporte post-entrega.',
        imageUrl: './src/assets/images/entregable_liquidacion_garantias_1798610063830.jpg',
        imageAlt: 'Reunión de entrega de carpeta de cierre, liquidación y garantías con clientes en sala moderna',
        technicalNote: 'Acta de conformidad, cronograma de mantenimiento preventivo y garantías.',
      },
    ],
    imageUrl: './src/assets/images/etapa_entrega_1798609824142.jpg',
    imageAlt: 'Entrega oficial de obra terminada y dosier técnico de cierre con el cliente',
  },
];

export const PILLARS = [
  {
    title: 'Rigor técnico y normativo',
    description:
      'Cada expediente y obra se ejecuta bajo los estándares del Reglamento Nacional de Edificaciones y normas sectoriales aplicables.',
  },
  {
    title: 'Cultura de seguridad en campo',
    description:
      'Protocolos preventivos de seguridad, señalización y equipamiento adecuado para proteger a cada colaborador y a la comunidad.',
  },
  {
    title: 'Transparencia presupuestal',
    description:
      'Presupuestos claros, metrados verificables y reportes directos que evitan sorpresas durante la ejecución del proyecto.',
  },
  {
    title: 'Compromiso con el plazo',
    description:
      'Planificación realista de hitos y coordinación continua con el cliente desde el primer plano hasta la entrega final.',
  },
];
