import {
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "@/server/controllers/user.controller";


export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return updateUserController(request, id);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return getUserByIdController(id);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return deleteUserController(id);
}