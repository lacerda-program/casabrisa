import type { ReservationPayload, ReservationReceipt, Room } from '../types'

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string }
    return body.message ?? 'Não foi possível concluir a solicitação.'
  } catch {
    return 'Não foi possível concluir a solicitação. Tente novamente.'
  }
}

export async function fetchRooms(): Promise<Room[]> {
  const response = await fetch('/api/rooms', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as Room[]
}

export async function createReservation(payload: ReservationPayload, idempotencyKey: string): Promise<ReservationReceipt> {
  const response = await fetch('/api/reservations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(payload),
  })
  if (!response.ok) throw new Error(await readError(response))
  return (await response.json()) as ReservationReceipt
}
