import { useEffect } from 'react';
import { useContentStore } from '../store/contentStore';
import { Layout } from '../components/Layout';

export function About() {
  const { content, loadFromLocalStorage } = useContentStore();
  const aboutContent = content.about;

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
                {aboutContent.hero.title}
              </h1>
              <p className="text-lg text-gray-200">
                {aboutContent.hero.description}
              </p>
            </div>
            <div className="hidden md:block">
              <img
                src={aboutContent.hero.image}
                alt="About Wellpit"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-chemical-dark mb-6">
              {aboutContent.story.title}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {aboutContent.story.content}
            </p>
            <div className="grid grid-cols-3 gap-6 py-8 border-y border-chemical-border">
              <div className="text-center">
                <div className="text-4xl font-bold text-chemical-blue mb-2">15+</div>
                <p className="text-gray-600">Years in Business</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-chemical-blue mb-2">1000+</div>
                <p className="text-gray-600">Products</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-chemical-blue mb-2">50+</div>
                <p className="text-gray-600">Countries Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-chemical-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold text-chemical-dark mb-4">
                {aboutContent.mission.title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {aboutContent.mission.content}
              </p>
            </div>
            <div className="bg-gradient-to-br from-chemical-blue to-chemical-dark text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-chemical-accent text-2xl">✓</span>
                  <span>Innovation in every process</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chemical-accent text-2xl">✓</span>
                  <span>Unwavering commitment to quality</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chemical-accent text-2xl">✓</span>
                  <span>Environmental responsibility</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chemical-accent text-2xl">✓</span>
                  <span>Customer-first approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chemical-accent text-2xl">✓</span>
                  <span>Safety excellence</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-chemical-dark mb-4">
              {aboutContent.team.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {aboutContent.team.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutContent.team.members.map((member, index) => (
              <div
                key={index}
                className="bg-chemical-light p-6 rounded-lg text-center hover:shadow-lg transition transform hover:-translate-y-2"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-chemical-blue to-chemical-dark rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.charAt(0)}{member.name.split(' ')[1].charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-chemical-dark mb-1">
                  {member.name}
                </h3>
                <p className="text-chemical-accent font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-700 text-sm">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
