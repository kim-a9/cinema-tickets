export class PaymentConfirmEvent {
  saleId: string;
  reservationId: string;
  movie: {
    id: string;
    movie: string;
    room: number;
    dateAndTime: Date;
  };
}
