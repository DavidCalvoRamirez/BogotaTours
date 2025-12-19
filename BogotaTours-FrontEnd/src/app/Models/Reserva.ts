export interface Reserva {
  nombre: string;
  correo: string;
  fechaReserva: string | null;
  cantPersonas: number;
  idTour: number;
  nombreTour?: string; 
}