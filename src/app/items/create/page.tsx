import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import createItemAction from "./actions";

const CreatePage = async () => {
  return (
    <main className="container mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-8">Post an item</h1>
      <form
        className="flex flex-col border p-4 rounded-xl space-y-4 max-w-lg"
        action={createItemAction}
      >
        <Input
          className="max-w-lg"
          required
          name="name"
          placeholder="Name your item"
        />
        <Input
          className="max-w-lg"
          required
          name="startPrice"
          type="number"
          placeholder="Where to start your auction at?"
        />
        <Button className="self-end" type="submit">
          Post Item
        </Button>
      </form>
    </main>
  );
};

export default CreatePage;
