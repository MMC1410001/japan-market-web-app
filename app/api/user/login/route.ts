import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import { hashPassword } from "../utilities";

export async function POST(request: Request) {
  return await loginUserHandler(request);
}
async function loginUserHandler(request: Request) {
  const req = await request.json();
  const { email, password } = req;
  if (!email || !password) {
    return NextResponse.json(
      { message: "invalid inputs" },
      {
        status: 400,
      }
    );
  }
  try {
    const user = await prisma.user.findUnique({
      where: { email: email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        image: true,
      },
    });
    if (user && user.password === hashPassword(password)) {
      // exclude password from json response
      return NextResponse.json(exclude(user, ["password"]), {
        status: 200,
      });
    } else {
      return NextResponse.json(
        { message: "invalid credentials" },
        {
          status: 401,
        }
      );
    }
  } catch (e) {
    throw new Error(e as any);
  }
}
// Function to exclude user password returned from prisma
function exclude(user: Record<string, any>, keys: string[]) {
  for (let key of keys) {
    delete user[key];
  }
  return user;
}
