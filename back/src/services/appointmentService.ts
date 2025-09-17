import type { IAppointment } from '../interfaces/IAppointment.js';



const appointments: IAppointment[] = [

];


const appointmentService = {
  getAll: (): IAppointment[] => appointments,
  getById: (id: number): IAppointment | undefined => appointments.find(a => a.id === id),


  createAppointment: (data: Omit<IAppointment, 'id'>): IAppointment => {
    if (!data.userId) throw new Error('El turno debe tener un userId');
    if (!data.date || !data.time) throw new Error('El turno debe tener fecha y hora');
  
    const now = new Date();
    const turnoDate = new Date(`${data.date}T${data.time}`);
    if (turnoDate < now) throw new Error('No se puede agendar un turno en el pasado');
    
    const [hourStr, minuteStr] = data.time.split(':');
    const hour = Number(hourStr);
    const minute = Number(minuteStr);
    if (
      hourStr === undefined || minuteStr === undefined ||
      isNaN(hour) || isNaN(minute) ||
      hour < 8 || (hour === 18 && minute > 0) || hour > 18
    ) {
      throw new Error('El turno debe ser entre las 08:00 y las 18:00');
    }
    
    const validStatus = ['pending', 'confirmed', 'cancelled'];
    if (data.status && !validStatus.includes(data.status)) throw new Error('Estado de turno inválido');
    
    const overlap = appointments.some(a => a.userId === data.userId && a.date === data.date && a.time === data.time && a.status !== 'cancelled');
    if (overlap) throw new Error('Ya existe un turno para este usuario en ese horario');
    const newAppointment: IAppointment = {
      ...data,
      status: data.status || 'pending',
      id: appointments.length ? Math.max(...appointments.map(a => a.id)) + 1 : 1,
    };
    appointments.push(newAppointment);
    return newAppointment;
  },

  
  cancelAppointment: (id: number): IAppointment | undefined => {
    const appointment = appointments.find(a => a.id === id);
    if (appointment) {
      appointment.status = 'cancelled';
    }
    return appointment;
  },

  deleteAppointment: (id: number): boolean => {
    const idx = appointments.findIndex(a => a.id === id);
    if (idx !== -1) {
      appointments.splice(idx, 1);
      return true;
    }
    return false;
  },


  updateAppointment: (id: number, updates: Partial<Omit<IAppointment, 'id' | 'userId'>>): IAppointment | undefined => {
    const appointment = appointments.find(a => a.id === id);
    if (!appointment) return undefined;
    
    if (updates.date) appointment.date = updates.date;
    if (updates.time) appointment.time = updates.time;
    if (updates.status) appointment.status = updates.status;
    return appointment;
  },

  
  getByUserId: (userId: number): IAppointment[] => appointments.filter(a => a.userId === userId),

  
  isValidStatus: (status: string): boolean => ['pending', 'confirmed', 'cancelled'].includes(status),
};

export { appointmentService };
