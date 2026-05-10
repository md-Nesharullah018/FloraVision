import { Star } from "lucide-react";

const TestimonialCard = () => {
  return (
    <div className="glass p-6 rounded-3xl">

      <div className="flex items-center gap-4">

        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="user"
          className="w-14 h-14 rounded-full"
        />

        <div>

          <h3 className="font-semibold">
            Ronnie Hamill
          </h3>

          <div className="flex gap-1 mt-1">

            {[1,2,3,4,5].map((item) => (
              <Star
                key={item}
                className="w-4 h-4 fill-yellow-400 text-yellow-400"
              />
            ))}

          </div>

        </div>

      </div>

      <p className="text-white/60 mt-5">
        I can’t express how thrilled I am with my new
        natural plants! They bring vibrant energy.
      </p>

    </div>
  );
};

export default TestimonialCard;