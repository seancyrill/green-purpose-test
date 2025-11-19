import { NextRequest, NextResponse } from "next/server"
import { prisma } from "../../../db"
import { MessageCreateInput } from "../../../generated/prisma/models"

export async function POST(req: NextRequest) {
  const { text }: MessageCreateInput = await req.json()

  if (!text) {
    return NextResponse.json({ error: "Text message missing" }, { status: 400 })
  }

  if (!text.length) {
    return NextResponse.json({ error: "Message is empty" }, { status: 400 })
  }

  try {
    const data = await prisma.message.create({
      data: { text },
    })

    if (!data) {
      return NextResponse.json({ error: "No row created" }, { status: 404 })
    }

    const success = generateSuccessMessage()

    console.log({ success, data })

    return NextResponse.json({ success, data }, { status: 201 })
  } catch (error) {
    console.error(error)

    return NextResponse.json(error, { status: 500 })
  }
}

export async function GET() {
  try {
    const data = await prisma.message.findMany()

    if (!data.length) {
      return NextResponse.json({ error: "No message saved" }, { status: 404 })
    }

    const success = generateSuccessMessage()

    console.log({ success, data })
    return NextResponse.json({ success, data }, { status: 200 })
  } catch (error) {
    console.error(error)

    return NextResponse.json(error, { status: 500 })
  }
}

// just some cheeky messages
function generateSuccessMessage() {
  const messages = [
    "Hope you like it Mr. Christian!",
    "Just as you requested sire.",
    "Thank you for letting me cook.",
  ]

  const message = messages[Math.floor(Math.random() * messages.length)]

  return message
}
