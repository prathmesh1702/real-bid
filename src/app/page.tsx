import { database } from "@/db/database";
import Image from "next/image";
import { getImageUrl } from "@/util/files";

const Homepage = async () => {
  const allItems = await database.query.item.findMany();

  return (
    <main className="container mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-8">Items for Sale</h1>

      <div className="grid grid-cols-4 gap-8 space-y-2">
        {allItems.map((itm) => (
          <div key={itm.id} className="border p-8 rounded-xl">
            <Image
              src={getImageUrl(itm.fileKey)}
              alt={itm.name}
              width={200}
              height={200}
            />
            <h2 className="text-xl font-bold">{itm.name}</h2>
            <p className="text-lg">Starting Price: {itm.startingPrice}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Homepage;
