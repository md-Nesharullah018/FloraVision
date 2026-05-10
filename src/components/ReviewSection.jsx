const reviews = [
    {
      id: 1,
      name: "Shreya",
      review:
        "Just got my first plant and absolutely love how calm and beautiful it feels.",
      image:
        "https://randomuser.me/api/portraits/women/12.jpg",
    },
  
    {
      id: 2,
      name: "Lula Rolfson",
      review:
        "Plants arrived in perfect condition and look amazing in my room setup.",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
    },
  
    {
      id: 3,
      name: "Carol Huels",
      review:
        "The packaging was beautiful and the quality exceeded expectations.",
      image:
        "https://randomuser.me/api/portraits/women/20.jpg",
    },
  ];
  
  const ReviewSection = () => {
    return (
      <section className="max-w-6xl mx-auto px-4 pt-24">
  
        <div className="flex justify-center mb-12">
  
          <h2 className="border border-white/20 px-4 py-1 rounded-md text-sm">
            Customer Review
          </h2>
  
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
  
          <div className="absolute left-1/2 -top-10 -translate-x-1/2 z-20">
  
            <div className="w-24 h-24 rounded-full bg-[#3A3A3A]/70 backdrop-blur-md border border-white/10 flex items-center justify-center">
  
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="w-16 h-16 rounded-full"
              />
  
            </div>
  
          </div>
  
          {reviews.map((item) => (
  
            <div
              key={item.id}
              className="bg-[#232D1F] rounded-[28px] p-6 pt-12"
            >
  
              <div className="flex items-center gap-3">
  
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 rounded-full"
                />
  
                <h3 className="text-sm font-semibold">
                  {item.name}
                </h3>
  
              </div>
  
              <p className="text-white/50 text-sm leading-6 mt-5">
                {item.review}
              </p>
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  };
  
  export default ReviewSection;