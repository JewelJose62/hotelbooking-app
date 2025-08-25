import React from "react";

const About = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[400px]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501117716987-c8e2a8d9f1c6')" }}>
        <div className="absolute inset-0 bg-opacity-50 flex flex-col justify-center items-center text-white"   style={{
          background: "linear-gradient(to bottom right, #0f2027, #203a43, #2c5364)",
        }}>
          <h1 className="text-4xl md:text-5xl font-bold">Welcome to Royal Stay </h1>
          <p className="mt-3 text-lg md:text-xl">Experience luxury, comfort, and unforgettable memories</p>
        </div>
      </section>

      {/* About Hotel */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">About Our Hotels</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          At Royal Stay , we believe in crafting an experience that blends comfort with elegance.
          Whether you are looking for a beach resort, a mountain retreat, or a city luxury stay — we
          offer it all. Our properties are located in prime destinations and designed with world-class
          amenities to ensure your stay is unforgettable.
        </p>
      </section>

      {/* Features Comparison */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Our Hotels & Features</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 transition-all hover:scale-105 duration-300 ease-in-out cursor-pointer hover:shadow-xl transition">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" alt="Beach Resort" className="rounded-lg mb-4" />
            <h3 className="text-xl font-semibold">Beach Resort</h3>
            <ul className="mt-3 text-gray-600 space-y-2">
              <li>🏖️ Private beach access</li>
              <li>🍽️ Seaside dining</li>
              <li>🏊 Infinity pool</li>
              <li>🛶 Water sports</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer transition">
            <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427" alt="Mountain Retreat" className="rounded-lg mb-4" />
            <h3 className="text-xl font-semibold">Mountain Retreat</h3>
            <ul className="mt-3 text-gray-600 space-y-2">
              <li>🏔️ Scenic hiking trails</li>
              <li>🔥 Fireplace suites</li>
              <li>💆 Spa & wellness</li>
              <li>🌌 Stargazing decks</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer hover:shadow-xl transition">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb" alt="City Luxury" className="rounded-lg mb-4" />
            <h3 className="text-xl font-semibold">City Luxury</h3>
            <ul className="mt-3 text-gray-600 space-y-2">
              <li>🏙️ Skyline views</li>
              <li>🍸 Rooftop bar</li>
              <li>🏋 Gym & fitness center</li>
              <li>🛎 24/7 concierge</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">What Our Guests Say</h2>
        <div className="grid md:grid-cols-3 shadow-lg gap-8">
          {[
            { name: "Sophia Lee", review: "The beach resort was paradise on earth. Amazing staff and stunning views!" },
            { name: "Michael Smith", review: "Our mountain retreat stay was cozy and peaceful. Highly recommend!" },
            { name: "Emma Johnson", review: "City luxury hotel was top-notch! Loved the rooftop bar and skyline view." },
          ].map((r, i) => (
            <div key={i} className="bg-gray-100 p-6 rounded-lg shadow">
              <p className="text-gray-700 italic">“{r.review}”</p>
              <h4 className="mt-4 font-semibold text-gray-900">- {r.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className=" text-white py-12 text-center"  style={{
          background: "linear-gradient(to bottom right, #0f2027, #203a43, #2c5364)",
        }}>
        <h2 className="text-3xl font-bold mb-4">Book Your Stay Today</h2>
        <p className="mb-6">Choose your dream destination and let us take care of the rest.</p>
        <button className="bg-white text-black font-semibold px-6 cursor-pointer py-3 rounded-lg shadow hover:bg-gray-100 transition">
          Explore Hotels
        </button>
      </section>
    </div>
  );
};

export default About;
