"use client"
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from "react"
import { Search, MapPin, Users, Star, Filter, SlidersHorizontal, Heart, Eye } from "lucide-react"
import "../assets/css/SearchDashboard.css"

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [capacity, setCapacity] = useState("")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)
  const [locals, setLocals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  const categories = [
    { id: "all", name: "Tous les locaux", icon: "🏢" },
    { id: "terrain-sport", name: "Terrain de Sport", icon: "⚽" },
    { id: "salle-conference", name: "Salle de Conférence", icon: "💼" },
    { id: "salle-fete", name: "Salle de Fête", icon: "🎉" },
  ]

  const filteredLocals = locals.filter((local) => {
    const matchesSearch =
      local.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      local.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      local.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || getFrontendCategory(local.category_id) === selectedCategory;
    const matchesCapacity = !capacity || local.capacity >= Number.parseInt(capacity);
    const matchesPrice = local.price_per_hour >= priceRange[0] && local.price_per_hour <= priceRange[1];

    return matchesSearch && matchesCategory && matchesCapacity && matchesPrice;
  })

  const getFrontendCategory = (categoryId) => {
    if (categoryId === 1) return 'terrain-sport';
    if (categoryId === 2) return 'salle-conference';
    if (categoryId === 3) return 'salle-fete';
    return 'all'; // Default to 'all' if category_id doesn't match
  }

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

              <div className="search-filters-row">
                <div className="filter-group">
                  <label>Catégorie</label>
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

                <div className="filter-group">
                  <label>Capacité</label>
                  <input
                    type="number"
                    placeholder="Nb personnes"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="filter-input"
                  />
                </div>
              </div>
            </div>

            <button className="search-btn">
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
                    <input type="checkbox" />
                    <span>{amenity}</span>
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
              <h2>{filteredLocals.length} locaux disponibles</h2>
              <p>Trouvés pour vos critères de recherche</p>
            </div>

            <div className="view-controls">
              <button className="mobile-filters-btn" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={16} />
                Filtres
              </button>

              <select className="sort-select">
                <option>Trier par pertinence</option>
                <option>Prix croissant</option>
                <option>Prix décroissant</option>
                <option>Mieux notés</option>
                <option>Plus proche</option>
              </select>
            </div>
          </div>

          {/* Venues Grid */}
          <div className="venues-grid">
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
                filteredLocals.map((local) => (
                  <div key={local.id} className="venue-card">
                    <div className="venue-image-container">
                    <img  src={local.images && local.images.length > 0
    ? `http://127.0.0.1:8000/${local.images[0].image_url}`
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
                        <span className="price-amount">€{local.price_per_hour}</span>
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
    </div>
  )
}
