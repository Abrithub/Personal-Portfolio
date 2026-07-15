import React, { useState } from 'react';
import { FaPhone, FaTelegramPlane, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const FORM_ENDPOINT = 'https://formspree.io/f/mjgnkboy';

const ContactMe = () => {
  const [form, setForm]         = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(null); // holds the sent data for receipt display
  const [status, setStatus]     = useState('idle'); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          email:   form.email,
          message: form.message,
          // tells Formspree to CC the sender a copy
          _replyto: form.email,
        }),
      });

      if (res.ok) {
        setSubmitted({ ...form }); // save a copy before clearing
        setForm({ name: '', email: '', message: '' });
        setStatus('idle');
      } else {
        const data = await res.json();
        throw new Error(data?.errors?.[0]?.message || 'Server error');
      }
    } catch (err) {
      console.error('Form error:', err);
      setStatus('error');
      setErrorMsg('Something went wrong. Please email me directly at abbetterment@gmail.com');
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setStatus('idle');
  };

  return (
    <section id="contact" className="mt-20 py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-12">
          <h4 className="section-title text-center">Get In Touch</h4>
          <p className="text-sm text-gray-600 mt-4 max-w-xl mx-auto leading-6">
            Have a project in mind, a question, or just want to say hi? Fill out the form and
            I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">

          {/* ── Left: Contact Info ── */}
          <div className="md:w-[280px] flex flex-col gap-5">
            <h5 className="text-base font-semibold text-gray-800 mb-1">Contact Details</h5>

            <a
              href="tel:+251965485715"
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-green-400 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <FaPhone className="text-green-600 w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-800 group-hover:text-green-700 transition">
                  +251 965 485 715
                </p>
              </div>
            </a>

            <a
              href="https://t.me/ForBetterment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-400 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <FaTelegramPlane className="text-blue-500 w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Telegram</p>
                <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition">
                  @ForBetterment
                </p>
              </div>
            </a>

            <a
              href="mailto:abbetterment@gmail.com"
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-red-300 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-red-500 w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition">
                  abbetterment@gmail.com
                </p>
              </div>
            </a>
          </div>

          {/* ── Right: Form / Receipt ── */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-4 md:p-8">

            {submitted ? (
              /* ── Success Receipt ── */
              <div className="flex flex-col gap-6">

                {/* Top confirmation */}
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <FaCheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h5 className="text-xl font-semibold text-gray-800">Message Sent!</h5>
                  <p className="text-sm text-gray-500 max-w-xs leading-5">
                    Abraham will get back to you at <span className="font-medium text-gray-700">{submitted.email}</span> as soon as possible.
                  </p>
                </div>

                {/* Message summary — what the person sent */}
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 flex flex-col gap-4">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Message Summary</p>

                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-gray-400">Name</p>
                    <p className="text-sm font-medium text-gray-800">{submitted.name}</p>
                  </div>

                  <div className="w-full h-px bg-gray-200" />

                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-sm font-medium text-gray-800">{submitted.email}</p>
                  </div>

                  <div className="w-full h-px bg-gray-200" />

                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-gray-400">Message</p>
                    <p className="text-sm text-gray-700 leading-6 whitespace-pre-wrap">{submitted.message}</p>
                  </div>
                </div>

                <p className="text-xs text-center text-gray-400">
                  A copy of this message has been sent to your email.
                </p>

                <button
                  onClick={handleReset}
                  className="w-full py-2.5 rounded-full text-sm font-medium border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
                >
                  Send Another Message
                </button>
              </div>

            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project or just say hi..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-green-800 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
                >
                  {status === 'loading' ? (
                    <>
                      <AiOutlineLoading3Quarters className="animate-spin w-4 h-4" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>

              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
