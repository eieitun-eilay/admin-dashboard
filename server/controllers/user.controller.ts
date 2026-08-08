import { NextResponse } from "next/server";
import {
  createUser,
  getUsers,
  getUserProfile,
  updateUser,
  deleteUser,
} from "../services/user.service";
import { getCurrentUserId } from "../utils/auth";

export async function getUsersController() {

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


  const users = await getUsers();


  return NextResponse.json(users);

}

export async function createUserController(request: Request) {
  try {
    const body = await request.json();

    // Validation
    if (!body.name || !body.email) {
      return NextResponse.json(
        {
          message: "Name and email are required",
        },
        {
          status: 400,
        }
      );
    }

    const user = await createUser(body);

    return NextResponse.json(user, {
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to create user",
      },
      {
        status: 500,
      }
    );
  }
}

export async function updateUserController(request: Request, id: string) {
  try {
    const body = await request.json();

    if (!body.name && !body.email && !body.role) {
      return NextResponse.json(
        {
          message: "At least one of name, email, or role is required",
        },
        {
          status: 400,
        }
      );
    }

    const user = await updateUser(id, body);

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to update user",
      },
      {
        status: 500,
      }
    );
  }
}

export async function getUserByIdController(id: string) {
  try {
    const user = await getUserProfile(id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Update User Error:", error);

  return NextResponse.json(
    {
      message: "Failed to update user",
      error: error instanceof Error ? error.message : String(error),
    },
    {
      status: 500,
    }
  );
  }
}

export async function deleteUserController(id: string) {
  try {
    await deleteUser(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to delete user",
      },
      {
        status: 500,
      }
    );
  }
}

