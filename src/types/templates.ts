export interface Template {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'algemeen' | 'it' | 'manager' | 'vastlopen' | 'eigen';
  isCustom?: boolean;
  example?: Record<string, string>; // Nieuw: voorbeeldwaarden voor de placeholders
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}