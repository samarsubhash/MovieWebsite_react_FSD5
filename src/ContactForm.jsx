import React, { useState } from 'react';

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 text-center bg-[#141414] rounded">
        <h2 className="text-lg font-bold text-[#e50914] mb-2">Thank you!</h2>
        <p className="text-gray-200 text-base">Your message has been received. We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-[# 141414] rounded space-y-4 border border-[#222] shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-white tracking-wide">Contact Us</h2>
      <input
        className="w-full bg-[#222] border border-[#333] rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        className="w-full bg-[#222] border border-[#333] rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <textarea
        className="w-full bg-[#222] border border-[#333] rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e50914]"
        name="message"
        placeholder="Your Message"
        value={form.message}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        className="w-full bg-[#e50914] text-white py-2 rounded font-semibold hover:bg-[#b0060f] transition"
      >
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
