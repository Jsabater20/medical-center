export interface IAppointment {
  id: number;
  date: string; // formato ISO o YYYY-MM-DD
  time: string; // formato HH:mm o similar
  userId: number;
  especialidad?: string;
  profesional?: string;
  status: 'active' | 'cancelled';
}
