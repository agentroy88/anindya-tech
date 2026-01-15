
export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isPremium: boolean;
  purchasedProducts: string[];
}

export enum ResourceType {
  PYTHON = 'Python',
  JAVA = 'Java',
  SQL = 'SQL',
  REACT = 'React',
  ANDROID = 'Android',
  AI = 'AI/ML',
  WEB = 'Web Dev'
}

export interface Note {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  isLocked: boolean;
  downloadUrl: string;
  date: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: 'Prompt Bundle' | 'E-Book' | 'Template';
}

export type OrderStatus = 'PENDING' | 'PAID' | 'COMPLETED' | 'REJECTED';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  productTitle: string;
  amount: number;
  status: OrderStatus;
  screenshotUrl: string;
  date: string;
  notes?: string;
  transactionId?: string; // Admin can add this after verification
}

export interface AdminSettings {
  businessName: string;
  supportEmail: string;
  upiId: string;
  qrCodeUrl: string;
}
