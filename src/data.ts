import type { Room } from './types'

export const initialRooms: Room[] = [
  {
    id: 1,
    code: 'terreo-ar',
    name: 'Quarto térreo com ar-condicionado',
    floor: 'Térreo',
    capacity: 6,
    airConditioned: true,
    bedDescription: '1 cama de casal, 1 colchão de casal e 1 beliche',
    detailNotice: 'A única acomodação com configuração e capacidade já informadas.',
  },
  {
    id: 2,
    code: 'terreo-2',
    name: 'Quarto térreo 2',
    floor: 'Térreo',
    capacity: null,
    airConditioned: false,
    bedDescription: null,
    detailNotice: 'Capacidade e configuração das camas a confirmar com o anfitrião.',
  },
  ...[1, 2, 3, 4].map((number): Room => ({
    id: number + 2,
    code: `superior-${number}`,
    name: `Quarto superior ${number}`,
    floor: 'Piso superior',
    capacity: null,
    airConditioned: false,
    bedDescription: null,
    detailNotice: 'Capacidade e configuração das camas a confirmar com o anfitrião.',
  })),
]
