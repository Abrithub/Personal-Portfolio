import React, { useState } from 'react';

const ContactMe = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Build mailto link for form submission
  const buildMailto = () => {
    const subject = encodeURIComponent('Contact from Portfolio');
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`);
    return `mailto:abbetterment@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="max-w-4xl mx-auto my-12 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-2 text-center">Contact Me</h2>
      <p className="text-center text-gray-700 mb-8">
        A versatile developer with hands-on experience in modern technologies, tools, and forward dedication to building efficient, scalable, and user-centric solutions.
      </p>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Contact Info */}
        <div className="flex-1 bg-gray-50 rounded-lg p-6 flex flex-col justify-center items-center text-center gap-4">
          <div>
            <span className="font-semibold text-gray-800">Phone:</span>
            <a href="tel:+21965485715" className="block text-green-700 font-semibold hover:underline">+21965485715</a>
          </div>
          <div>
            <span className="font-semibold text-gray-800">Telegram:</span>
            <a href="https://t.me/ForBetterment" target="_blank" rel="noopener noreferrer" className="block text-blue-500 font-semibold hover:underline">@ForBetterment</a>
          </div>
          <div>
            <span className="font-semibold text-gray-800">Email:</span>
            <a href="mailto:abbetterment@gmail.com" className="block text-blue-700 font-semibold hover:underline">abbetterment@gmail.com</a>
          </div>
        </div>
        {/* Right: Contact Form */}
        <div className="flex-1">
          <form action={buildMailto()} method="GET" className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-700 focus:ring-green-700 text-gray-900"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-700 focus:ring-green-700 text-gray-900"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-700 focus:ring-green-700 text-gray-900"
                placeholder="Type your message here..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-green-900 text-white font-semibold rounded-md shadow hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
