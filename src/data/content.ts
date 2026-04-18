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
    content: 'Korte update: [wat er speelt].\n\nDit komt waarschijnlijk door [oorzaak / context].\n\nIk ga nu [actie] en kom later met een update.'
  },
  {
    id: 'gen-probleem',
    category: 'algemeen',
    title: 'Probleem Melden',
    description: 'Iets aankaarten en hulp vragen.',
    content: 'Ik zie dat [probleem].\n\nDit gebeurt sinds [moment / verandering].\n\nKun jij even meekijken?'
  },
  {
    id: 'gen-actie',
    category: 'algemeen',
    title: 'Zelf actie nemen',
    description: 'Laten weten dat je het oppakt.',
    content: 'Ik zie dat [probleem].\n\nIk ga dit verder uitzoeken en laat het weten zodra ik meer weet.'
  },
  {
    id: 'gen-afronden',
    category: 'algemeen',
    title: 'Iets afronden',
    description: 'Bevestigen dat het klaar is.',
    content: 'Dit is opgelost.\n\nOorzaak was [kort uitleg].\n\nLaat me weten als jullie nog iets geks zien.'
  },
  {
    id: 'gen-vraag',
    category: 'algemeen',
    title: 'Vraag Stellen',
    description: 'Je interpretatie checken.',
    content: 'Even check: klopt het dat [jouw interpretatie]?'
  },
  {
    id: 'gen-onduidelijk',
    category: 'algemeen',
    title: 'Iets is onduidelijk',
    description: 'Verduidelijking vragen.',
    content: 'Ik snap dit nog niet helemaal.\n\nBedoel je dat [jouw interpretatie]?'
  },
  {
    id: 'gen-voorstel',
    category: 'algemeen',
    title: 'Iets voorstellen',
    description: 'Een idee pitchen.',
    content: 'Misschien kunnen we [voorstel].\n\nDan [voordeel / reden].\n\nWat vinden jullie?'
  },
  {
    id: 'gen-wachten',
    category: 'algemeen',
    title: 'Wachten op iemand',
    description: 'Status van afhankelijkheid.',
    content: 'Ik wacht nog op [persoon / input].\n\nZodra ik dat heb, ga ik verder.'
  },

  // IT / Dev
  {
    id: 'it-bug',
    category: 'it',
    title: 'Bug Gevonden',
    description: 'Concreet melden wat er misgaat.',
    content: 'Ik zie een issue met [feature / endpoint].\n\n[Wat er misgaat, concreet].\n\nIk ga dit verder debuggen.'
  },
  {
    id: 'it-bug-hulp',
    category: 'it',
    title: 'Bug + Hulpvraag',
    description: 'Error melden en hulp vragen.',
    content: 'Ik zie dat [endpoint / feature] faalt met [error].\n\nDit gebeurt sinds [deploy / wijziging].\n\nKun jij even meekijken?'
  },
  {
    id: 'it-debug',
    category: 'it',
    title: 'Debug Update',
    description: 'Tussentijdse bevindingen.',
    content: 'Kleine update: het lijkt te zitten in [onderdeel].\n\nIk check nu [volgende stap].'
  },
  {
    id: 'it-fix',
    category: 'it',
    title: 'Fix Toegepast',
    description: 'Laten weten dat het is opgelost.',
    content: 'Ik heb een fix gepusht voor [probleem].\n\nHet zat in [oorzaak].\n\nZou iemand dit kunnen verifiëren?'
  },
  {
    id: 'it-bezig',
    category: 'it',
    title: 'Nog bezig',
    description: 'Verwachting bijstellen.',
    content: 'Ik ben hier nog mee bezig.\n\nHet is iets complexer dan gedacht, ik geef later een update.'
  },
  {
    id: 'it-pr',
    category: 'it',
    title: 'PR / Code Review',
    description: 'Vragen om een review.',
    content: 'Ik heb een PR opengezet voor [wat het doet].\n\nZou iemand kunnen reviewen?'
  },
  {
    id: 'it-check',
    category: 'it',
    title: 'Twijfel / Check',
    description: 'Gedrag van systeem verifiëren.',
    content: 'Even check: is het de bedoeling dat [gedrag systeem]?'
  },
  {
    id: 'it-logica',
    category: 'it',
    title: 'Logisch Redeneren',
    description: 'Observaties en conclusie.',
    content: 'Wat ik zie:\n- [observatie 1]\n- [observatie 2]\n\nDus waarschijnlijk zit het in [conclusie].'
  },
  {
    id: 'it-blok',
    category: 'it',
    title: 'Blokkade',
    description: 'Wanneer je niet verder kunt.',
    content: 'Ik loop hier vast op [probleem].\n\nZonder [dependency / info] kan ik niet verder.'
  },
  {
    id: 'it-deploy',
    category: 'it',
    title: 'Deployment / Change',
    description: 'Livegang melden.',
    content: 'De change voor [feature] staat live.\n\nLaat even weten als er iets niet goed gaat.'
  },

  // Manager
  {
    id: 'mgr-status',
    category: 'manager',
    title: 'Status Update',
    description: 'Verwachtingen managen.',
    content: 'Kleine update: ik ben bezig met [taak].\n\nIk zit nu op [waar je bent].\n\nPlanning is om dit vandaag / morgen af te ronden.'
  },
  {
    id: 'mgr-tijd',
    category: 'manager',
    title: 'Duurt Langer',
    description: 'Eerlijk zijn over vertraging.',
    content: 'Dit kost iets meer tijd dan verwacht.\n\nHet zit vooral in [waar het ingewikkeld is].\n\nIk verwacht het af te hebben rond [moment].'
  },
  {
    id: 'mgr-aanpak',
    category: 'manager',
    title: 'Probleem + Aanpak',
    description: 'Probleem melden met plan.',
    content: 'Ik loop tegen [probleem] aan.\n\nIk ga dit oplossen door [jouw plan].\n\nIk geef later vandaag een update.'
  },
  {
    id: 'mgr-vast',
    category: 'manager',
    title: 'Je zit vast',
    description: 'Hulp vragen aan manager.',
    content: 'Ik kom hier niet goed doorheen.\n\nHet probleem zit in [kort uitleg].\n\nHeb jij suggesties hoe ik dit het beste kan aanpakken?'
  },
  {
    id: 'mgr-initiatief',
    category: 'manager',
    title: 'Zelf initiatief tonen',
    description: 'Verbetering voorstellen.',
    content: 'Ik zie dat [probleem / kans].\n\nIk denk dat we dit kunnen verbeteren door [idee].\n\nZal ik dit oppakken?'
  },
  {
    id: 'mgr-prio',
    category: 'manager',
    title: 'Prioriteit Check',
    description: 'Focus bepalen.',
    content: 'Even check: wat heeft nu prioriteit?\n[taak A] of [taak B]?\n\nDan focus ik daarop.'
  },
  {
    id: 'mgr-klaar',
    category: 'manager',
    title: 'Iets is afgerond',
    description: 'Resultaat melden.',
    content: 'Dit is klaar.\n\n[Eventueel 1 zin wat je hebt gedaan].\n\nLaat me weten als je nog feedback hebt.'
  },
  {
    id: 'mgr-verwachting',
    category: 'manager',
    title: 'Verwachting managen',
    description: 'Deadline niet gehaald.',
    content: 'Ik ga dit vandaag niet meer redden.\n\nIk pak het morgenochtend als eerste op.'
  },
  {
    id: 'mgr-reflectie',
    category: 'manager',
    title: 'Reflectie',
    description: 'Inzicht delen.',
    content: 'Wat me opviel tijdens dit werk:\n[kort inzicht]\n\nMisschien goed om dit mee te nemen voor de volgende keer.'
  },

  // Vastlopen
  {
    id: 'stuck-direct',
    category: 'vastlopen',
    title: 'Kort en Direct',
    description: 'Snel hulp vragen.',
    content: 'Ik loop vast op [probleem].\n\nHet zit vooral in [waar het misgaat].\n\nHeb jij een idee hoe ik dit het beste kan aanpakken?'
  },
  {
    id: 'stuck-context',
    category: 'vastlopen',
    title: 'Vastlopen met Context',
    description: 'Hulp vragen met wat je al geprobeerd hebt.',
    content: 'Ik loop vast op [probleem].\n\nWat ik al heb geprobeerd: [kort].\n\nHet lijkt te zitten in [jouw inschatting].\n\nHeb jij suggesties hoe ik verder kan?'
  },
  {
    id: 'stuck-initiatief',
    category: 'vastlopen',
    title: 'Vastlopen + Opties',
    description: 'Meedenken over de oplossing.',
    content: 'Ik loop vast op [probleem].\n\nIk denk dat het kan liggen aan [jouw idee], maar ik weet het niet zeker.\n\nIk kan [optie A] of [optie B] proberen.\n\nWat lijkt jou het beste?'
  },
  {
    id: 'stuck-blokkade',
    category: 'vastlopen',
    title: 'Echte Blokkade',
    description: 'Niet verder kunnen zonder hulp.',
    content: 'Ik kom hier niet doorheen.\n\nZonder [specifieke info / toegang] kan ik niet verder.\n\nKun jij hierbij helpen?'
  }
];