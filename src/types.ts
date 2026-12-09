export type Room = {
  id: number
  code: string
  name: string
  floor: 'Térreo' | 'Piso superior'
  capacity: number | null
  airConditioned: boolean
  bedDescription: string | null
  detailNotice: string
}

export type ReservationPayload = {
  fullName: string
  phone: string
  email?: string
  checkIn: string
  checkOut: string
  guests: number
  arrivalTime: string
  departureTime: string
  preferredRoomId: number
  wholeHouse: true
  notes?: string
}

export type ReservationReceipt = {
  id: number
  status: 'PENDENTE'
  message: string
}
