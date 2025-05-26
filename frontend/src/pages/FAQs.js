import React, { useState, useEffect } from 'react';
import API from '../components/Api';
import '../assets/css/faqs.css';

function FAQs() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [faqs, setFaqs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [searchedFaqs, setSearchedFaqs] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState({
    categories: true,
    faqs: false,
    search: false
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(prev => ({...prev, categories: true}));
        setError(null);
        
        const response = await API.get('/faqs/categories');
        
        // Handle both response structures
        const categoriesData = response.data.data || response.data;
        
        if (!categoriesData || categoriesData.length === 0) {
          throw new Error('No categories available');
        }
        
        setCategories(categoriesData);
        setSelectedCategory(categoriesData[0]);
        
      } catch (error) {
        console.error('Error fetching categories:', error);
        setError(error.response?.data?.message || 
                 error.message || 
                 'Failed to load categories. Please try again later.');
        setCategories([]);
      } finally {
        setIsLoading(prev => ({...prev, categories: false}));
      }
    };
    
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const fetchFaqsByCategory = async () => {
        try {
          setIsLoading(prev => ({...prev, faqs: true}));
          const response = await API.get(`/faqs?category=${encodeURIComponent(selectedCategory)}`);
          
          // Handle both response structures
          const faqsData = response.data.data || response.data;
          
          setFaqs(faqsData || []);
          setError(null);
        } catch (error) {
          console.error('Error fetching FAQs:', error);
          setError('Failed to load FAQs. Please try again later.');
          setFaqs([]);
        } finally {
          setIsLoading(prev => ({...prev, faqs: false}));
        }
      };
      
      fetchFaqsByCategory();
    }
  }, [selectedCategory]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setIsSearching(false);
      return;
    }
    
    try {
      setIsLoading(prev => ({...prev, search: true}));
      const response = await API.get(`/faqs/search?query=${encodeURIComponent(searchQuery)}`);
      
      // Handle both response structures
      const searchData = response.data.data || response.data;
      
      setSearchedFaqs(searchData || []);
      setIsSearching(true);
      setError(null);
    } catch (error) {
      console.error('Error searching FAQs:', error);
      setError('Search failed. Please try again.');
      setSearchedFaqs([]);
    } finally {
      setIsLoading(prev => ({...prev, search: false}));
    }
  };

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Payment': 'bi-credit-card',
      'Delivery': 'bi-truck',
      'Cancellation & Return': 'bi-arrow-left-right',
      'My Orders': 'bi-box-seam',
      'Product & Services': 'bi-gear',
      'Account': 'bi-person',
      'Technical': 'bi-tools',
      'General': 'bi-info-circle'
    };
    return icons[category] || 'bi-question-circle';
  };

  return (
    <div className="faq-header">
        <br />
        <br />
      <div className="faq-container">
        {/* Section Hero */}
        <div className="faq-hero">
          <div className="faq-hero-content" >
            <h2 style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 500 }}>Bonjour, comment pouvons-nous vous aider ?</h2>
            <form onSubmit={handleSearch} className="faq-search">
              <input
                type="text"
                placeholder="Rechercher des articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Rechercher dans les FAQ"
              />
              <button type="submit" disabled={isLoading.search}>
                {isLoading.search ? (
                  <i className="bi bi-arrow-clockwise spin"></i>
                ) : (
                  <i className="bi bi-search"></i>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Contenu Principal */}
        <div className="faq-main">
          {/* Barre latérale des catégories */}
          <div className="faq-sidebar">
            <h3>Choisissez une catégorie pour trouver rapidement l'aide dont vous avez besoin</h3>
            {isLoading.categories ? (
              <div className="loading-spinner">
                <i className="bi bi-arrow-clockwise spin"></i> Chargement des catégories...
              </div>
            ) : error ? (
              <div className="error-message">
                <i className="bi bi-exclamation-triangle"></i>
                <p>{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="btn-retry"
                >
                  Réessayer
                </button>
              </div>
            ) : (
              <ul>
                {categories.map((category) => (
                  <li
                    key={category}
                    className={selectedCategory === category ? 'active' : ''}
                    onClick={() => {
                      setSelectedCategory(category);
                      setIsSearching(false);
                      setSearchQuery('');
                    }}
                  >
                    <i className={`bi ${getCategoryIcon(category)}`}></i>
                    <span>{category}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Contenu des FAQ */}
          <div className="faq-content">
            {isSearching ? (
              <>
                <h2>Résultats de recherche pour "{searchQuery}"</h2>
                {isLoading.search ? (
                  <div className="loading-spinner">
                    <i className="bi bi-arrow-clockwise spin"></i> Recherche en cours...
                  </div>
                ) : error ? (
                  <div className="error-message">{error}</div>
                ) : searchedFaqs.length > 0 ? (
                  <div className="faq-list">
                    {searchedFaqs.map((faq) => (
                      <div key={faq.id} className={`faq-item ${expandedFaq === faq.id ? 'active' : ''}`}>
                        <button
                          className="faq-question"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={expandedFaq === faq.id}
                          aria-controls={`faq-answer-${faq.id}`}
                        >
                          <h4>{faq.question}</h4>
                          <i className={`bi ${expandedFaq === faq.id ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                        </button>
                        <div 
                          id={`faq-answer-${faq.id}`}
                          className="faq-answer"
                          aria-hidden={expandedFaq !== faq.id}
                        >
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <i className="bi bi-exclamation-circle"></i>
                    <p>Aucun résultat trouvé pour votre recherche.</p>
                    <button 
                      className="btn-clear-search"
                      onClick={() => {
                        setIsSearching(false);
                        setSearchQuery('');
                      }}
                    >
                      Effacer la recherche
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2>{selectedCategory || 'Sélectionnez une catégorie'}</h2>
                {isLoading.faqs ? (
                  <div className="loading-spinner">
                    <i className="bi bi-arrow-clockwise spin"></i> Chargement des FAQ...
                  </div>
                ) : error ? (
                  <div className="error-message">{error}</div>
                ) : faqs.length > 0 ? (
                  <div className="faq-list">
                    {faqs.map((faq) => (
                      <div key={faq.id} className={`faq-item ${expandedFaq === faq.id ? 'active' : ''}`}>
                        <button
                          className="faq-question"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={expandedFaq === faq.id}
                          aria-controls={`faq-answer-${faq.id}`}
                        >
                          <h4>{faq.question}</h4>
                          <i className={`bi ${expandedFaq === faq.id ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                        </button>
                        <div 
                          id={`faq-answer-${faq.id}`}
                          className="faq-answer"
                          aria-hidden={expandedFaq !== faq.id}
                        >
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-results">
                    <i className="bi bi-info-circle"></i>
                    <p>Aucune FAQ trouvée pour cette catégorie.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Section Contact */}
        <div className="faq-contact">
          <h2>Vous avez encore des questions ?</h2>
          <p>Si vous ne trouvez pas ce que vous cherchez dans nos FAQ, contactez-nous directement. Nous sommes là pour vous aider !</p>
          
          <div className="contact-methods">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="bi bi-telephone"></i>
              </div>
              <h3>Appelez-nous</h3>
              <p>Disponible 24h/24, 7j/7</p>
              <a href="tel:+25482568" className="contact-link">+2125 22-1728</a>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <i className="bi bi-envelope"></i>
              </div>
              <h3>Envoyez-nous un email</h3>
              <p>Réponse généralement dans l'heure</p>
              <a href="mailto:help@help.com" className="contact-link">OFPPT@parcour.ma</a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <i className="bi bi-chat-left-text"></i>
              </div>
              <h3>Chat en direct</h3>
              <p>Disponible de 9h à 17h EST</p>
              <button className="contact-link">Démarrer le chat</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQs;