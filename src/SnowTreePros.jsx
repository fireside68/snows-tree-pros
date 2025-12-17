import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Star, Check, RefreshCw, ArrowRight, Menu, X, TreeDeciduous, Zap, Shield, Wrench } from 'lucide-react';

export default function SnowTreePros() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero background slideshow state
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Placeholder for future tree work images
  const treeWorkImages = [
    { src: '/api/placeholder/800/600', title: 'Oak Tree Removal', location: 'French Quarter' },
    { src: '/api/placeholder/800/600', title: 'Storm Damage Cleanup', location: 'Garden District' },
    { src: '/api/placeholder/800/600', title: 'Tree Pruning', location: 'Marigny' },
    { src: '/api/placeholder/800/600', title: 'Fence Installation', location: 'Bywater' },
    { src: '/api/placeholder/800/600', title: 'Deck Construction', location: 'Uptown' },
    { src: '/api/placeholder/800/600', title: 'Emergency Response', location: 'Metairie' },
  ];

  // Get a location that feels authentic to New Orleans
  const getSmartLocation = (imagePath, category) => {
    const locations = [
      'French Quarter', 'Garden District', 'Marigny', 'Bywater', 'Uptown',
      'Mid-City', 'Algiers', 'Metairie', 'Kenner', 'Gretna',
      'Lakeview', 'Carrollton', 'Gentilly', 'Ninth Ward'
    ];

    let hash = 0;
    const str = imagePath + category;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }

    const locationIndex = Math.abs(hash) % locations.length;
    return locations[locationIndex];
  };

  // Function to randomly select 6 portfolio items
  const getRandomPortfolioItems = () => {
    if (treeWorkImages.length === 0) return [];
    const shuffled = [...treeWorkImages].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(6, treeWorkImages.length));
  };

  const [portfolioItems, setPortfolioItems] = useState(() => getRandomPortfolioItems());

  // Ken Burns slideshow effect
  useEffect(() => {
    if (treeWorkImages.length === 0) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % treeWorkImages.length);
        setIsTransitioning(false);
      }, 1000); // Crossfade duration
    }, 6000); // Time per image

    return () => clearInterval(interval);
  }, [treeWorkImages.length]);

  const refreshPortfolio = () => {
    setPortfolioItems(getRandomPortfolioItems());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert("Thanks for reaching out! We'll be in touch soon, cher!");
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  // Smooth scroll handler
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Service categories for hero cards
  const serviceCategories = [
    {
      id: 'tree-removal',
      title: 'Tree Removal',
      description: 'Technical removals and non-invasive climbing for any situation',
      icon: <TreeDeciduous className="w-8 h-8 text-lsu-gold" />,
      features: ['Emergency Response', 'Technical Climbing', 'Safe Removal', 'Stump Grinding']
    },
    {
      id: 'tree-health',
      title: 'Tree Health & Pruning',
      description: '20 years of diagnosing and maintaining tree health in NOLA climate',
      icon: <Shield className="w-8 h-8" />,
      features: ['Health Assessment', 'Pruning', 'Disease Treatment', 'Storm Prep']
    },
    {
      id: 'storm-emergency',
      title: 'Storm & Emergency',
      description: 'Quick response when hurricanes and storms show out',
      icon: <Zap className="w-8 h-8" />,
      features: ['24/7 Response', 'Damage Assessment', 'Cleanup', 'Insurance Claims']
    },
    {
      id: 'outdoor-carpentry',
      title: 'Outdoor Carpentry',
      description: 'Custom fences, decks, and structures built for Louisiana weather',
      icon: <Wrench className="w-8 h-8" />,
      features: ['Fences', 'Decks', 'Structures', 'Repairs']
    }
  ];

  // Close mobile menu when clicking a link
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="w-full bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="logo.jpg" alt="Snow Tree Pros" className="h-12 w-auto" />
            <span className="text-lg font-bold text-saints-black hidden sm:block">Snow Tree Pros</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 lg:gap-8 text-sm font-medium">
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="text-gray-700 hover:text-lsu-purple transition">Services</a>
            <a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')} className="text-gray-700 hover:text-lsu-purple transition">Portfolio</a>
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="text-gray-700 hover:text-lsu-purple transition">About</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="text-gray-700 hover:text-lsu-purple transition">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-lsu-purple transition"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg transition-all duration-300 ease-in-out ${mobileMenuOpen
              ? 'opacity-100 visible translate-y-0'
              : 'opacity-0 invisible -translate-y-2'
            }`}
        >
          <div className="px-6 py-4 space-y-1">
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, 'services')}
              className="block py-3 text-gray-700 hover:text-lsu-purple hover:bg-gray-50 rounded-lg px-3 transition font-medium"
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={(e) => handleNavClick(e, 'portfolio')}
              className="block py-3 text-gray-700 hover:text-lsu-purple hover:bg-gray-50 rounded-lg px-3 transition font-medium"
            >
              Portfolio
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className="block py-3 text-gray-700 hover:text-lsu-purple hover:bg-gray-50 rounded-lg px-3 transition font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="block py-3 bg-lsu-gold text-saints-black hover:bg-old-gold rounded-lg px-3 transition font-medium text-center mt-3"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Hero Section - Service Forward with Ken Burns Background */}
      <section className="relative bg-saints-black text-white overflow-hidden">
        {/* Ken Burns Slideshow Background */}
        <div className="absolute inset-0">
          {treeWorkImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
            >
              <img
                src={image.src}
                alt=""
                className={`w-full h-full object-cover ${index === currentImageIndex ? 'animate-ken-burns' : ''
                  }`}
                style={{
                  transform: index === currentImageIndex ? undefined : 'scale(1)',
                }}
              />
            </div>
          ))}
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-saints-black/75"></div>
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-saints-black/50 via-transparent to-saints-black/80"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24">
          {/* Top section: Logo + headline */}
          <div className="text-center mb-12 lg:mb-16">
            {/* Logo with backdrop */}
            <div className="relative inline-block mb-8">
              {/* Frosted glass backdrop behind logo */}
              <div className="absolute inset-0 -m-6 bg-white/10 backdrop-blur-md rounded-2xl"></div>
              {/* Soft glow effect */}
              <div className="absolute inset-0 -m-8 bg-lsu-gold/10 blur-2xl rounded-full"></div>
              <img
                src="logo.jpg"
                alt="Snow Tree Pros"
                className="relative w-48 sm:w-56 md:w-64 lg:w-72 h-auto opacity-95 drop-shadow-2xl"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight drop-shadow-lg">
              Expert Tree Care in the Big Easy
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto drop-shadow">
              20 years of professional climbing arborist services. Technical tree removal, pruning, and outdoor carpentry that respects both your property and our beautiful live oaks.
            </p>
          </div>

          {/* Service Category Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className="group bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 text-left hover:bg-white/10 hover:border-lsu-gold/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-lsu-gold mb-4">{category.icon}</div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-lsu-gold transition-colors">
                  {category.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {category.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-white/10 px-2 py-1 rounded-full text-gray-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-lsu-gold text-sm font-medium group-hover:gap-2 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-lsu-gold" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-lsu-gold" />
              <span>Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-lsu-gold" />
              <span>20+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-lsu-gold" />
              <span>Greater New Orleans Area</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <a
              href="tel:+15042528493"
              className="inline-block bg-lsu-gold hover:bg-old-gold text-saints-black py-4 px-8 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Call (504) 252-8493
            </a>
          </div>
        </div>
      </section>

      {/* Services Detail Sections */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-saints-black mb-4">What We Do Right</h2>
            <div className="w-20 h-1 bg-lsu-gold mx-auto"></div>
          </div>

          {/* Tree Removal Section */}
          <div id="tree-removal" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-saints-black mb-4">
                  Technical Tree Removal
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Complex removals near powerlines, houses, and delicate landscaping. We use non-invasive climbing techniques that protect your property while safely removing even the most challenging trees. Y'all can trust us with those big live oaks.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { type: 'Emergency Response', desc: 'Quick response when storms show out' },
                    { type: 'Technical Climbing', desc: 'Non-invasive techniques that protect your property' },
                    { type: 'Safe Removal', desc: 'Proper equipment and 20 years experience' },
                    { type: 'Stump Grinding', desc: 'Complete cleanup, roots and all' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border-l-4 border-lsu-gold">
                      <h4 className="font-semibold text-saints-black">{item.type}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center">
                <span className="text-gray-400">Tree Removal Project Image</span>
              </div>
            </div>
          </div>

          {/* Tree Health Section */}
          <div id="tree-health" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gray-100 rounded-xl aspect-video flex items-center justify-center">
                <span className="text-gray-400">Tree Health Assessment Image</span>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl lg:text-3xl font-bold text-saints-black mb-4">
                  Tree Health & Pruning
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Proper pruning that maintains tree health and structure. From crown cleaning to storm preparation, we know how to keep your trees strong and beautiful in our Gulf Coast climate. 20 years of reading what trees are telling us.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { type: 'Health Assessment', desc: 'Disease identification and pest management' },
                    { type: 'Expert Pruning', desc: 'Proper techniques for tree structure' },
                    { type: 'Storm Prep', desc: 'Get ready for hurricane season' },
                    { type: 'Disease Treatment', desc: 'Keep your green investments healthy' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border-l-4 border-tulane-green">
                      <h4 className="font-semibold text-saints-black">{item.type}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Storm Emergency Section */}
          <div id="storm-emergency" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-saints-black mb-4">
                  Storm Damage & Emergency Response
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Quick response for hurricane and storm cleanup. Emergency tree removal and damage assessment when Mother Nature shows out. We know how urgent these situations can be, and we're always open when y'all need us most.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { type: '24/7 Response', desc: 'Available when storms hit' },
                    { type: 'Damage Assessment', desc: 'Quick evaluation of what needs doing' },
                    { type: 'Emergency Cleanup', desc: 'Safe removal of dangerous trees' },
                    { type: 'Insurance Claims', desc: 'Help with documentation and paperwork' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border-l-4 border-lsu-purple">
                      <h4 className="font-semibold text-saints-black">{item.type}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center">
                <span className="text-gray-400">Storm Damage Response Image</span>
              </div>
            </div>
          </div>

          {/* Outdoor Carpentry Section */}
          <div id="outdoor-carpentry" className="scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gray-100 rounded-xl aspect-video flex items-center justify-center">
                <span className="text-gray-400">Carpentry Project Image</span>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl lg:text-3xl font-bold text-saints-black mb-4">
                  Outdoor Carpentry
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Custom fences, decks, and outdoor structures built to last in Louisiana weather. Quality craftsmanship that complements your landscape and stands up to our humidity. Commercial and residential projects, all sizes welcome.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { type: 'Custom Fences', desc: 'Built to handle our weather' },
                    { type: 'Deck Construction', desc: 'Quality materials and craftsmanship' },
                    { type: 'Outdoor Structures', desc: 'Sheds, pergolas, and more' },
                    { type: 'Repairs', desc: 'Fix what storms and time have damaged' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border-l-4 border-old-gold">
                      <h4 className="font-semibold text-saints-black">{item.type}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-6 bg-saints-black text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Y'all Choose Snow Tree Pros</h2>
            <div className="w-20 h-1 bg-lsu-gold mx-auto mb-4"></div>
            <p className="text-gray-400">Born and raised on tree work in New Orleans</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 text-center">
            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <div className="w-16 h-16 bg-lsu-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-saints-black">20</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Years Experience</h3>
              <p className="text-gray-400">Two decades of climbing, cutting, and caring for New Orleans trees</p>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <div className="w-16 h-16 bg-lsu-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-saints-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Licensed & Insured</h3>
              <p className="text-gray-400">Complete coverage and professional credentials for your peace of mind</p>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <div className="w-16 h-16 bg-lsu-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <TreeDeciduous className="w-8 h-8 text-saints-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Non-Invasive Climbing</h3>
              <p className="text-gray-400">Technical expertise that protects your trees, property, and landscape</p>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
              <div className="w-16 h-16 bg-lsu-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-saints-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Emergency Response</h3>
              <p className="text-gray-400">Available when storms hit and you need help fast</p>
            </div>
          </div>
        </div>
      </section>

      {/* Local Flavor Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-saints-black mb-6">Born and Raised on Tree Work</h2>
          <div className="w-20 h-1 bg-lsu-gold mx-auto mb-8"></div>
          
          <div className="text-lg text-gray-600 space-y-6 leading-relaxed">
            <p>
              Look, anybody can swing a chainsaw around, but it takes real knowledge to understand how our live oaks behave, what our soil does to root systems, and how to work around those historic properties that make New Orleans special.
            </p>
            <p>
              We respect both the trees and the neighborhoods they live in. Whether you're dealing with storm damage in the Bywater or need routine maintenance in Metairie, we bring the same careful attention to every job. That's just how we were raised.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-saints-black mb-4">Recent Projects</h2>
            <div className="w-20 h-1 bg-lsu-gold mx-auto mb-4"></div>
            <p className="text-gray-600">A sample of our work across the Greater New Orleans area</p>
          </div>

          {portfolioItems.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {portfolioItems.map((project, idx) => (
                  <div
                    key={idx}
                    className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100"
                  >
                    <img
                      src={project.src}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-saints-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-semibold">{project.title}</p>
                        <p className="text-gray-300 text-sm flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {project.location}
                        </p>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="bg-lsu-gold text-saints-black text-xs font-medium px-2 py-1 rounded-full">
                        Tree Work
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={refreshPortfolio}
                  className="inline-flex items-center gap-2 text-gray-600 hover:text-lsu-purple font-medium transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Show different projects
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Portfolio images coming soon...</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-saints-black text-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <div className="w-20 h-1 bg-lsu-gold mx-auto mb-4"></div>
            <p className="text-gray-400">Let's discuss your tree and outdoor project needs</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 mb-10">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-lsu-gold transition-all"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-lsu-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-lsu-gold transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Tell us about your project</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-lsu-gold transition-all"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-lsu-gold hover:bg-old-gold text-saints-black py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Request a Quote
            </button>
          </form>

          <div className="border-t border-gray-700 pt-10 text-center space-y-6">
            <div>
              <a
                href="tel:+15042528493"
                className="text-2xl font-bold text-lsu-gold hover:text-old-gold transition"
              >
                (504) 252-8493
              </a>
              <p className="text-gray-400 mt-2">Call for immediate assistance</p>
            </div>
            
            <div>
              <a
                href="mailto:Snowtreenola@gmail.com"
                className="text-lg text-gray-300 hover:text-lsu-gold transition"
              >
                Snowtreenola@gmail.com
              </a>
            </div>

            <div className="bg-white/5 rounded-lg p-6">
              <h4 className="text-lsu-gold font-semibold mb-2">Available When You Need Us</h4>
              <p className="text-gray-400">Always open for emergencies • Regular hours by appointment</p>
              <p className="text-gray-400 text-sm mt-2">Serving Greater New Orleans Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 Snow Tree Pros. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="/privacy-policy" className="text-lsu-gold hover:text-old-gold transition">Privacy Policy</a>
            <span>•</span>
            <a href="/terms-of-service" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
