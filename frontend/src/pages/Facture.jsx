"use client"

import { useState } from "react"
import "../assets/css/globals.css"
import {
  FileText,
  Download,
  Eye,
  CreditCard,
  Search,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react"

export default function Invoices() {
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const invoices = [
    {
      id: "INV-001",
      venue: "Restaurant Le Gourmet",
      date: "2024-01-15",
      dueDate: "2024-01-30",
      amount: 120.0,
      status: "paid",
      paymentMethod: "Carte bancaire",
      reservationId: "RES-001",
    },
    {
      id: "INV-002",
      venue: "Café Central",
      date: "2024-01-18",
      dueDate: "2024-02-02",
      amount: 45.0,
      status: "pending",
      paymentMethod: null,
      reservationId: "RES-002",
    },
    {
      id: "INV-003",
      venue: "Bistro du Coin",
      date: "2024-01-20",
      dueDate: "2024-02-05",
      amount: 180.0,
      status: "overdue",
      paymentMethod: null,
      reservationId: "RES-003",
    },
    {
      id: "INV-004",
      venue: "Brasserie Moderne",
      date: "2024-01-22",
      dueDate: "2024-02-07",
      amount: 90.0,
      status: "paid",
      paymentMethod: "PayPal",
      reservationId: "RES-004",
    },
  ]

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesFilter = filter === "all" || invoice.status === filter
    const matchesSearch =
      invoice.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case "paid":
        return <CheckCircle size={16} />
      case "pending":
        return <Clock size={16} />
      case "overdue":
        return <AlertCircle size={16} />
      default:
        return <FileText size={16} />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "green"
      case "pending":
        return "orange"
      case "overdue":
        return "red"
      default:
        return "gray"
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case "paid":
        return "Payée"
      case "pending":
        return "En attente"
      case "overdue":
        return "En retard"
      default:
        return status
    }
  }

  const totalAmount = filteredInvoices.reduce((sum, invoice) => sum + invoice.amount, 0)
  const paidAmount = filteredInvoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0)
  const pendingAmount = filteredInvoices
    .filter((inv) => inv.status !== "paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0)

  const exportToPDF = () => {
    console.log("Exporting to PDF...")
    // PDF export logic would go here
  }

  const exportToCSV = () => {
    const csvContent = [
      ["ID", "Lieu", "Date", "Montant", "Statut", "Méthode de paiement"],
      ...filteredInvoices.map((inv) => [
        inv.id,
        inv.venue,
        inv.date,
        `${inv.amount.toFixed(2)}MAD`,
        getStatusText(inv.status),
        inv.paymentMethod || "N/A",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "factures.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="invoices" style={{paddingTop:"100px",margin:"30px"}}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h2 className="page-title">Mes Factures</h2>
          <p className="page-subtitle">Gérez vos factures et paiements</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={exportToCSV}>
            <Download size={16} />
            Export CSV
          </button>
          <button className="btn btn-ghost" onClick={exportToPDF}>
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon blue">
            <DollarSign size={24} />
          </div>
          <div className="summary-content">
            <h3 className="summary-value">{totalAmount.toFixed(2)}MAD</h3>
            <p className="summary-label">Total des factures</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon green">
            <CheckCircle size={24} />
          </div>
          <div className="summary-content">
            <h3 className="summary-value">{paidAmount.toFixed(2)}MAD</h3>
            <p className="summary-label">Montant payé</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon orange">
            <Clock size={24} />
          </div>
          <div className="summary-content">
            <h3 className="summary-value">{pendingAmount.toFixed(2)}MAD</h3>
            <p className="summary-label">En attente</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-container">
          <Search size={16} />
          <input
            type="text"
            placeholder="Rechercher par lieu ou numéro de facture..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-tabs">
          <button className={`filter-tab ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            Toutes ({invoices.length})
          </button>
          <button className={`filter-tab ${filter === "paid" ? "active" : ""}`} onClick={() => setFilter("paid")}>
            Payées ({invoices.filter((i) => i.status === "paid").length})
          </button>
          <button className={`filter-tab ${filter === "pending" ? "active" : ""}`} onClick={() => setFilter("pending")}>
            En attente ({invoices.filter((i) => i.status === "pending").length})
          </button>
          <button className={`filter-tab ${filter === "overdue" ? "active" : ""}`} onClick={() => setFilter("overdue")}>
            En retard ({invoices.filter((i) => i.status === "overdue").length})
          </button>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="invoices-table-container">
        <table className="invoices-table">
          <thead>
            <tr>
              <th>Facture</th>
              <th>Lieu</th>
              <th>Date</th>
              <th>Échéance</th>
              <th>Montant</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((invoice) => (
              <tr key={invoice.id}>
                <td>
                  <div className="invoice-id">
                    <FileText size={16} />
                    <span>{invoice.id}</span>
                  </div>
                </td>
                <td>
                  <div className="venue-cell">
                    <span className="venue-name">{invoice.venue}</span>
                    <span className="reservation-id">Rés. {invoice.reservationId}</span>
                  </div>
                </td>
                <td>
                  <div className="date-cell">
                    <Calendar size={14} />
                    {new Date(invoice.date).toLocaleDateString("fr-FR")}
                  </div>
                </td>
                <td>
                  <div className="date-cell">
                    <Calendar size={14} />
                    {new Date(invoice.dueDate).toLocaleDateString("fr-FR")}
                  </div>
                </td>
                <td>
                  <span className="amount">{invoice.amount.toFixed(2)}MAD</span>
                </td>
                <td>
                  <div className={`status-badge status-${getStatusColor(invoice.status)}`}>
                    {getStatusIcon(invoice.status)}
                    {getStatusText(invoice.status)}
                  </div>
                </td>
                <td>
                  <div className="table-actions">
                    <button className="btn btn-ghost btn-sm">
                      <Eye size={14} />
                      Voir
                    </button>
                    <button className="btn btn-ghost btn-sm">
                      <Download size={14} />
                      PDF
                    </button>
                    {invoice.status !== "paid" && (
                      <button className="btn btn-primary btn-sm">
                        <CreditCard size={14} />
                        Payer
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredInvoices.length === 0 && (
        <div className="empty-state">
          <FileText size={48} />
          <h3>Aucune facture trouvée</h3>
          <p>Aucune facture ne correspond à vos critères de recherche</p>
        </div>
      )}
    </div>
  )
}
