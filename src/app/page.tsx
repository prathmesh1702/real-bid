import { database } from "@/db/database";
import { bids as bidsSchema, item } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { revalidatePath } from "next/cache";
import SignIn from "@/components/sign-in";
import { auth } from "@/auth";
import { SignOut } from "@/components/sign-out";

const Homepage = async () => {
  const session = await auth();

  const allItems = await database.query.item.findMany();

  if (!session) return null;

  const user = session.user;

  if (!user) return null;

  return (
    <main className="container mx-auto py-12">
      {session ? <SignOut /> : <SignIn />}
      <form
        action={async (formData: FormData) => {
          "use server";
          await database.insert(item).values({
            name: formData.get("name") as string,
            userId: session?.user?.id!,
          });
          revalidatePath("/");
        }}
      >
        <Input name="name" placeholder="Name your item" />
        <Button type="submit">Post Item</Button>
      </form>

      {allItems.map((itm) => (
        <div key={itm.id}>{itm.name}</div>
      ))}
    </main>
  );
};

export default Homepage;
