import { useEffect, useState } from 'react';
import { useContentStore } from '../store/contentStore';
import { Layout } from '../components/Layout';

export function Gallery() {
  const { content, loadFromLocalStorage } = useContentStore();
  const galleryContent = content.gallery;
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    loadFromLocalStorage();
    window.scrollTo(0, 0);
  }, [loadFromLocalStorage]);

  return (
    <Layout showAdmin={true}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-chemical-blue to-chemical-dark text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {galleryContent.hero.title}
              </h1>
              <p className="text-lg text-gray-200">
                {galleryContent.hero.description}
              </p>
            </div>
            <div className="hidden md:block">
              <img
                src={galleryContent.hero.image}
                alt="Gallery"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold text-chemical-dark mb-4">
            {galleryContent.intro.title}
          </h2>
          <p className="text-gray-600 text-lg">
            {galleryContent.intro.description}
          </p>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {galleryContent.facility.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {galleryContent.facility.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryContent.facility.images.map((image, index) => (
              <div
                key={index}
                className="cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                />
                <div className="p-4 bg-white">
                  <p className="text-chemical-dark font-semibold">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Gallery */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {galleryContent.products.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {galleryContent.products.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryContent.products.images.map((image, index) => (
              <div
                key={index}
                className="cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                />
                <div className="p-4 bg-chemical-light">
                  <p className="text-chemical-dark font-semibold">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Culture Gallery */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {galleryContent.team.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {galleryContent.team.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryContent.team.images.map((image, index) => (
              <div
                key={index}
                className="cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                />
                <div className="p-4 bg-white">
                  <p className="text-chemical-dark font-semibold">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-[90vh] relative">
            <img
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg">
              {selectedImage.alt}
            </p>
            <button
              className="absolute top-0 right-0 bg-chemical-accent hover:bg-orange-600 text-white w-10 h-10 flex items-center justify-center rounded-full -m-5 text-2xl transition"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
