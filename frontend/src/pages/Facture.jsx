"use client"

import { useState } from "react"
import { useEffect } from "react"
import "../assets/css/globals.css"
// ... existing code ...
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
} from "lucide-react";
import PaymentModal from "./PaymentModal"; // Import the PaymentModal component

export default function Invoices() {
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)
  const [paymentModalOpen, setPaymentModalOpen] = useState(false); // State to manage modal visibility
  const [selectedInvoice, setSelectedInvoice] = useState(null); // State to store the selected invoice

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/invoices") // adjust URL as needed
        const data = await response.json()
        setInvoices(data)
      } catch (error) {
        console.error("Erreur lors du chargement des factures", error)
      } finally {
        setLoading(false)
      }
    }

    fetchInvoices()
  }, [])

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesFilter = filter === "all" || invoice.status === filter;
    const matchesSearch =
      // Access venue name through the reservation relationship
      invoice.reservation?.local?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      // Access invoice ID using invoice_number
      invoice.invoice_number.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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

  // Ensure invoice.amount is treated as a number
  const totalAmount = filteredInvoices.reduce((sum, invoice) => sum + parseFloat(invoice.amount || 0), 0);
  const paidAmount = filteredInvoices
    .filter((inv) => inv.status === "paid")
    // Ensure invoice.amount is treated as a number
    .reduce((sum, invoice) => sum + parseFloat(invoice.amount || 0), 0);
  const pendingAmount = filteredInvoices
    .filter((inv) => inv.status !== "paid")
    // Ensure invoice.amount is treated as a number
    .reduce((sum, invoice) => sum + parseFloat(invoice.amount || 0), 0);


  const exportToPDF = () => {
    console.log("Exporting to PDF...")
    // PDF export logic would go here
  }

  const exportToCSV = () => {
    const csvContent = [
      ["ID", "Lieu", "Date", "Montant", "Statut", "Méthode de paiement"],
      ...filteredInvoices.map((inv) => [
        inv.invoice_number, // Use invoice_number for CSV ID
        inv.reservation?.local?.name || "N/A", // Use venue name
        new Date(inv.created_at).toLocaleDateString("fr-FR"), // Use created_at for date
        `${parseFloat(inv.amount || 0).toFixed(2)}MAD`, // Use parsed amount
        getStatusText(inv.status),
        // Assuming payment method might be on the invoice or reservation
        inv.payment_method || inv.reservation?.payment_method || "N/A", // Adjust based on where payment method is stored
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

  // Function to handle "Payer" button click
  const handlePayButtonClick = (invoice) => {
    setSelectedInvoice(invoice);
    setPaymentModalOpen(true);
  };

  // Function to close the payment modal
  const handleClosePaymentModal = () => {
    setSelectedInvoice(null); // Clear selected invoice
    setPaymentModalOpen(false);
    // Optionally, refresh invoices after a successful payment
    // fetchInvoices();
  };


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
            {loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>Chargement des factures...</td>
              </tr>
            ) : filteredInvoices.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>Aucune facture trouvée</td>
              </tr>
            ) : (
              filteredInvoices.map((invoice) => (
                <tr key={invoice.id}> {/* Assuming invoice still has a unique 'id' */}
                  <td>
                    <div className="invoice-id">
                      <FileText size={16} />
                      {/* Display invoice_number */}
                      <span>{invoice.invoice_number}</span>
                    </div>
                  </td>
                  <td>
                    <div className="venue-cell">
                      {/* Display venue name through the reservation relationship */}
                      <span className="venue-name">{invoice.reservation?.local?.name}</span>
                      {/* Display reservation ID */}
                      <span className="reservation-id">Rés. {invoice.reservation_id}</span> {/* Use reservation_id from invoice */}
                    </div>
                  </td>
                  <td>
                    <div className="date-cell">
                      <Calendar size={14} />
                      {/* Assuming 'date' is the correct field for invoice date */}
                      {new Date(invoice.created_at).toLocaleDateString("fr-FR")} {/* Use created_at as invoice date */}
                    </div>
                  </td>
                  <td>
                    <div className="date-cell">
                      <Calendar size={14} />
                      {/* Assuming 'due_date' is the correct field for due date */}
                      {new Date(invoice.due_date).toLocaleDateString("fr-FR")} {/* Use due_date from invoice */}
                    </div>
                  </td>
                  <td>
                    {/* Ensure invoice.amount is parsed as a float before calling toFixed */}
                    <span className="amount">{parseFloat(invoice.amount || 0).toFixed(2)}MAD</span>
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
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handlePayButtonClick(invoice)} // Add onClick handler
                        >
                          <CreditCard size={14} />
                          Payer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filteredInvoices.length === 0 && !loading && (
        <div className="empty-state">
          <FileText size={48} />
          <h3>Aucune facture trouvée</h3>
          <p>Aucune facture ne correspond à vos critères de recherche</p>
        </div>
      )}

      {/* Payment Modal */}
      {/* Pass the selected invoice data to the PaymentModal */}
      {selectedInvoice && (
        <PaymentModal
          isOpen={paymentModalOpen}
          onClose={handleClosePaymentModal}
          venue={selectedInvoice.reservation?.local} // Pass the related local/venue data
          bookingDetails={{
            // Map relevant invoice/reservation details to bookingDetails structure
            date: new Date(selectedInvoice.reservation?.date).toLocaleDateString('en-CA'), // Format date to YYYY-MM-DD
            time: selectedInvoice.reservation?.time,
            guests: selectedInvoice.reservation?.number_of_guests, // Assuming number_of_guests field
            duration: selectedInvoice.reservation?.duration, // Assuming duration field
             // Pass the invoice amount as the price for the modal to use
            price: parseFloat(selectedInvoice.amount || 0)
          }}
          invoice={selectedInvoice} // Optionally pass the full invoice object
        />
      )}
    </div>
  )
}