import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Star, Check, RefreshCw, ArrowRight, Menu, X, TreePine, Zap, Shield, Wrench } from 'lucide-react';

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
      icon: <TreePine className="w-8 h-8" />,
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
    <div className="site-container">
      {/* Navigation */}
      <nav className="site-nav">
        <div className="nav-container">
          <div className="nav-logo-wrapper">
            <img src="logo.jpg" alt="Snow Tree Pros" className="nav-logo" />
            <span className="nav-logo-text">Snow Tree Pros</span>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</a>
            <a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>Portfolio</a>
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : 'closed'}`}>
          <div className="mobile-menu-content">
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>
              Services
            </a>
            <a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>
              Portfolio
            </a>
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>
              About
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="mobile-cta-button">
              Get a Quote
            </a>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Hero Section - Service Forward with Ken Burns Background */}
      <section className="hero-section">
        {/* Ken Burns Slideshow Background */}
        <div className="hero-slideshow">
          {treeWorkImages.map((image, index) => (
            <div
              key={index}
              className={`slideshow-image-wrapper ${index === currentImageIndex ? 'visible' : 'hidden'}`}
            >
              <img
                src={image.src}
                alt=""
                className={index === currentImageIndex ? 'animate-ken-burns' : ''}
                style={{
                  transform: index === currentImageIndex ? undefined : 'scale(1)',
                }}
              />
            </div>
          ))}
          {/* Dark overlay for readability */}
          <div className="slideshow-overlay-dark"></div>
          {/* Subtle gradient overlay */}
          <div className="slideshow-overlay-gradient"></div>
        </div>

        <div className="hero-content">
          {/* Top section: Logo + headline */}
          <div className="hero-header">
            {/* Logo with backdrop */}
            <div className="logo-wrapper">
              {/* Frosted glass backdrop behind logo */}
              <div className="logo-backdrop"></div>
              {/* Soft glow effect */}
              <div className="logo-glow"></div>
              <img src="logo.jpg" alt="Snow Tree Pros" className="hero-logo" />
            </div>
            <h1 className="hero-title">
              Expert Tree Care in the Big Easy
            </h1>
            <p className="hero-subtitle">
              20 years of professional climbing arborist services. Technical tree removal, pruning, and outdoor carpentry that respects both your property and our beautiful live oaks.
            </p>
          </div>

          {/* Service Category Cards */}
          <div className="service-cards">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className="service-card"
              >
                <div className="service-icon">{category.icon}</div>
                <h3 className="service-title">
                  {category.title}
                </h3>
                <p className="service-description">
                  {category.description}
                </p>
                <div className="service-features">
                  {category.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="service-link">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 arrow-icon" />
                </div>
              </button>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="trust-indicators">
            <div className="indicator">
              <Check className="w-5 h-5 check-icon" />
              <span>Licensed & Insured</span>
            </div>
            <div className="indicator">
              <Check className="w-5 h-5 check-icon" />
              <span>Free Estimates</span>
            </div>
            <div className="indicator">
              <Check className="w-5 h-5 check-icon" />
              <span>20+ Years Experience</span>
            </div>
            <div className="indicator">
              <Check className="w-5 h-5 check-icon" />
              <span>Greater New Orleans Area</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="hero-cta">
            <a href="tel:+15042528493" className="cta-button">
              Call (504) 252-8493
            </a>
          </div>
        </div>
      </section>

      {/* Services Detail Sections */}
      <section id="services" className="services-section">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">What We Do Right</h2>
            <div className="title-underline"></div>
          </div>

          {/* Tree Removal Section */}
          <div id="tree-removal" className="service-detail">
            <div className="service-grid">
              <div className="service-content">
                <h3 className="service-detail-title">
                  Technical Tree Removal
                </h3>
                <p className="service-detail-description">
                  Complex removals near powerlines, houses, and delicate landscaping. We use non-invasive climbing techniques that protect your property while safely removing even the most challenging trees. Y'all can trust us with those big live oaks.
                </p>
                <div className="features-grid">
                  {[
                    { type: 'Emergency Response', desc: 'Quick response when storms show out' },
                    { type: 'Technical Climbing', desc: 'Non-invasive techniques that protect your property' },
                    { type: 'Safe Removal', desc: 'Proper equipment and 20 years experience' },
                    { type: 'Stump Grinding', desc: 'Complete cleanup, roots and all' }
                  ].map((item, idx) => (
                    <div key={idx} className="feature-card tree-removal">
                      <h4 className="feature-title">{item.type}</h4>
                      <p className="feature-description">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="service-image">
                <span>Tree Removal Project Image</span>
              </div>
            </div>
          </div>

          {/* Tree Health Section */}
          <div id="tree-health" className="service-detail">
            <div className="service-grid">
              <div className="service-image order-first">
                <span>Tree Health Assessment Image</span>
              </div>
              <div className="service-content content-order-last">
                <h3 className="service-detail-title">
                  Tree Health & Pruning
                </h3>
                <p className="service-detail-description">
                  Proper pruning that maintains tree health and structure. From crown cleaning to storm preparation, we know how to keep your trees strong and beautiful in our Gulf Coast climate. 20 years of reading what trees are telling us.
                </p>
                <div className="features-grid">
                  {[
                    { type: 'Health Assessment', desc: 'Disease identification and pest management' },
                    { type: 'Expert Pruning', desc: 'Proper techniques for tree structure' },
                    { type: 'Storm Prep', desc: 'Get ready for hurricane season' },
                    { type: 'Disease Treatment', desc: 'Keep your green investments healthy' }
                  ].map((item, idx) => (
                    <div key={idx} className="feature-card tree-health">
                      <h4 className="feature-title">{item.type}</h4>
                      <p className="feature-description">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Storm Emergency Section */}
          <div id="storm-emergency" className="service-detail">
            <div className="service-grid">
              <div className="service-content">
                <h3 className="service-detail-title">
                  Storm Damage & Emergency Response
                </h3>
                <p className="service-detail-description">
                  Quick response for hurricane and storm cleanup. Emergency tree removal and damage assessment when Mother Nature shows out. We know how urgent these situations can be, and we're always open when y'all need us most.
                </p>
                <div className="features-grid">
                  {[
                    { type: '24/7 Response', desc: 'Available when storms hit' },
                    { type: 'Damage Assessment', desc: 'Quick evaluation of what needs doing' },
                    { type: 'Emergency Cleanup', desc: 'Safe removal of dangerous trees' },
                    { type: 'Insurance Claims', desc: 'Help with documentation and paperwork' }
                  ].map((item, idx) => (
                    <div key={idx} className="feature-card storm-emergency">
                      <h4 className="feature-title">{item.type}</h4>
                      <p className="feature-description">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="service-image">
                <span>Storm Damage Response Image</span>
              </div>
            </div>
          </div>

          {/* Outdoor Carpentry Section */}
          <div id="outdoor-carpentry" className="service-detail">
            <div className="service-grid">
              <div className="service-image order-first">
                <span>Carpentry Project Image</span>
              </div>
              <div className="service-content content-order-last">
                <h3 className="service-detail-title">
                  Outdoor Carpentry
                </h3>
                <p className="service-detail-description">
                  Custom fences, decks, and outdoor structures built to last in Louisiana weather. Quality craftsmanship that complements your landscape and stands up to our humidity. Commercial and residential projects, all sizes welcome.
                </p>
                <div className="features-grid">
                  {[
                    { type: 'Custom Fences', desc: 'Built to handle our weather' },
                    { type: 'Deck Construction', desc: 'Quality materials and craftsmanship' },
                    { type: 'Outdoor Structures', desc: 'Sheds, pergolas, and more' },
                    { type: 'Repairs', desc: 'Fix what storms and time have damaged' }
                  ].map((item, idx) => (
                    <div key={idx} className="feature-card outdoor-carpentry">
                      <h4 className="feature-title">{item.type}</h4>
                      <p className="feature-description">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="why-choose-container">
          <div className="section-header">
            <h2 className="section-title">Why Y'all Choose Snow Tree Pros</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">Born and raised on tree work in New Orleans</p>
          </div>

          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">
                <span className="icon-number">20</span>
              </div>
              <h3 className="reason-title">Years Experience</h3>
              <p className="reason-description">Two decades of climbing, cutting, and caring for New Orleans trees</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="reason-title">Licensed & Insured</h3>
              <p className="reason-description">Complete coverage and professional credentials for your peace of mind</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">
                <TreePine className="w-8 h-8" />
              </div>
              <h3 className="reason-title">Non-Invasive Climbing</h3>
              <p className="reason-description">Technical expertise that protects your trees, property, and landscape</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="reason-title">Emergency Response</h3>
              <p className="reason-description">Available when storms hit and you need help fast</p>
            </div>
          </div>
        </div>
      </section>

      {/* Local Flavor Section */}
      <section id="about" className="local-flavor-section">
        <div className="local-flavor-container">
          <h2 className="section-title">Born and Raised on Tree Work</h2>
          <div className="title-underline"></div>

          <div className="content">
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
      <section id="portfolio" className="portfolio-section">
        <div className="portfolio-container">
          <div className="section-header">
            <h2 className="section-title">Recent Projects</h2>
            <div className="title-underline"></div>
            <p className="section-description">A sample of our work across the Greater New Orleans area</p>
          </div>

          {portfolioItems.length > 0 ? (
            <>
              <div className="portfolio-grid">
                {portfolioItems.map((project, idx) => (
                  <div key={idx} className="portfolio-item">
                    <img src={project.src} alt={project.title} />
                    <div className="portfolio-overlay">
                      <div className="portfolio-info">
                        <p className="project-title">{project.title}</p>
                        <p className="project-location">
                          <MapPin className="w-3 h-3" />
                          {project.location}
                        </p>
                      </div>
                    </div>
                    <div className="category-badge">
                      Tree Work
                    </div>
                  </div>
                ))}
              </div>

              <div className="refresh-button-wrapper">
                <button onClick={refreshPortfolio} className="refresh-button">
                  <RefreshCw className="w-4 h-4" />
                  Show different projects
                </button>
              </div>
            </>
          ) : (
            <div className="portfolio-empty">
              <p>Portfolio images coming soon...</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="section-header">
            <h2 className="section-title">Ready to Get Started?</h2>
            <div className="title-underline"></div>
            <p className="section-description">Let's discuss your tree and outdoor project needs</p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Tell us about your project</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              Request a Quote
            </button>
          </form>

          <div className="contact-info">
            <div>
              <a href="tel:+15042528493" className="phone-link">
                (504) 252-8493
              </a>
              <p className="phone-description">Call for immediate assistance</p>
            </div>

            <div>
              <a href="mailto:Snowtreenola@gmail.com" className="email-link">
                Snowtreenola@gmail.com
              </a>
            </div>

            <div className="availability-card">
              <h4 className="availability-title">Available When You Need Us</h4>
              <p className="availability-text">Always open for emergencies • Regular hours by appointment</p>
              <p className="availability-location">Serving Greater New Orleans Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-container">
          <p className="copyright">© 2024 Snow Tree Pros. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy-policy" className="privacy-link">Privacy Policy</a>
            <span>•</span>
            <a href="/terms-of-service">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
