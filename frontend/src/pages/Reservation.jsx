"use client"

import { useState } from "react"
import { Calendar, Clock, Users, MapPin, Phone, Mail, Search, MoreVertical, Edit, Trash2, Eye } from "lucide-react"
import "../assets/css/globals.css"
export default function Reservations() {
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const reservations = [
    {
      id: 1,
      venue: "Restaurant Le Gourmet",
      address: "123 Rue de la Paix, Paris",
      date: "2024-01-15",
      time: "19:30",
      guests: 4,
      status: "confirmed",
      phone: "+33 1 23 45 67 89",
      email: "contact@legourmet.fr",
      image: "/placeholder.svg?height=80&width=80",
      price: "€120",
    },
    {
      id: 2,
      venue: "Café Central",
      address: "456 Avenue des Champs, Lyon",
      date: "2024-01-18",
      time: "14:00",
      guests: 2,
      status: "pending",
      phone: "+33 4 78 90 12 34",
      email: "info@cafecentral.fr",
      image: "/placeholder.svg?height=80&width=80",
      price: "€45",
    },
    {
      id: 3,
      venue: "Bistro du Coin",
      address: "789 Boulevard Saint-Michel, Marseille",
      date: "2024-01-20",
      time: "12:30",
      guests: 6,
      status: "confirmed",
      phone: "+33 4 91 23 45 67",
      email: "bistro@ducoin.fr",
      image: "/placeholder.svg?height=80&width=80",
      price: "€180",
    },
    {
      id: 4,
      venue: "Brasserie Moderne",
      address: "321 Rue Victor Hugo, Nice",
      date: "2024-01-22",
      time: "20:00",
      guests: 3,
      status: "cancelled",
      phone: "+33 4 93 87 65 43",
      email: "contact@brasseriemoderne.fr",
      image: "/placeholder.svg?height=80&width=80",
      price: "€90",
    },
  ]

  const filteredReservations = reservations.filter((reservation) => {
    const matchesFilter = filter === "all" || reservation.status === filter
    const matchesSearch =
      reservation.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.address.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "green"
      case "pending":
        return "orange"
      case "cancelled":
        return "red"
      default:
        return "gray"
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Confirmé"
      case "pending":
        return "En attente"
      case "cancelled":
        return "Annulé"
      default:
        return status
    }
  }

  return (
    <div className="reservations" style={{paddingTop:"120px" , margin:"30px"}}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h2 className="page-title">Mes Réservations</h2>
          <p className="page-subtitle">Gérez toutes vos réservations en un seul endroit</p>
        </div>
        <button className="btn btn-primary">
          <Calendar size={16} />
          Nouvelle Réservation
        </button>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-container">
          <Search size={16} />
          <input
            type="text"
            placeholder="Rechercher par nom ou adresse..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-tabs">
          <button className={`filter-tab ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            Toutes ({reservations.length})
          </button>
          <button
            className={`filter-tab ${filter === "confirmed" ? "active" : ""}`}
            onClick={() => setFilter("confirmed")}
          >
            Confirmées ({reservations.filter((r) => r.status === "confirmed").length})
          </button>
          <button className={`filter-tab ${filter === "pending" ? "active" : ""}`} onClick={() => setFilter("pending")}>
            En attente ({reservations.filter((r) => r.status === "pending").length})
          </button>
          <button
            className={`filter-tab ${filter === "cancelled" ? "active" : ""}`}
            onClick={() => setFilter("cancelled")}
          >
            Annulées ({reservations.filter((r) => r.status === "cancelled").length})
          </button>
        </div>
      </div>

      {/* Reservations Grid */}
      <div className="reservations-grid">
        {filteredReservations.map((reservation) => (
          <div key={reservation.id} className="reservation-card">
            <div className="reservation-card-header">
              <div className="venue-info">
                <img src={reservation.image || "/placeholder.svg"} alt={reservation.venue} className="venue-image" />
                <div className="venue-details">
                  <h3 className="venue-name">{reservation.venue}</h3>
                  <p className="venue-address">
                    <MapPin size={14} />
                    {reservation.address}
                  </p>
                </div>
              </div>
              <div className="reservation-actions">
                <span className={`status-badge status-${getStatusColor(reservation.status)}`}>
                  {getStatusText(reservation.status)}
                </span>
                <div className="dropdown">
                  <button className="dropdown-trigger">
                    <MoreVertical size={16} />
                  </button>
                  <div className="dropdown-menu">
                    <button className="dropdown-item">
                      <Eye size={14} />
                      Voir détails
                    </button>
                    <button className="dropdown-item">
                      <Edit size={14} />
                      Modifier
                    </button>
                    <button className="dropdown-item danger">
                      <Trash2 size={14} />
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="reservation-card-content">
              <div className="reservation-meta">
                <div className="meta-item">
                  <Calendar size={16} />
                  <span>{new Date(reservation.date).toLocaleDateString("fr-FR")}</span>
                </div>
                <div className="meta-item">
                  <Clock size={16} />
                  <span>{reservation.time}</span>
                </div>
                <div className="meta-item">
                  <Users size={16} />
                  <span>{reservation.guests} personnes</span>
                </div>
              </div>

              <div className="contact-info">
                <div className="contact-item">
                  <Phone size={14} />
                  <span>{reservation.phone}</span>
                </div>
                <div className="contact-item">
                  <Mail size={14} />
                  <span>{reservation.email}</span>
                </div>
              </div>
            </div>

            <div className="reservation-card-footer">
              <div className="price">
                <span className="price-label">Total:</span>
                <span className="price-value">{reservation.price}</span>
              </div>
              <div className="card-actions">
                <button className="btn btn-ghost">Contacter</button>
                <button className="btn btn-primary">Voir détails</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReservations.length === 0 && (
        <div className="empty-state">
          <Calendar size={48} />
          <h3>Aucune réservation trouvée</h3>
          <p>Essayez de modifier vos filtres ou créez une nouvelle réservation</p>
          <button className="btn btn-primary">Nouvelle Réservation</button>
        </div>
      )}
    </div>
  )
} 