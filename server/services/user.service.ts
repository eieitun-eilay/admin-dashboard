import { prisma } from "@/lib/prisma";
import { hashPassword } from "../utils/password";


export async function getUsers() {
  return await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}


export async function getUserProfile(id:string){

 return prisma.user.findUnique({

   where:{
     id
   },

   select:{
     id:true,
     name:true,
     email:true,
     role:true,
   }

 });

}


export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role?: string;
}) {

  const hashedPassword = await hashPassword(data.password);

  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role ?? "User",
    },
  });
}


export async function updateUser(
  id: string,
  data: {
    name?: string;
    email?: string;
    role?: string;
  }
) {
  return await prisma.user.update({
    where: {
      id,
    },
    data,
  });
}


export async function deleteUser(id: string) {
  return await prisma.user.delete({
    where: {
      id,
    },
  });
}