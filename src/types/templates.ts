export interface Template {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'algemeen' | 'it' | 'manager' | 'vastlopen' | 'eigen';
  isCustom?: boolean;
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}