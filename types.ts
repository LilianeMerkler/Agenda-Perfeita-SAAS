
export enum BusinessType {
  SALON = 'Salão de Beleza',
  PETSHOP = 'Petshop',
  MEDICAL = 'Consultório Médico/Dentário',
  VET = 'Clínica Veterinária',
  BARBER = 'Barbearia',
  CLINIC = 'Clínica Geral',
  OTHER = 'Outro'
}

export type PlanType = 'Trial' | 'Pro' | 'Basic';

export interface BrandSettings {
  primaryColor: string;
  logoUrl?: string; // Base64 string for mock storage
  slogan?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface SmtpSettings {
  host: string;
  port: string;
  user: string;
  pass: string;
}

export interface BusinessUser {
  id: string;
  email: string;
  responsibleName: string;
  businessName: string;
  businessType: string;
  whatsappConsent: boolean;
  termsConsent: boolean;
  privacyConsent: boolean;
  onboardingCompleted?: boolean;
  planType: PlanType;
  trialStartDate: string; // ISO Date
  // Password Recovery
  resetToken?: string | null;
  resetTokenExpiry?: number | null; // Timestamp
  // Branding
  brandSettings?: BrandSettings;
  // Settings
  smtpSettings?: SmtpSettings;
}

export interface DeletedUser {
  originalId: string;
  email: string;
  deletedAt: string;
  reason: string;
}

export interface Service {
  id: string;
  userId: string; // Link to BusinessUser
  name: string;
  durationMinutes: number;
  price: number;
  description?: string;
}

export interface Professional {
  id: string;
  userId: string;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  available: boolean;
}

export interface Client {
  id: string;
  userId: string; // Link to BusinessUser (Owner)
  name: string;
  email: string;
  phone: string;
  birthday?: string; // YYYY-MM-DD
  registrationDate: string;
  totalAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  historyIds: string[]; // Array of Appointment IDs
}

export interface Appointment {
  id: string;
  userId: string; // Link to BusinessUser
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientBirthday?: string; // Optional input during booking
  clientWhatsappConsent: boolean; // Consentimento específico do cliente
  serviceId: string;
  serviceName: string;
  professionalId: string;
  professionalName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
  reminders: {
    reminder24hSent: boolean;
    reminder1hSent: boolean;
  };
  createdAt: string;
}

export interface SheetResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}