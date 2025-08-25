



// import React, { useState } from "react";

// const Newsletter = () => {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email) {
//       setMessage("Please enter a valid email.");
//       return;
//     }

//     // TODO: Integrate with backend API or email service here
//     // For now, just show a success message:
//     setMessage(`Thanks for subscribing, ${email}!`);
//     setEmail("");
//   };

//   return (
//     <div className="max-w-xl mx-auto p-6 bg-gray-50 rounded-lg shadow-md text-center mt-12">
//       <h2 className="text-2xl font-semibold mb-4 text-gray-800">
//         Subscribe to our Newsletter
//       </h2>
//       <p className="text-gray-600 mb-6">
//         Get the latest deals and hotel updates right in your inbox.
//       </p>
//       <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => {
//             setEmail(e.target.value);
//             setMessage("");
//           }}
//           className="flex-grow py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           required
//         />
//         <button
//           type="submit"
//           className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
//         >
//           Subscribe
//         </button>
//       </form>
//       {message && <p className="mt-4 text-green-600">{message}</p>}
//     </div>
//   );
// };

// export default Newsletter;




import React, { useState } from "react";
import axios from "axios";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter a valid email.");
      return;
    }

    try {
      // Send email to backend/admin
      await axios.post("http://localhost:4000/api/newsletter", { email });

      setMessage(`Thank you for subscribing! Your updates will be sent to your inbox.`);
      setEmail("");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-gray-50 rounded-lg shadow-md text-center mt-12">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Stay Updated with Our Latest Hotel Deals
      </h2>
      <p className="text-gray-600 mb-6">
        Subscribe to our newsletter to get exclusive hotel deals, offers, and updates delivered straight to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
          className="flex-grow py-2 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Subscribe
        </button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
};

export default Newsletter;
