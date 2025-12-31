import { create } from 'zustand';

const defaultContent = {
  home: {
    hero: {
      title: "Leading Chemical Manufacturing & Trading Solutions",
      description: "Premium chemical products for industrial excellence",
      ctaText: "Explore Products",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=400&fit=crop"
    },
    services: {
      title: "Our Services",
      description: "Comprehensive chemical solutions tailored to your needs",
      items: [
        { icon: "🏭", title: "Manufacturing", description: "State-of-the-art production facilities" },
        { icon: "🚀", title: "Distribution", description: "Reliable supply chain management" },
        { icon: "🔬", title: "Quality Control", description: "Rigorous testing and certification" },
        { icon: "🌍", title: "Global Reach", description: "Worldwide delivery capabilities" }
      ]
    },
    products: {
      title: "Featured Products",
      description: "Select from our extensive product catalog",
      items: [
        { name: "Industrial Solvents", category: "Chemicals", price: "Contact for pricing" },
        { name: "Specialty Polymers", category: "Materials", price: "Contact for pricing" },
        { name: "Process Catalysts", category: "Catalysts", price: "Contact for pricing" },
        { name: "Coating Solutions", category: "Coatings", price: "Contact for pricing" }
      ]
    },
    cta: {
      title: "Ready to Get Started?",
      description: "Contact our team for customized chemical solutions",
      buttonText: "Request Quote"
    }
  },
  about: {
    hero: {
      title: "About Wellpit Chemicals",
      description: "Industry leaders since 2010",
      image: "https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=1200&h=400&fit=crop"
    },
    story: {
      title: "Our Story",
      content: "Founded in 2010, Wellpit Chemicals has grown to become a trusted leader in chemical manufacturing and distribution. Our commitment to innovation, quality, and customer satisfaction drives everything we do."
    },
    mission: {
      title: "Our Mission",
      content: "To provide high-quality chemical products and services that enable our customers to innovate, grow, and succeed in their respective industries while maintaining the highest standards of safety and environmental responsibility."
    },
    team: {
      title: "Our Team",
      description: "Dedicated professionals with decades of industry experience",
      members: [
        { name: "John Smith", role: "CEO & Founder", bio: "20+ years in chemical industry" },
        { name: "Sarah Johnson", role: "Chief Technology Officer", bio: "Expert in process optimization" },
        { name: "Michael Chen", role: "Head of Sales", bio: "Strategic business development" },
        { name: "Emma Williams", role: "Quality Assurance Director", bio: "Quality excellence champion" }
      ]
    }
  },
  contact: {
    hero: {
      title: "Get In Touch",
      description: "We're here to help with your chemical needs",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop"
    },
    info: {
      title: "Contact Information",
      email: "contact@wellpit-chemicals.com",
      phone: "+1 (555) 123-4567",
      address: "123 Industrial Avenue, Chemical City, CC 12345",
      hours: "Monday - Friday: 9:00 AM - 6:00 PM EST"
    },
    form: {
      title: "Send us a Message",
      description: "Fill out the form below and we'll get back to you shortly"
    },
    offices: {
      title: "Our Offices",
      description: "Visit us at one of our global locations",
      locations: [
        { city: "New York", country: "USA", address: "123 Industrial Ave, NY 10001" },
        { city: "London", country: "UK", address: "456 Chemical St, London EC1 1AA" },
        { city: "Singapore", country: "Singapore", address: "789 Manufacturing Rd, Singapore 123456" }
      ]
    }
  },
  gallery: {
    hero: {
      title: "Our Facilities & Products",
      description: "Explore our state-of-the-art facilities and product portfolio",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=400&fit=crop"
    },
    intro: {
      title: "Gallery",
      description: "Browse our facilities, products, and company culture"
    },
    facility: {
      title: "Manufacturing Facilities",
      description: "Tour our advanced production centers",
      images: [
        { url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop", alt: "Main production facility" },
        { url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop", alt: "Quality control lab" },
        { url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop", alt: "Packaging center" }
      ]
    },
    products: {
      title: "Product Portfolio",
      description: "Our range of chemical products and solutions",
      images: [
        { url: "https://images.unsplash.com/photo-1581092160562-40038f56a159?w=600&h=400&fit=crop", alt: "Industrial chemicals" },
        { url: "https://images.unsplash.com/photo-1581092195853-cfe5f7314308?w=600&h=400&fit=crop", alt: "Specialty compounds" },
        { url: "https://images.unsplash.com/photo-1581092162692-8644c2c0d8d5?w=600&h=400&fit=crop", alt: "Premium solutions" }
      ]
    },
    team: {
      title: "Team & Culture",
      description: "Meet the people behind Wellpit Chemicals",
      images: [
        { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", alt: "Team collaboration" },
        { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", alt: "Office environment" },
        { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop", alt: "Team event" }
      ]
    }
  }
};

export const useContentStore = create((set, get) => ({
  content: defaultContent,
  
  updateSection: (page, section, updates) => {
    set((state) => ({
      content: {
        ...state.content,
        [page]: {
          ...state.content[page],
          [section]: {
            ...state.content[page][section],
            ...updates
          }
        }
      }
    }));
    // Save to localStorage
    const newState = get();
    localStorage.setItem('pageContent', JSON.stringify(newState.content));
  },

  updatePageContent: (page, updates) => {
    set((state) => ({
      content: {
        ...state.content,
        [page]: {
          ...state.content[page],
          ...updates
        }
      }
    }));
    const newState = get();
    localStorage.setItem('pageContent', JSON.stringify(newState.content));
  },

  loadFromLocalStorage: () => {
    const saved = localStorage.getItem('pageContent');
    if (saved) {
      set({ content: JSON.parse(saved) });
    }
  },

  resetToDefault: () => {
    set({ content: defaultContent });
    localStorage.removeItem('pageContent');
  },

  exportContent: () => {
    return JSON.stringify(get().content, null, 2);
  },

  importContent: (jsonString) => {
    try {
      const imported = JSON.parse(jsonString);
      set({ content: imported });
      localStorage.setItem('pageContent', JSON.stringify(imported));
      return true;
    } catch (e) {
      console.error('Invalid JSON:', e);
      return false;
    }
  }
}));
