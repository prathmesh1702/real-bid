"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import createItemAction from "./actions";
import { createUploadUrlAction } from "./actions";

const CreatePage = () => {
  return (
    <main className="container mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-8">Post an item</h1>
      <form
        className="flex flex-col border p-4 rounded-xl space-y-4 max-w-lg"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget as HTMLFormElement;
          const formData = new FormData(form);
          const file = formData.get("file") as File;

          const uploadUrl = await createUploadUrlAction(file.name, file.type);

          await fetch(uploadUrl, {
            method: "PUT",
            headers: {
              "Content-Type": file.type,
            },
            body: file,
          });

          await createItemAction({
            name: formData.get("name") as string,
            startingPrice: Number(formData.get("startingPrice")),
            fileName: file.name,
          });
        }}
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
          name="startingPrice"
          type="number"
          placeholder="Where to start your auction at?"
        />
        <Input type="file" name="file" />

        <Button className="self-end" type="submit">
          Post Item
        </Button>
      </form>
    </main>
  );
};

export default CreatePage;
