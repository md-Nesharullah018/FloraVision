import { ShoppingBag } from "lucide-react";
import Button from "./Button";

const PlantCard = ({
  image,
  title,
  description,
  price,
}) => {
  return (
    <div className="glass rounded-[40px] p-8 hover:scale-[1.02] transition-all duration-300">

      <div className="grid md:grid-cols-2 gap-10 items-center">

        <img
          src={image}
          alt={title}
          className="w-full h-[300px] object-contain"
        />

        <div>

          <h2 className="text-4xl font-bold">
            {title}
          </h2>

          <p className="text-white/60 mt-5">
            {description}
          </p>

          <h3 className="text-3xl font-bold mt-6">
            Rs. {price}/-
          </h3>

          <div className="flex gap-4 mt-6">

            <Button>
              Explore
            </Button>

            <button className="border border-white/20 p-3 rounded-xl hover:bg-white hover:text-black transition">
              <ShoppingBag />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default PlantCard;