import {
  getCurrentUserController,
} from "@/server/controllers/auth.controller";


export async function GET(){

  return getCurrentUserController();

}