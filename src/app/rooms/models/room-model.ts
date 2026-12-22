export interface RoomModel {
  id : number;
  name : string;
  description : string;
  pricePerHour : number;
  available : boolean;
  image : string
}

export interface RoomWriteModel {
  name: string;
  description: string;
  pricePerMinutes: number;
  available: boolean;
  image: string;
}
