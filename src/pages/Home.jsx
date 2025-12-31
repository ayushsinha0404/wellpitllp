import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useContentStore } from '../store/contentStore';
import { Layout } from '../components/Layout';

export function Home() {
  const { content, loadFromLocalStorage } = useContentStore();
  const homeContent = content.home;

  useEffect(() => {
    loadFromLocalStorage();
    window.scrollTo(0, 0);
  }, [loadFromLocalStorage]);

  return (
    <Layout showAdmin={true}>
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-r from-chemical-blue to-chemical-dark text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {homeContent.hero.title}
              </h1>
              <p className="text-lg text-gray-200">
                {homeContent.hero.description}
              </p>
              <Link
                to="/contact"
                className="inline-block bg-chemical-accent hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
              >
                {homeContent.hero.ctaText}
              </Link>
            </div>
            <div className="hidden md:block">
              <img
                src={homeContent.hero.image}
                alt="Chemical manufacturing"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {homeContent.services.title}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {homeContent.services.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeContent.services.items.map((service, index) => (
              <div
                key={index}
                className="bg-chemical-light p-8 rounded-lg border-2 border-chemical-blue hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-chemical-dark mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-700">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {homeContent.products.title}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {homeContent.products.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeContent.products.items.map((product, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-l-4 border-chemical-accent"
              >
                <h3 className="text-xl font-bold text-chemical-dark mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  <span className="inline-block bg-chemical-light text-chemical-blue px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </p>
                <p className="text-chemical-accent font-semibold">
                  {product.price}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-block bg-chemical-blue hover:bg-chemical-dark text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-16 md:py-24 bg-gradient-to-r from-chemical-accent to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            {homeContent.cta.title}
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            {homeContent.cta.description}
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white hover:bg-gray-100 text-chemical-accent px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
          >
            {homeContent.cta.buttonText}
          </Link>
        </div>
      </section>
    </Layout>
  );
}
