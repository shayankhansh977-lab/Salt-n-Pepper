export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'Starter' | 'Main' | 'Dessert' | 'Drink';
  image?: string;
}

export interface ReservationFormData {
  fullName: string;
  guests: number;
  date: string;
  time: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}