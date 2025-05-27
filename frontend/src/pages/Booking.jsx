"use client"

import { useState } from "react"
import { Search, MapPin, Users, Star, Filter, SlidersHorizontal, Heart, Eye } from "lucide-react"
import "../assets/css/SearchDashboard.css"
export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [capacity, setCapacity] = useState("")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)

  const categories = [
    { id: "all", name: "Tous les locaux", icon: "🏢" },
    { id: "terrain-sport", name: "Terrain de Sport", icon: "⚽" },
    { id: "salle-conference", name: "Salle de Conférence", icon: "💼" },
    { id: "salle-fete", name: "Salle de Fête", icon: "🎉" },
  ]

  const venues = [
    {
      id: 1,
      name: "Terrain de Football Municipal",
      category: "terrain-sport",
      image: "/placeholder.svg?height=200&width=300",
      price: 45,
      rating: 4.8,
      reviews: 124,
      capacity: 22,
      location: "Paris 15ème",
      amenities: ["Vestiaires", "Éclairage", "Parking"],
      available: true,
      description: "Terrain de football en gazon synthétique avec éclairage professionnel",
    },
    {
      id: 2,
      name: "Salle de Conférence Executive",
      category: "salle-conference",
      image: "/placeholder.svg?height=200&width=300",
      price: 120,
      rating: 4.9,
      reviews: 89,
      capacity: 50,
      location: "Paris 8ème",
      amenities: ["Projecteur", "WiFi", "Climatisation", "Catering"],
      available: true,
      description: "Salle moderne équipée pour vos réunions d'affaires",
    },
    {
      id: 3,
      name: "Salle de Réception Élégance",
      category: "salle-fete",
      image: "/placeholder.svg?height=200&width=300",
      price: 200,
      rating: 4.7,
      reviews: 156,
      capacity: 100,
      location: "Paris 16ème",
      amenities: ["Cuisine équipée", "Terrasse", "Décoration", "Service"],
      available: true,
      description: "Espace raffiné pour vos événements privés et célébrations",
    },
    {
      id: 4,
      name: "Court de Tennis Couvert",
      category: "terrain-sport",
      image: "/placeholder.svg?height=200&width=300",
      price: 35,
      rating: 4.6,
      reviews: 78,
      capacity: 4,
      location: "Boulogne-Billancourt",
      amenities: ["Vestiaires", "Douches", "Matériel inclus"],
      available: false,
      description: "Court de tennis professionnel en surface dure",
    },
    {
      id: 5,
      name: "Auditorium Tech Hub",
      category: "salle-conference",
      image: "/placeholder.svg?height=200&width=300",
      price: 180,
      rating: 4.9,
      reviews: 203,
      capacity: 200,
      location: "La Défense",
      amenities: ["Écran géant", "Sonorisation", "Streaming", "Parking"],
      available: true,
      description: "Auditorium high-tech pour conférences et présentations",
    },
    {
      id: 6,
      name: "Loft Industriel Vintage",
      category: "salle-fete",
      image: "/placeholder.svg?height=200&width=300",
      price: 150,
      rating: 4.8,
      reviews: 92,
      capacity: 80,
      location: "Belleville",
      amenities: ["Bar", "DJ Setup", "Éclairage", "Sécurité"],
      available: true,
      description: "Espace atypique avec caractère industriel pour vos soirées",
    },
  ]

  const filteredVenues = venues.filter((venue) => {
    const matchesSearch =
      venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || venue.category === selectedCategory
    const matchesCapacity = !capacity || venue.capacity >= Number.parseInt(capacity)
    const matchesPrice = venue.price >= priceRange[0] && venue.price <= priceRange[1]

    return matchesSearch && matchesCategory && matchesCapacity && matchesPrice
  })

  return (
    <div className="search-dashboard">
      {/* Hero Search Section */}
      <div className="hero-search">
        <div className="hero-content">
          <h1 className="hero-title">Trouvez le local parfait pour votre événement</h1>
          <p className="hero-subtitle">Réservez parmi nos terrains de sport, salles de conférence et espaces de fête</p>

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
              <h2>{filteredVenues.length} locaux disponibles</h2>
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
            {filteredVenues.map((venue) => (
              <div key={venue.id} className="venue-card">
                <div className="venue-image-container">
                  <img src={venue.image || "/placeholder.svg"} alt={venue.name} className="venue-image" />
                  <div className="venue-badges">
                    {!venue.available && <span className="badge-unavailable">Indisponible</span>}
                    <button className="favorite-btn">
                      <Heart size={16} />
                    </button>
                  </div>
                  <div className="venue-category">{categories.find((cat) => cat.id === venue.category)?.icon}</div>
                </div>

                <div className="venue-content">
                  <div className="venue-header">
                    <h3 className="venue-name">{venue.name}</h3>
                    <div className="venue-rating">
                      <Star size={14} />
                      <span>{venue.rating}</span>
                      <span className="reviews-count">({venue.reviews})</span>
                    </div>
                  </div>

                  <p className="venue-description">{venue.description}</p>

                  <div className="venue-details">
                    <div className="detail-item">
                      <MapPin size={14} />
                      <span>{venue.location}</span>
                    </div>
                    <div className="detail-item">
                      <Users size={14} />
                      <span>{venue.capacity} personnes</span>
                    </div>
                  </div>

                  <div className="venue-amenities">
                    {venue.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="amenity-tag">
                        {amenity}
                      </span>
                    ))}
                    {venue.amenities.length > 3 && <span className="amenity-more">+{venue.amenities.length - 3}</span>}
                  </div>
                </div>

                <div className="venue-footer">
                  <div className="venue-price">
                    <span className="price-amount">€{venue.price}</span>
                    <span className="price-unit">/heure</span>
                  </div>

                  <div className="venue-actions">
                    <button className="btn btn-ghost">
                      <Eye size={16} />
                      Voir
                    </button>
                    <button
                      className={`btn ${venue.available ? "btn-primary" : "btn-disabled"}`}
                      disabled={!venue.available}
                    >
                      {venue.available ? "Réserver" : "Indisponible"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredVenues.length === 0 && (
            <div className="empty-results">
              <Search size={48} />
              <h3>Aucun local trouvé</h3>
              <p>Essayez de modifier vos critères de recherche</p>
              <button className="btn btn-primary">Réinitialiser les filtres</button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
