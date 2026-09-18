import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Shop from "./components/Shop";
import WhyUs from "./components/WhyUs";
import Reviews from "./components/Reviews";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [order, setOrder] = useState(null);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: item.quantity + 1,
            }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
              ...item,
              quantity: item.quantity - 1,
            }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckout(true);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleOrderPlaced = (orderData) => {
    setOrder(orderData);
    setCart([]);
    setIsCheckout(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ORDER SUCCESS
  if (order) {
    return (
      <OrderSuccess
        order={order}
        onContinue={() => {
          setOrder(null);
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}
      />
    );
  }

  // CHECKOUT
  if (isCheckout) {
    return (
      <Checkout
        cart={cart}
        onBack={() => setIsCheckout(false)}
        onOrderPlaced={handleOrderPlaced}
      />
    );
  }

  // MAIN WEBSITE
  return (
    <div className="min-h-screen bg-[#f5f1e8] text-black">

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <Marquee />
        <Shop onAddToCart={addToCart} />
        <WhyUs />
        <Reviews />
      </main>

      <Footer />
      <Cart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

    </div>
  );
}

export default App;