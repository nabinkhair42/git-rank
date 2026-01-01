import { NextRequest, NextResponse } from "next/server"
import { searchUserByName } from "@/lib/github"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params
  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 })
  }

  const users = await searchUserByName(username)
  if (users.length === 0) {
    return NextResponse.json({ error: "No users found" }, { status: 404 })
  }

  return NextResponse.json({ users })
}
