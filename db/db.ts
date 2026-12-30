import databaseData from "@/db/db.json";

export interface Pet {
  petId: number;
  image: string;
  name: string;
  species: string;
  breed: string;
  gender: string;
  born: string;
  color: string;
  weight: number;
  altered: boolean;
  tags: {
    text: string;
    borderColor: string;
    backgroundColor: string;
    actionTag: boolean;
  }[];
  feedings: {
    type: string;
    amount: string;
    time: string[];
    comments: string;
  }[];
  meds: {
    type: string;
    amount: string;
    time: string[];
    comments: string;
  }[];
}

export interface Reservation {
  reservationId: number;
  petIds: number[];
  resStartDate: string;
  resStartTime: string;
  resEndDate: string;
  resEndTime: string;
  resStatus: string;
  kennelId: number;
  checkInDate: string;
  checkInTime: string;
  checkOutDate: string;
  checkOutTime: string;
}

export interface Database {
  facility: {
    areas: string[];
    kennels: {
      kennelId: number;
      name: string;
      area: string;
    }[];
  };
  pets: Pet[];
  reservations: Reservation[];
}

export function getDatabase(): Database {
  return databaseData;
}
