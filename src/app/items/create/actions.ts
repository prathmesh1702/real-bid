"use server";

import { auth } from "@/auth";
import { database } from "@/db/database";
import { item } from "@/db/schema";
import { redirect } from "next/navigation";

const createItemAction = async (formData: FormData) => {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const user = session.user;

  if (!user || !user.id) {
    throw new Error("Unauthorized");
  }

  await database.insert(item).values({
    name: formData.get("name") as string,
    startingPrice: Number(formData.get("startPrice")),
    userId: user.id,
  });

  redirect("/");
};

export default createItemAction;
