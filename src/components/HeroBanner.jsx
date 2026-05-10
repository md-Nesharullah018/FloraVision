
import Button from "./Button";

const HeroBanner = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >

      <img
        src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600"
        alt="Aesthetic Plant"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />


      <div className="absolute inset-0 bg-black/65"></div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">

              <div className="w-2 h-2 bg-lime-400 rounded-full"></div>

              <span className="text-sm text-white/80 tracking-wide">
                Nature’s Pure Breath
              </span>

            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">

              Bring Nature
              <br />

              Into Your
              <br />

              Modern Space

            </h1>

            <p className="text-white/65 mt-7 text-lg leading-8 max-w-xl">

              Discover aesthetic indoor plants that transform your
              room into a peaceful and refreshing environment with
              modern natural vibes.

            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Button>
                Shop Now
              </Button>

              <Button outline>
                Explore More
              </Button>

            </div>

            <div className="flex gap-10 mt-14 flex-wrap">

              <div>

                <h2 className="text-3xl font-bold">
                  120+
                </h2>

                <p className="text-white/50 text-sm mt-1">
                  Premium Plants
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  98%
                </h2>

                <p className="text-white/50 text-sm mt-1">
                  Happy Customers
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  24/7
                </h2>

                <p className="text-white/50 text-sm mt-1">
                  Plant Support
                </p>

              </div>

            </div>

          </div>

          <div className="flex justify-center lg:justify-end">

            <div className="bg-[#232D1F]/70 backdrop-blur-2xl border border-white/10 rounded-[40px] p-6 w-[340px] hover:scale-105 transition duration-500 shadow-2xl">

              <div className="overflow-hidden rounded-[30px]">

                <img
                  src="https://images.unsplash.com/photo-1512428813834-c702c7702b78?q=80&w=800"
                  alt="Indoor Plant"
                  className="w-full h-[360px] object-cover hover:scale-110 transition duration-700"
                />

              </div>

              <div className="mt-6">

                <p className="text-lime-300 text-sm tracking-wide uppercase">
                  Indoor Plant
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  Monstera Deliciosa
                </h2>

                <p className="text-white/50 text-sm mt-4 leading-6">

                  A premium aesthetic plant perfect for modern
                  interiors and calming spaces.

                </p>

                <div className="flex items-center justify-between mt-8">

                  <div>

                    <p className="text-white/40 text-sm">
                      Starting From
                    </p>

                    <h3 className="text-2xl font-bold mt-1">
                      ₹499
                    </h3>

                  </div>

                  <Button>
                    Buy Now
                  </Button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default HeroBanner;