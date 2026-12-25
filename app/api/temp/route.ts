import { NextResponse } from "next/server";

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

export async function GET(request: Request) {
  const rand = getRandomInt(10);
  const json = {
    number: rand,
  };

  return NextResponse.json(json);
}
