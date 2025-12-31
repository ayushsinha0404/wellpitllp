import { useEffect, useState } from 'react';
import { useContentStore } from '../store/contentStore';
import { Layout } from '../components/Layout';

export function Contact() {
  const { content, loadFromLocalStorage } = useContentStore();
  const contactContent = content.contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadFromLocalStorage();
    window.scrollTo(0, 0);
  }, [loadFromLocalStorage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <Layout showAdmin={true}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-chemical-blue to-chemical-dark text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {contactContent.hero.title}
              </h1>
              <p className="text-lg text-gray-200">
                {contactContent.hero.description}
              </p>
            </div>
            <div className="hidden md:block">
              <img
                src={contactContent.hero.image}
                alt="Contact us"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-chemical-dark">
                {contactContent.info.title}
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-chemical-accent pl-4">
                  <h3 className="font-bold text-chemical-dark mb-1">Email</h3>
                  <a
                    href={`mailto:${contactContent.info.email}`}
                    className="text-chemical-blue hover:text-chemical-accent transition"
                  >
                    {contactContent.info.email}
                  </a>
                </div>

                <div className="border-l-4 border-chemical-accent pl-4">
                  <h3 className="font-bold text-chemical-dark mb-1">Phone</h3>
                  <a
                    href={`tel:${contactContent.info.phone}`}
                    className="text-chemical-blue hover:text-chemical-accent transition"
                  >
                    {contactContent.info.phone}
                  </a>
                </div>

                <div className="border-l-4 border-chemical-accent pl-4">
                  <h3 className="font-bold text-chemical-dark mb-1">Address</h3>
                  <p className="text-gray-700">
                    {contactContent.info.address}
                  </p>
                </div>

                <div className="border-l-4 border-chemical-accent pl-4">
                  <h3 className="font-bold text-chemical-dark mb-1">Business Hours</h3>
                  <p className="text-gray-700">
                    {contactContent.info.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-chemical-light p-8 rounded-lg">
                <h2 className="text-3xl font-bold text-chemical-dark mb-2">
                  {contactContent.form.title}
                </h2>
                <p className="text-gray-700 mb-6">
                  {contactContent.form.description}
                </p>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-500 text-green-700 rounded-lg">
                    ✓ Thank you! We'll get back to you shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-chemical-blue focus:ring-2 focus:ring-chemical-light"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-chemical-blue focus:ring-2 focus:ring-chemical-light"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-chemical-blue focus:ring-2 focus:ring-chemical-light"
                    />
                    <input
                      type="text"
                      name="company"
                      placeholder="Company Name"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-chemical-blue focus:ring-2 focus:ring-chemical-light"
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-chemical-blue focus:ring-2 focus:ring-chemical-light resize-none"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full bg-chemical-blue hover:bg-chemical-dark text-white font-semibold py-3 rounded-lg transition transform hover:scale-105"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-chemical-dark text-center mb-4">
            {contactContent.offices.title}
          </h2>
          <p className="text-gray-600 text-center text-lg mb-16">
            {contactContent.offices.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactContent.offices.locations.map((location, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center"
              >
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-2xl font-bold text-chemical-dark mb-2">
                  {location.city}
                </h3>
                <p className="text-chemical-accent font-semibold mb-3">
                  {location.country}
                </p>
                <p className="text-gray-700">
                  {location.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
