const Footer = () => {
    return (
      <footer className="border-t border-white/10 py-16">
  
        <div className="max-w-6xl mx-auto px-4">
  
          <div className="grid md:grid-cols-4 gap-10">

            <div>
  
              <div className="flex items-center gap-2">
  
                <div className="w-7 h-7 bg-lime-400 rounded-full"></div>
  
                <h2 className="font-bold text-lg">
                  FloraVision.
                </h2>
  
              </div>
  
              <p className="text-white/50 text-sm mt-5 leading-6">
                Earth Exhale symbolizes the purity and vitality
                of Earth’s natural environment.
              </p>

              <div className="flex gap-5 mt-8 text-sm">
  
                <span>FB</span>
  
                <span>TW</span>
  
                <span>LI</span>
  
              </div>
  
            </div>
  
            <div>
  
              <h3 className="font-semibold mb-5">
                Quick Link’s
              </h3>
  
              <div className="space-y-3 text-sm text-white/50">
  
                <p>Home</p>
  
                <p>Type Of plant</p>
  
                <p>Contact</p>
  
                <p>Privacy</p>
  
              </div>
  
            </div>
  
            <div className="md:col-span-2">
  
              <h3 className="font-semibold mb-5">
                For Every Update.
              </h3>
  
              <div className="flex">
  
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="bg-[#232D1F] border border-white/10 px-4 py-3 rounded-l-xl outline-none w-full"
                />
  
                <button className="bg-white text-black px-6 rounded-r-xl text-sm font-semibold">
                  SUBSCRIBE
                </button>
  
              </div>
  
            </div>
  
          </div>
  
          <div className="text-center text-white/40 text-sm mt-16">
  
            FloraVision all right reserved
  
          </div>
  
        </div>
  
      </footer>
    );
  };
  
  export default Footer;