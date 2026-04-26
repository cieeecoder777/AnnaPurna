import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function DonationForm() {
  const [formData, setFormData] = useState({
    meal_type: "",
    quantity: "",
    address: "",
    expiry_time: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  alert("FORM SUBMIT WORKING");

  console.log("FORM DATA:", formData);

  setLoading(true);
  setMessage("");

  try {
    const { data, error } = await supabase
      .from("donations")
      .insert([
        {
          meal_type: formData.meal_type,
          quantity: Number(formData.quantity),
          address: formData.address,
          expiry_time: formData.expiry_time,
          phone: formData.phone,
        },
      ])
      .select();

    console.log("SUPABASE DATA:", data);
    console.log("SUPABASE ERROR:", error);

    if (error) {
      setMessage("❌ " + error.message);
      console.log(error.message);
    } else {
      setMessage("✅ Donation submitted successfully!");

      setFormData({
        meal_type: "",
        quantity: "",
        address: "",
        expiry_time: "",
        phone: "",
      });
    }
  } catch (err) {
    console.log("CATCH ERROR:", err);
    setMessage("❌ Unexpected Error");
  }

  setLoading(false);
};

  return (
    <section className="max-w-screen-2xl mx-auto px-6 py-20">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <h2 className="text-3xl font-bold mb-6">
          Request Food Pickup
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <select
            name="meal_type"
            value={formData.meal_type}
            onChange={handleChange}
            required
            className="w-full border p-4 rounded-xl"
          >
            <option value="">Select Meal Type</option>
            <option value="Cooked Meal (Veg)">Cooked Meal (Veg)</option>
            <option value="Cooked Meal (Non-Veg)">Cooked Meal (Non-Veg)</option>
            <option value="Raw Groceries">Raw Groceries</option>
            <option value="Bakery Items">Bakery Items</option>
          </select>

          <input
            type="number"
            name="quantity"
            placeholder="Quantity (Servings)"
            value={formData.quantity}
            onChange={handleChange}
            required
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            name="address"
            placeholder="Pickup Address"
            value={formData.address}
            onChange={handleChange}
            required
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="time"
            name="expiry_time"
            value={formData.expiry_time}
            onChange={handleChange}
            required
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Contact Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border p-4 rounded-xl"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-4 rounded-xl font-bold"
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>

          {message && (
            <p className="text-center font-semibold">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}