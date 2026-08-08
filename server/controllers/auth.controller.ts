import { NextResponse } from "next/server";
import { login, register } from "../services/auth.service";
import { getCurrentUserId } from "../utils/auth";
import { getUserProfile } from "../services/user.service";

export async function registerController(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.email || !body.password) {
      return NextResponse.json(
        {
          message: "Name, email and password are required",
        },
        { status: 400 }
      );
    }

    const user = await register(body);

    return NextResponse.json(user, {
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Register failed",
      },
      {
        status: 500,
      }
    );
  }
}

export async function loginController(request: Request) {
  try {
    const body = await request.json();

    if (!body.email || !body.password) {
      return NextResponse.json(
        {
          message: "Email and password are required",
        },
        {
          status: 400,
        }
      );
    }

    const result = await login(body);

    const response = NextResponse.json(
      {
        user: result.user,
      },
      {
        status: 200,
      }
    );

    response.cookies.set({
      name: "token",
      value: result.token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Login failed",
      },
      {
        status: 401,
      }
    );
  }
}

export async function getCurrentUserController(){

  try{

    const userId = await getCurrentUserId();


    if(!userId){

      return NextResponse.json(
        {
          message:"Unauthorized"
        },
        {
          status:401
        }
      );

    }


    const user = await getUserProfile(userId);


    if(!user){

      return NextResponse.json(
        {
          message:"User not found"
        },
        {
          status:404
        }
      );

    }


    return NextResponse.json({
      user
    });


  }catch(error){

    return NextResponse.json(
      {
        message:"Failed to get current user"
      },
      {
        status:500
      }
    );

  }

}