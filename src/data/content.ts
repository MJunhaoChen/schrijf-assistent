import { Template, Principle } from '../types/templates';

export const principles: Principle[] = [
  {
    title: "Begin met het doel",
    description: "Wat moet de lezer snappen na deze tekst? Houd dit scherp.",
    icon: "Target"
  },
  {
    title: "Eén persoon",
    description: "Schrijf alsof je het uitlegt aan één specifieke collega.",
    icon: "User"
  },
  {
    title: "Volg de lijn",
    description: "Onderwerp -> Probleem -> Uitleg/Oplossing.",
    icon: "GitCommit"
  },
  {
    title: "Maak het concreet",
    description: "Vervang vage termen door feiten en acties.",
    icon: "Zap"
  },
  {
    title: "Lees als lezer",
    description: "Snap je dit zonder voorkennis? Laat het even liggen.",
    icon: "Eye"
  }
];

export const templates: Template[] = [
  // Algemeen
  {
    id: 'gen-update',
    category: 'algemeen',
    title: 'Korte Update',
    description: 'Snel laten weten wat de status is.',
    content: 'Korte update: [wat er speelt].\nDit komt waarschijnlijk door [oorzaak / context].\nIk ga nu [actie] en kom later met een update.'
  },
  {
    id: 'gen-probleem',
    category: 'algemeen',
    title: 'Probleem Melden',
    description: 'Iets aankaarten en hulp vragen.',
    content: 'Ik zie dat [probleem].\nDit gebeurt sinds [moment / verandering].\nKun jij even meekijken?'
  },
  {
    id: 'gen-vraag',
    category: 'algemeen',
    title: 'Vraag Stellen',
    description: 'Je interpretatie checken.',
    content: 'Even check: klopt het dat [jouw interpretatie]?'
  },
  // IT / Dev
  {
    id: 'it-bug',
    category: 'it',
    title: 'Bug Gevonden',
    description: 'Concreet melden wat er misgaat.',
    content: 'Ik zie een issue met [feature / endpoint].\n[Wat er misgaat, concreet].\nIk ga dit verder debuggen.'
  },
  {
    id: 'it-fix',
    category: 'it',
    title: 'Fix Toegepast',
    description: 'Laten weten dat het is opgelost.',
    content: 'Ik heb een fix gepusht voor [probleem].\nHet zat in [oorzaak].\nZou iemand dit kunnen verifiëren?'
  },
  {
    id: 'it-blok',
    category: 'it',
    title: 'Blokkade',
    description: 'Wanneer je niet verder kunt.',
    content: 'Ik loop hier vast op [probleem].\nZonder [dependency / info] kan ik niet verder.'
  },
  // Manager
  {
    id: 'mgr-status',
    category: 'manager',
    title: 'Status Update',
    description: 'Verwachtingen managen.',
    content: 'Kleine update: ik ben bezig met [taak].\nIk zit nu op [waar je bent].\nPlanning is om dit vandaag / morgen af te ronden.'
  },
  {
    id: 'mgr-tijd',
    category: 'manager',
    title: 'Duurt Langer',
    description: 'Eerlijk zijn over vertraging.',
    content: 'Dit kost iets meer tijd dan verwacht.\nHet zit vooral in [waar het ingewikkeld is].\nIk verwacht het af te hebben rond [moment].'
  },
  {
    id: 'mgr-prio',
    category: 'manager',
    title: 'Prioriteit Check',
    description: 'Focus bepalen.',
    content: 'Even check: wat heeft nu prioriteit?\n[taak A] of [taak B]?\nDan focus ik daarop.'
  },
  // Vastlopen
  {
    id: 'stuck-context',
    category: 'vastlopen',
    title: 'Vastlopen met Context',
    description: 'Hulp vragen met wat je al geprobeerd hebt.',
    content: 'Ik loop vast op [probleem].\nWat ik al heb geprobeerd: [kort].\nHet lijkt te zitten in [jouw inschatting].\nHeb jij suggesties hoe ik verder kan?'
  },
  {
    id: 'stuck-initiatief',
    category: 'vastlopen',
    title: 'Vastlopen + Opties',
    description: 'Meedenken over de oplossing.',
    content: 'Ik loop vast op [probleem].\nIk denk dat het kan liggen aan [jouw idee], maar ik weet het niet zeker.\nIk kan [optie A] of [optie B] proberen.\nWat lijkt jou het beste?'
  }
];