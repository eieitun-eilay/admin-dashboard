import {
  createUserController,
  getUsersController,
} from "@/server/controllers/user.controller";

export async function GET() {
  return getUsersController();
}

export async function POST(request: Request) {
  return createUserController(request);
}