import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const greeting = "Hello World!!";
  const json = {
    greeting,
  };

  return NextResponse.json(json);
}
