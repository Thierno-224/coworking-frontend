export interface ReservationResponse {
  id : number,
  reference : string,
  startTime: string,
  endTime: string,
  status: string,
  totalPrice: number,
  roomName: string,
  username: string,
  imageRoom: string
}
