import {
    ArrowLeft,
    ArrowRight,
    Leaf,
  } from "lucide-react";
  
  const BestPlantSection = () => {
    return (
      <section
        id="best"
        className="max-w-7xl mx-auto px-4 pt-28 pb-28 overflow-hidden"
      >
  
        <div className="flex justify-center mb-16">
  
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-2 rounded-full flex items-center gap-2">
  
            <Leaf size={14} className="text-lime-300" />
  
            <span className="text-sm tracking-wide text-white/80">
              Our Best O₂ Plants
            </span>
  
          </div>
  
        </div>

        <div className="relative bg-[#232D1F]/80 border border-white/10 backdrop-blur-2xl rounded-[45px] overflow-hidden shadow-2xl">
  
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-lime-400/10 blur-[120px] rounded-full"></div>
  
          <div className="grid lg:grid-cols-2 items-center gap-10 relative z-10">
  
            <div className="relative h-full">
  
              <img
                src="https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?q=80&w=1200"
                alt="Aesthetic Plant"
                className="w-full h-full object-cover lg:min-h-[650px] hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
  
              <div className="absolute bottom-8 left-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-5 max-w-[280px]">
  
                <p className="text-lime-300 text-sm uppercase tracking-widest">
                  Premium Plant
                </p>
  
                <h3 className="text-2xl font-bold mt-2">
                  Monstera Oxygen
                </h3>
  
                <p className="text-white/60 text-sm mt-3 leading-6">
  
                  Naturally purifies air and creates a calm,
                  refreshing indoor atmosphere.
  
                </p>
  
              </div>
  
            </div>
  
            <div className="p-8 lg:p-14">
  
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
  
                <div className="w-2 h-2 bg-lime-300 rounded-full"></div>
  
                <span className="text-sm text-white/70">
                  Best Indoor Collection
                </span>
  
              </div>

              <h2 className="text-4xl md:text-5xl font-black leading-tight">
  
                Small Plants
                <br />
  
                Big Freshness
                <br />
  
                Better Living
  
              </h2>
  
              <p className="text-white/60 mt-8 leading-8 text-base max-w-xl">
  
                Our premium O₂ plants are carefully selected
                to improve indoor air quality while adding a
                modern aesthetic vibe to your home or office.
  
              </p>
  
              <p className="text-white/40 mt-5 leading-8 text-sm max-w-xl">
  
                From Monstera to Snake Plants, every plant
                is healthy, stylish, and perfect for creating
                peaceful and luxurious interiors.
  
              </p>
  
              <div className="grid sm:grid-cols-2 gap-5 mt-10">
  
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
  
                  <h3 className="text-2xl font-bold text-lime-300">
                    99%
                  </h3>
  
                  <p className="text-white/50 mt-2 text-sm">
                    Air Purification Efficiency
                  </p>
  
                </div>
  
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
  
                  <h3 className="text-2xl font-bold text-lime-300">
                    24/7
                  </h3>
  
                  <p className="text-white/50 mt-2 text-sm">
                    Natural Oxygen Support
                  </p>
  
                </div>
  
              </div>
  

              <div className="flex flex-wrap items-center gap-5 mt-12">
  
                <button className="bg-lime-400 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-lg">
  
                  Explore Collection
  
                </button>
  
                <div className="flex items-center gap-3">
  
                  <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
  
                    <ArrowLeft size={18} />
  
                  </button>
  
                  <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-lime-400 hover:text-black transition">
  
                    <ArrowRight size={18} />
  
                  </button>
  
                </div>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
  
        <div className="flex justify-center gap-3 mt-10">
  
          <div className="w-3 h-3 rounded-full bg-lime-300"></div>
  
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
  
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
  
        </div>
  
      </section>
    );
  };
  
  export default BestPlantSection;