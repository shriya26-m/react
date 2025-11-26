export default function Contact() {
  return (
    <section className="p-10 bg-gray-100 min-h-[70vh] text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Contact Us</h1>

      <p className="text-gray-700 text-lg mb-8 max-w-xl mx-auto">
        Feel free to reach out for any project, collaboration, or query. We are here to help!
      </p>

      <form className="bg-white shadow-lg rounded-2xl p-8 max-w-lg mx-auto text-left">
        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Your Name</span>
          <input
            type="text"
            className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter your name"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Your Email</span>
          <input
            type="email"
            className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter your email"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Message</span>
          <textarea
            rows="4"
            className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Write your message"
          ></textarea>
        </label>

        <button
          type="submit"
          className="mt-2 w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}