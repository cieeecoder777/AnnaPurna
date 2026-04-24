export default function App() { const ngos = [ { name: "Helping Hands NGO", area: "Bhopal", contact: "+91 98765 43210" }, { name: "Food For All Foundation", area: "Indore", contact: "+91 91234 56789" }, { name: "Hope Meal Trust", area: "Delhi", contact: "+91 99887 77665" }, ];

return ( <div className="min-h-screen bg-gray-50 text-gray-800"> {/* Hero Section */} <section className="bg-white shadow-sm"> <div className="max-w-6xl mx-auto px-6 py-16 text-center"> <h1 className="text-5xl font-bold mb-4">MealBridge</h1> <p className="text-lg text-gray-600 max-w-2xl mx-auto"> Connecting leftover food from hotels, hostels, and mess facilities to NGOs and people in need. </p> <button className="mt-6 px-6 py-3 rounded-2xl shadow-md border font-medium hover:scale-105 transition"> Donate Food Now </button> </div> </section>

{/* Problem + Solution */}
  <section className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-8">
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-3">Problem</h2>
      <p className="text-gray-600 leading-7">
        Every day, huge amounts of food from hotels, hostels, and messes
        are wasted while many people sleep hungry. NGOs struggle to track
        and collect available food on time.
      </p>
    </div>

    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-3">Solution</h2>
      <p className="text-gray-600 leading-7">
        MealBridge creates a direct connection between food donors and NGOs,
        enabling quick pickup, reduced food waste, and better hunger
        management.
      </p>
    </div>
  </section>

  {/* Donation Form */}
  <section className="max-w-4xl mx-auto px-6 py-10">
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-semibold mb-6 text-center">
        Food Donation Form
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Hotel / Mess / Hostel Name"
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="Location"
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="Food Type"
          className="border rounded-xl p-3"
        />
        <input
          type="text"
          placeholder="Quantity"
          className="border rounded-xl p-3"
        />
      </div>

      <button className="w-full mt-6 py-3 rounded-2xl shadow-md border font-medium hover:scale-105 transition">
        Submit Donation
      </button>
    </div>
  </section>

  {/* NGO Listing */}
  <section className="max-w-6xl mx-auto px-6 py-14">
    <h2 className="text-3xl font-semibold text-center mb-8">
      Partner NGOs
    </h2>

    <div className="grid md:grid-cols-3 gap-6">
      {ngos.map((ngo, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold">{ngo.name}</h3>
          <p className="text-gray-600 mt-2">Area: {ngo.area}</p>
          <p className="text-gray-600">Contact: {ngo.contact}</p>
        </div>
      ))}
    </div>
  </section>

  {/* MVP Features */}
  <section className="bg-white py-14">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-semibold text-center mb-8">
        MVP Features
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl shadow-md p-6 border">
          <h3 className="font-semibold text-lg mb-2">Live Food Alerts</h3>
          <p className="text-gray-600">
            NGOs get instant updates when fresh food is available nearby.
          </p>
        </div>

        <div className="rounded-2xl shadow-md p-6 border">
          <h3 className="font-semibold text-lg mb-2">NGO Dashboard</h3>
          <p className="text-gray-600">
            Track donations, pickups, and donor details efficiently.
          </p>
        </div>

        <div className="rounded-2xl shadow-md p-6 border">
          <h3 className="font-semibold text-lg mb-2">Waste Reduction</h3>
          <p className="text-gray-600">
            Reduce food wastage while supporting hunger relief.
          </p>
        </div>
      </div>
    </div>
  </section>
</div>

); }