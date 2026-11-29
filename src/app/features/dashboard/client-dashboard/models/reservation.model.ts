export interface Reservation {
  id: number;
  name: string;
  description: string | null;
  date: string;
  createdAt: string;
  status: 'PENDING' | 'CANCELLED' | 'CONFIRMED';
  clientId: number;
  serviceId: number;
}
