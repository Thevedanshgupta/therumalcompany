import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

function Checkout({ cart, onBack, onOrderPlaced }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    hostel: "",
    roomNumber: "",
    college: "Lovely Professional University",
    campus: "Phagwara, Punjab",
    pincode: "144411",
    payment: "Cash on Delivery",
  });

  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.hostel.trim()) {
      newErrors.hostel = "Please enter your hostel.";
    }

    if (!formData.roomNumber.trim()) {
      newErrors.roomNumber = "Please enter your room number.";
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  if (!validate()) {
    return;
  }

  try {
    const orderData = {
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,

      hostel: formData.hostel,
      roomNumber: formData.roomNumber,
      college: formData.college,
      campus: formData.campus,
      pincode: formData.pincode,

      paymentMethod: formData.payment,

      items: cart.map((item) => ({
        productId: item.id,
        productName: item.name,
        price: item.price,
        quantity: item.quantity,
      })),

      totalAmount: subtotal,

      status: "Placed",

      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(
      collection(db, "orders"),
      orderData
    );

    console.log("Order saved:", docRef.id);

    onOrderPlaced({
      ...formData,
      items: cart,
      totalAmount: subtotal,
      orderId: docRef.id,
    });

  } catch (error) {
    console.error("Error placing order:", error);

    alert(
      "Something went wrong while placing your order. Please try again."
    );
  }
};
  return (
    <div className="min-h-screen bg-[#f5f1e8] px-6 py-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <button
            onClick={onBack}
            className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-bold transition hover:bg-black hover:text-white"
          >
            ← BACK TO CART
          </button>

          <p className="text-lg font-black tracking-tight">
            THE RUMAL CO<span className="text-xs">®</span>
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Form */}
          <div className="rounded-[2rem] bg-white p-6 shadow-sm md:p-10">

            <div className="mb-10">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-black/40">
                CAMPUS DELIVERY
              </p>

              <h1 className="text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl">
                WHERE SHOULD
                <br />
                WE DROP IT?
              </h1>

              <p className="mt-4 text-sm text-black/50">
                Enter your LPU hostel details and we'll know exactly
                where your Rumal needs to go.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Personal Details */}
              <div>
                <p className="mb-5 text-xs font-black uppercase tracking-[0.2em]">
                  YOUR DETAILS
                </p>

                <div className="grid gap-5 md:grid-cols-2">

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength="10"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Hostel Details */}
              <div className="mt-10 border-t border-black/10 pt-10">

                <div className="mb-5">
                  <p className="text-xs font-black uppercase tracking-[0.2em]">
                    DELIVERY DETAILS
                  </p>

                  <p className="mt-2 text-xs text-black/40">
                    Currently available for LPU campus delivery.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Hostel / Residence
                    </label>

                    <input
                      type="text"
                      name="hostel"
                      value={formData.hostel}
                      onChange={handleChange}
                      placeholder="e.g. BH-5"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.hostel && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.hostel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Room Number
                    </label>

                    <input
                      type="text"
                      name="roomNumber"
                      value={formData.roomNumber}
                      onChange={handleChange}
                      placeholder="e.g. 312"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.roomNumber && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.roomNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      College / University
                    </label>

                    <input
                      type="text"
                      name="college"
                      value={formData.college}
                      readOnly
                      className="w-full cursor-not-allowed rounded-xl border border-black/10 bg-gray-100 px-4 py-3.5 text-sm text-black/60 outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Campus
                    </label>

                    <input
                      type="text"
                      name="campus"
                      value={formData.campus}
                      readOnly
                      className="w-full cursor-not-allowed rounded-xl border border-black/10 bg-gray-100 px-4 py-3.5 text-sm text-black/60 outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      maxLength="6"
                      className="w-full rounded-xl border border-black/10 bg-[#f5f1e8] px-4 py-3.5 text-sm outline-none transition focus:border-black"
                    />

                    {errors.pincode && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.pincode}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Payment */}
              <div className="mt-10 border-t border-black/10 pt-10">

                <p className="mb-5 text-xs font-black uppercase tracking-[0.2em]">
                  PAYMENT METHOD
                </p>

                <div className="grid gap-3 md:grid-cols-2">

                  <label
                    className={`cursor-pointer rounded-2xl border p-4 transition ${
                      formData.payment === "Cash on Delivery"
                        ? "border-black bg-black text-white"
                        : "border-black/10 bg-[#f5f1e8]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="Cash on Delivery"
                      checked={formData.payment === "Cash on Delivery"}
                      onChange={handleChange}
                      className="mr-3"
                    />

                    <span className="text-sm font-bold">
                      Cash on Delivery
                    </span>
                  </label>

                  <label
                    className={`cursor-pointer rounded-2xl border p-4 transition ${
                      formData.payment === "UPI"
                        ? "border-black bg-black text-white"
                        : "border-black/10 bg-[#f5f1e8]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="UPI"
                      checked={formData.payment === "UPI"}
                      onChange={handleChange}
                      className="mr-3"
                    />

                    <span className="text-sm font-bold">
                      UPI
                    </span>
                  </label>

                </div>
              </div>

              <button
                type="submit"
                className="mt-10 w-full rounded-full bg-black py-4 text-sm font-black text-white transition hover:bg-lime-300 hover:text-black active:scale-[0.98]"
              >
                PLACE ORDER — ₹{subtotal} →
              </button>

              <p className="mt-3 text-center text-[10px] uppercase tracking-wider text-black/30">
                Demo checkout • LPU campus delivery
              </p>

            </form>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-[2rem] bg-black p-6 text-white md:p-8 lg:sticky lg:top-8">

            <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-300">
              YOUR ORDER
            </p>

            <h2 className="mt-2 text-3xl font-black">
              BAG SUMMARY
            </h2>

            <div className="mt-8 space-y-4">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"
                >
                  <div>
                    <p className="font-bold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-white/40">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-black">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">

              <div className="flex justify-between text-sm">
                <span className="text-white/50">
                  Subtotal
                </span>

                <span className="font-bold">
                  ₹{subtotal}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-white/50">
                  Campus Delivery
                </span>

                <span className="font-bold text-lime-300">
                  FREE
                </span>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-4">
                <span className="font-black">
                  Total
                </span>

                <span className="text-2xl font-black">
                  ₹{subtotal}
                </span>
              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-white/5 p-4">
              <p className="text-xs font-bold text-lime-300">
                CAMPUS DELIVERY 📦
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white/40">
                Your order will be delivered using the hostel
                and room details provided above.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;