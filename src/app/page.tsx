import { database } from "@/db/database";

const Homepage = async () => {
  const allItems = await database.query.item.findMany();

  return (
    <main className="container mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-bold mb-8">Items for Sale</h1>

      <div className="grid grid-cols-4 gap-8">
        {allItems.map((itm) => (
          <div key={itm.id} className="border p-8 rounded-xl">
            {itm.name}
            Starting Price: {itm.startingPrice}
          </div>
        ))}
      </div>
    </main>
  );
};

export default Homepage;
