import {
    ShoppingBag,
    Heart,
  } from "lucide-react";
  
  const plants = [
    {
      id: 1,
      title: "Monstera Aura",
      price: 699,
      image:
        "https://images.unsplash.com/photo-1525498128493-380d1990a112?q=80&w=1600",
    },
  
    {
      id: 2,
      title: "Luxury Snake Plant",
      price: 599,
      image:
        "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?q=80&w=1600",
    },
  
    {
      id: 3,
      title: "Peace Lily White",
      price: 749,
      image:
        "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1600",
    },
  

  
    {
      id: 5,
      title: "Golden Pothos",
      price: 499,
      image:
        "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?q=80&w=1600",
    },
  
    {
      id: 6,
      title: "Indoor Palm",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1600",
    },
  
  
    {
      id: 9,
      title: "Dark Green Calathea",
      price: 849,
      image:
        "https://images.unsplash.com/photo-1463154545680-d59320fd685d?q=80&w=1600",
    },
  ]; 
  
  const TopSellingSection = ({
    handleAddToCart,
    searchTerm,
  }) => {

    const filteredPlants = plants.filter((plant) =>
      plant.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  
    return (
      <section
        id="plants"
        className="max-w-7xl mx-auto px-4 pt-24"
      >
  
        <div className="flex justify-center mb-14">
  
          <h2 className="border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full text-sm tracking-wide">
  
            Our Top Selling Plants
  
          </h2>
  
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  
          {filteredPlants.length > 0 ? (
  
            filteredPlants.map((plant) => (
  
              <div
                key={plant.id}
                className="bg-[#232D1F]/80 backdrop-blur-xl border border-white/10 rounded-[35px] overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 group"
              >
  
                <div className="relative overflow-hidden">
  
                  <img
                    src={plant.image}
                    alt={plant.title}
                    className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-700"
                  />
  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
  
                  <button className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-3 rounded-full hover:text-red-400 transition">
  
                    <Heart size={18} />
  
                  </button>
  
                  <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs">
  
                    Indoor Plant
  
                  </div>
  
                </div>
  
                <div className="p-6">
  
                  <div className="flex items-start justify-between gap-4">
  
                    <div>
  
                      <h3 className="text-2xl font-bold">
                        {plant.title}
                      </h3>
  
                      <p className="text-white/50 text-sm mt-3 leading-6">
  
                        Premium aesthetic indoor plant perfect
                        for modern homes and peaceful spaces.
  
                      </p>
  
                    </div>
  
                  </div>

                  <div className="flex items-center justify-between mt-8">
  
                    <div>
  
                      <p className="text-white/40 text-sm">
                        Price
                      </p>
  
                      <h4 className="text-2xl font-bold text-lime-300 mt-1">
  
                        ₹{plant.price}
  
                      </h4>
  
                    </div>
  
                    <button
                      onClick={() =>
                        handleAddToCart(plant)
                      }
                      className="bg-lime-400 text-black p-4 rounded-2xl hover:scale-110 transition duration-300"
                    >
  
                      <ShoppingBag size={20} />
  
                    </button>
  
                  </div>
  
                </div>
  
              </div>
  
            ))
  
          ) : (
  
            <div className="col-span-full text-center py-20">
  
              <h2 className="text-3xl font-bold text-white/70">
  
                No Plant Found 🌱
  
              </h2>
  
              <p className="text-white/40 mt-3">
  
                Try searching another plant name
  
              </p>
  
            </div>
  
          )}
  
        </div>
  
      </section>
    );
  };
  
  export default TopSellingSection;