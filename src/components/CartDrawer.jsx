import { X, Trash2 } from "lucide-react";

const CartDrawer = ({
  cartOpen,
  setCartOpen,
  cartItems,
  handleRemove,
}) => {

  const total = cartItems.reduce(
    (acc, item) => acc + item.price,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 h-full w-[350px] bg-[#232D1F] border-l border-white/10 z-[100] transform transition-all duration-300 ${
        cartOpen
          ? "translate-x-0"
          : "translate-x-full"
      }`}
    >

      <div className="flex items-center justify-between p-5 border-b border-white/10">

        <h2 className="text-xl font-semibold">
          Shopping Cart
        </h2>

        <button
          onClick={() => setCartOpen(false)}
        >

          <X />

        </button>

      </div>

      <div className="p-5 space-y-4 overflow-y-auto h-[75vh]">

        {cartItems.length > 0 ? (

          cartItems.map((item, index) => (

            <div
              key={index}
              className="bg-[#1B2316] rounded-2xl p-4 flex gap-4"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              <div className="flex-1">

                <h3 className="font-medium">
                  {item.title}
                </h3>

                <p className="text-lime-300 mt-1">
                  Rs. {item.price}/-
                </p>

              </div>

              <button
                onClick={() =>
                  handleRemove(item.id)
                }
                className="hover:text-red-400 transition"
              >

                <Trash2 size={18} />

              </button>

            </div>

          ))

        ) : (

          <div className="text-center text-white/50 mt-20">

            Cart Is Empty 🛒

          </div>

        )}

      </div>

      <div className="absolute bottom-0 left-0 w-full border-t border-white/10 p-5 bg-[#232D1F]">

        <div className="flex items-center justify-between mb-4">

          <span>Total</span>

          <span className="font-bold text-lime-300">
            Rs. {total}/-
          </span>

        </div>

        <button className="w-full bg-lime-400 text-black py-3 rounded-xl font-semibold hover:opacity-90 transition">

          Checkout

        </button>

      </div>

    </div>
  );
};

export default CartDrawer;