export const STORAGE_KEYS = {
  CUSTOM_TEMPLATES: 'schrijf-assistent-custom',
  FAVORITES: 'schrijf-assistent-favs',
  SETTINGS: 'schrijf-assistent-settings',
  HISTORY: 'schrijf-assistent-history',
} as const;

export const DEFAULT_SETTINGS = {
  name: '',
  defaultGreeting: '',
  defaultClosing: '',
  theme: 'system',
} as const;

export const TOAST_MESSAGES = {
  TEMPLATE_DELETED: 'Template verwijderd',
  TEMPLATES_RESET: 'Alle eigen templates zijn verwijderd',
  HISTORY_CLEARED: 'Geschiedenis gewist',
  HISTORY_REUSED: 'Tekst opnieuw gekopieerd!',
} as const;
