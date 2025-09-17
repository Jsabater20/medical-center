export interface IUser {
  id: number;
  name: string;
  email: string;
  birthdate: string; 
  nroDni: string;
  credentials_Id: number;
  telefono?: string;
  obraSocial?: string;
  especialidad?: 'Cardiologo' | 'Traumatologo' | 'Neumonologo' | 'Psicologo' | 'Kinesiologo' | 'Nutricionista';
  sesiones?: number; // Solo para Kinesiologo
}
