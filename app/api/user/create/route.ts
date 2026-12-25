import prisma from "../../../../lib/prisma";
import { Prisma } from "@prisma/client";
import { hashPassword } from "../utilities";
import { NextResponse } from "next/server";
import { createUserSchema } from "../../../../common/user/types";

export async function POST(request: Request) {
  return await createUserHandler(request);
}

// function to create user in our database
async function createUserHandler(request: Request) {
  let errors: string[] = [];
  const { name, email, password } = createUserSchema.parse(
    await request.json()
  );
  if (password.length < 6) {
    errors.push("password length should be more than 6 characters");
    return NextResponse.json(
      { errors },
      {
        status: 500,
      }
    );
  }
  try {
    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashPassword(password),
      },
    });
    return NextResponse.json(
      { id: user.id, name: user.name, email: user.email },
      {
        status: 201,
      }
    );
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") {
        // unique constraint failed
        return NextResponse.json(
          { message: e.message },
          {
            status: 409,
          }
        );
      }
      return NextResponse.json(
        { message: e.message },
        {
          status: 400,
        }
      );
    }
  }
}
