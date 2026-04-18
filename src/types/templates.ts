export interface Template {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'algemeen' | 'it' | 'manager' | 'vastlopen';
}

export interface Principle {
  title: string;
  description: string;
  icon: string;
}