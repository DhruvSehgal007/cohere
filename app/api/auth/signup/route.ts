import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json({ success: false, message: "Public registration is closed." }, { status: 403 });
}
