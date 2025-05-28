"use client"

import { useState, useEffect, useRef } from "react"
import { Search, MapPin, Users, Star, Filter, SlidersHorizontal, Heart, Eye, Download } from "lucide-react"

import { useNavigate } from 'react-router-dom';

import "../assets/css/SearchDashboard.css"
import PaymentModal from "./PaymentModal"

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [capacity, setCapacity] = useState("")
  const [minCapacity, setMinCapacity] = useState(0)
  const [maxCapacity, setMaxCapacity] = useState(0)
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)
  const [locals, setLocals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [selectedLocal, setSelectedLocal] = useState(null)
  const [bookingDetails, setBookingDetails] = useState(null)
  const [categories, setCategories] = useState([
    { id: "all", name: "Tous les locaux", icon: "🏢" } // Default "all" option
  ]);
  const cardsRef = useRef(null);
  const [sortOption, setSortOption] = useState("relevance");
  const [selectedCity, setSelectedCity] = useState("");

  const handleBookLocal = (local) => {
    setSelectedLocal(local)
    setBookingDetails({
      date: selectedDate || "2024-01-15", // Fallback date
      time: selectedTime || "14:00", // Fallback time
      guests: capacity || 4, // Fallback guests
      duration: 2, // Default 2 hours
    })
    setPaymentModalOpen(true)
  }

  useEffect(() => {
    const fetchLocals = async () => {
      try {
        // Replace with your actual backend API endpoint
        const response = await fetch('http://127.0.0.1:8000/api/locals');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setLocals(data);
      } catch (error) {
        console.error("Error fetching locals:", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchLocals();
  }, []); // Empty dependency array means this effect runs once on mount

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/categories');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Add the "all" option and combine with fetched categories
        setCategories([
          { id: "all", name: "Tous les locaux", icon: "🏢" },
          ...data.map(category => ({
            id: category.id.toString(),
            name: category.name,
            icon: category.icon_class
          }))
        ]);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (locals.length > 0) {
      const capacities = locals.map(local => local.capacity);
      setMinCapacity(Math.min(...capacities));
      setMaxCapacity(Math.max(...capacities));
    }
  }, [locals]);

  const filteredLocals = locals.filter((local) => {
    const matchesSearch =
      local.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      local.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      local.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = 
      selectedCategory === "all" || 
      local.category_id.toString() === selectedCategory;
    const matchesCapacity = !capacity || 
      (Number(local.capacity) >= Number(capacity) && Number(local.capacity) <= maxCapacity);
    const matchesPrice = local.price_per_hour >= priceRange[0] && local.price_per_hour <= priceRange[1];
    const matchesCity = !selectedCity || local.city.toLowerCase() === selectedCity.toLowerCase();

    return matchesSearch && matchesCategory && matchesCapacity && matchesPrice && matchesCity;
  })

  const getFrontendCategory = (categoryId) => {
    return categoryId ? categoryId.toString() : "all";
  }

  const getSortedLocals = (locals) => {
    switch (sortOption) {
      case "price_asc":
        return [...locals].sort((a, b) => a.price_per_hour - b.price_per_hour);
      case "price_desc":
        return [...locals].sort((a, b) => b.price_per_hour - a.price_per_hour);
      default:
        return locals;
    }
  };

  // Function to handle PDF export
  const exportToPDF = async () => {
    console.log("Exporting locals to PDF...");

    // Construct query parameters from current filters
    const queryParams = new URLSearchParams({
      search: searchQuery,
      category: selectedCategory,
      date: selectedDate,
      time: selectedTime,
      capacity: capacity,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      // Add other relevant filters if any
    }).toString();

    try {
      // Replace with your actual backend PDF export endpoint
      const response = await fetch(`http://127.0.0.1:8000/api/locals/export/pdf?${queryParams}`);

      if (!response.ok) {
        // Handle non-OK responses (e.g., show error message)
        console.error("Error exporting PDF:", response.statusText);
        alert("Failed to export PDF. Please try again.");
        return;
      }

      // Assuming the backend returns a Blob for the PDF
      const blob = await response.blob();

      // Create a download link and trigger the download
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'locals.pdf'; // Suggested filename
      document.body.appendChild(a);
      a.click();

      // Clean up
      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Error fetching PDF:", error);
      alert("An error occurred during PDF export.");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    setTimeout(() => {
      if (cardsRef.current) {
        const yOffset = -120;
        const element = cardsRef.current;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
  
        window.scrollTo({
          top: y,
          behavior: 'smooth'
        });
      }
    }, 100); // Small delay to ensure any state updates have completed
  };

  // Update the filteredLocals constant to include sorting
  const filteredAndSortedLocals = getSortedLocals(filteredLocals);

  return (
    <div className="search-dashboard" style={{marginTop:"100px"}}>
      {/* Hero Search Section */}
      <div className="hero-search">
        <div className="hero-content">
          <h1 className="hero-title">Trouvez le local parfait pour votre événement</h1>
          <p className="hero-subtitle" style={{ color:"white" }}>Réservez parmi nos terrains de sport, salles de conférence et espaces de fête</p>

          <div className="search-form">
            <div className="search-input-group">
              <div className="search-field">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Rechercher un local ou une ville..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input-main"
                />
              </div>
            </div>

            <button 
              className="search-btn"
              onClick={handleSearch}
            >
              <Search size={20} />
              Rechercher
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Sidebar Filters */}
        <aside className={`filters-sidebar ${showFilters ? "filters-open" : ""}`}>
          <div className="filters-header">
            <h3>Filtres</h3>
            <button className="filters-toggle" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={20} />
            </button>
          </div>

          <div className="filters-content">
            <div className="filter-section">
              <h4>Catégorie</h4>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <h4>Date et Heure</h4>
              <div className="filter-group">
                <label>Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="filter-input"
                />
              </div>
              <div className="filter-group">
                <label>Heure</label>
                <input
                  type="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="filter-input"
                />
              </div>
            </div>

            <div className="filter-section">
              <h4>Capacité</h4>
              <div className="filter-group">
                <input
                  type="number"
                  placeholder="Nb personnes"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="filter-input"
                />
              </div>
            </div>

            <div className="filter-section">
              <h4>Ville</h4>
              <div className="filter-group">
                <select
                  className="filter-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <option value="">Toutes les villes</option>
                  <option value="casablanca">Casablanca</option>
                  <option value="rabat">Rabat</option>
                  <option value="marrakech">Marrakech</option>
                  <option value="tanger">Tanger</option>
                  <option value="agadir">Agadir</option>
                </select>
              </div>
            </div>

            <div className="filter-section">
              <h4>Prix par heure</h4>
              <div className="price-range">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                  className="range-slider"
                />
                <div className="price-display">
                  <span>€{priceRange[0]}</span>
                  <span>€{priceRange[1]}</span>
                </div>
              </div>
            </div>

            <div className="filter-section">
              <h4>Équipements</h4>
              <div className="amenities-list">
                {["WiFi", "Parking", "Climatisation", "Vestiaires", "Catering"].map((amenity) => (
                  <label key={amenity} className="amenity-checkbox">
                    <input 
                      type="checkbox" 
                      style={{ 
                        position: 'absolute',
                        opacity: 0,
                        cursor: 'pointer',
                        height: 0,
                        width: 0
                      }}
                    />
                    <span className="checkmark"></span>
                    <span className="amenity-label">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h4>Note minimum</h4>
              <div className="rating-filter">
                {[4, 4.5, 4.8].map((rating) => (
                  <button key={rating} className="rating-btn">
                    <Star size={16} />
                    {rating}+
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="venues-main">
          <div className="results-header">
            <div className="results-info">
              <h2>{filteredAndSortedLocals.length} locaux disponibles</h2>
              <p>Trouvés pour vos critères de recherche</p>
            </div>

            <div className="view-controls">
              <button className="mobile-filters-btn" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={16} />
                Filtres
              </button>

              <select 
                className="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="relevance">Trier par pertinence</option>
                <option value="price_asc">Prix croissant</option>
                <option value="price_desc">Prix décroissant</option>
              </select>
            </div>
          </div>

          {/* Export Button added here */}
          <div className="export-buttons" style={{ marginBottom: '20px', textAlign: 'right' }}>
             {/* CSV Export Button (assuming it works or will be implemented) */}
            <button className="btn btn-ghost" onClick={() => console.log("Export CSV (Not implemented)")}> {/* Replace with actual CSV export logic */}
                <Download size={16} />
                Export CSV
            </button>
            {/* PDF Export Button */}
            <button className="btn btn-ghost" onClick={exportToPDF}>
              <Download size={16} />
              Export PDF
            </button>
          </div>

          {/* Venues Grid */}
          <div className="venues-grid" ref={cardsRef}>
            {loading ? (
                <p>Loading locals...</p>
            ) : error ? (
                <p>Error loading locals: {error.message}</p>
            ) : filteredLocals.length === 0 ? (
                <div className="empty-results">
                    <Search size={48} />
                    <h3>Aucun local trouvé</h3>
                    <p>Essayez de modifier vos critères de recherche</p>
                    <button className="btn btn-primary">Réinitialiser les filtres</button>
                </div>
            ) : (
                getSortedLocals(filteredLocals).map((local) => (
                  <div key={local.id} className="venue-card">
                    <div className="venue-image-container">
                    <img src={local.images && local.images.length > 0
    ? `http://127.0.0.1:8000/storage/images/${local.images[0].image_url}`
    : "/placeholder.svg"}
    alt={local.name}
    className="venue-image"
/>


                      <div className="venue-badges">
                        {!local.is_active && <span className="badge-unavailable">Indisponible</span>}
                        <button className="favorite-btn">
                          <Heart size={16} />
                        </button>
                      </div>
                      <div className="venue-category">
                          {categories.find((cat) => cat.id === getFrontendCategory(local.category_id))?.icon}
                      </div>
                    </div>

                    <div className="venue-content">
                      <div className="venue-header">
                        <h3 className="venue-name">{local.name}</h3>
                        <div className="venue-rating">
                          {/* Rating and reviews are not in the database table */}
                          {/* You can add static display or remove this section */}
                        </div>
                      </div>

                      <p className="venue-description">{local.description}</p>

                      <div className="venue-details">
                        <div className="detail-item">
                          <MapPin size={14} />
                          <span>{local.address}, {local.city}</span>
                        </div>
                        <div className="detail-item">
                          <Users size={14} />
                          <span>{local.capacity} personnes</span>
                        </div>
                      </div>

                      {/* Amenities are not in the database table */}
                      {/* You can add static display or remove this section */}
                    </div>

                    <div className="venue-footer">
                      <div className="venue-price">
                        <span className="price-amount">MAD{local.price_per_hour}</span>
                        <span className="price-unit">/heure</span>
                      </div>

                      <div className="venue-actions">
                        <button 
                            className="btn btn-ghost"
                            onClick={() => navigate(`/locals/${local.id}`)}
                        >
                            <Eye size={16} />
                            Voir
                        </button>
                        <button
                      className={`btn ${local.is_active ? "btn-primary" : "btn-disabled"}`}
                      disabled={!local.is_active}
                      onClick={() => local.is_active && handleBookLocal(local)} // Added onClick to open booking modal
                    >
                      {local.is_active ? "Réserver" : "Indisponible"}
                    </button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </main>
      </div>
      {/* Payment Modal (Assuming this is still needed for booking, not invoice payment) */}
      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        venue={selectedLocal}
        bookingDetails={bookingDetails}
        // invoice prop is not needed here as this modal is for new bookings
      />
    </div>
  )
}
