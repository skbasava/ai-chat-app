import { NextResponse } from 'next/server'

export const runtime = 'edge'

export async function POST(req: Request) {
  return NextResponse.json(
    { message: 'WebSocket is used for chat. Please connect via WebSocket instead.' },
    { status: 400 }
  )
}
