"use client"

import { useState } from "react"
import { X, CreditCard, Smartphone, Building, Shield, Lock, Check } from "lucide-react"
import "../assets/css/PaymentModal.css"

export default function PaymentModal({ isOpen, onClose, venue, bookingDetails, invoice }) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })
  const [billingAddress, setBillingAddress] = useState({
    street: "",
    city: "",
    postalCode: "",
    country: "France",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  const paymentMethods = [
    {
      id: "card",
      name: "Carte Bancaire",
      icon: CreditCard,
      description: "Visa, Mastercard, American Express",
    },
    {
      id: "paypal",
      name: "PayPal",
      icon: Smartphone,
      description: "Paiement sécurisé avec PayPal",
    },
    {
      id: "bank",
      name: "Virement Bancaire",
      icon: Building,
      description: "Virement SEPA instantané",
    },
  ]

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  const handleCardInputChange = (field, value) => {
    let formattedValue = value
    if (field === "number") {
      formattedValue = formatCardNumber(value)
    } else if (field === "expiry") {
      formattedValue = formatExpiry(value)
    } else if (field === "cvv") {
      formattedValue = value.replace(/\D/g, "").substring(0, 4)
    }

    setCardData((prev) => ({
      ...prev,
      [field]: formattedValue,
    }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (paymentMethod === "card") {
      if (!cardData.number || cardData.number.replace(/\s/g, "").length < 16) {
        newErrors.number = "Numéro de carte invalide"
      }
      if (!cardData.expiry || cardData.expiry.length < 5) {
        newErrors.expiry = "Date d'expiration invalide"
      }
      if (!cardData.cvv || cardData.cvv.length < 3) {
        newErrors.cvv = "CVV invalide"
      }
      if (!cardData.name.trim()) {
        newErrors.name = "Nom du titulaire requis"
      }
    }

    if (!billingAddress.street.trim()) {
      newErrors.street = "Adresse requise"
    }
    if (!billingAddress.city.trim()) {
      newErrors.city = "Ville requise"
    }
    if (!billingAddress.postalCode.trim()) {
      newErrors.postalCode = "Code postal requis"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async () => {
    if (!validateForm()) return

    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    setIsProcessing(false)
    setPaymentSuccess(true)

    // Auto close after success
    setTimeout(() => {
      setPaymentSuccess(false)
      onClose()
    }, 2000)
  }

  const calculateTotal = () => {
    const subtotal = venue?.price * bookingDetails?.duration || 0
    const tax = subtotal * 0.2 // 20% TVA
    const serviceFee = 5
    return {
      subtotal,
      tax,
      serviceFee,
      total: subtotal + tax + serviceFee,
    }
  }

  const pricing = calculateTotal()

  if (!isOpen) return null

  // Use invoice amount directly if available, otherwise fallback to original calculation
  const amountToPay = invoice ? parseFloat(invoice.amount || 0) : (venue?.price_per_hour * bookingDetails?.duration || 0) + (venue?.price_per_hour * bookingDetails?.duration || 0) * 0.2 + 5;

  // Determine the data source for the summary (prefer invoice if provided)
  const summaryVenue = invoice?.reservation?.local || venue;
  const summaryBookingDetails = invoice?.reservation || bookingDetails;
  const displayAmount = invoice ? parseFloat(invoice.amount || 0) : (amountToPay); // Use invoice amount for display if available

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal">
        <div className="payment-header">
          <h2>Finaliser la réservation</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="payment-content">
          {paymentSuccess ? (
            <div className="payment-success">
              <div className="success-icon">
                <Check size={48} />
              </div>
              <h3>Paiement réussi !</h3>
              <p>Votre {invoice ? "facture" : "réservation"} a été confirmée</p>
              <div className="success-details">
                {invoice && <p>Numéro de Facture: <strong>{invoice.invoice_number}</strong></p>}
                <p>Un email de confirmation vous a été envoyé</p>
              </div>
            </div>
          ) : (
            <>
              {/* Booking/Invoice Summary */}
              <div className="booking-summary">
                <h3>Récapitulatif {invoice ? `Facture ${invoice.invoice_number}` : "Réservation"}</h3>
                <div className="venue-info">
                  <img src={summaryVenue?.images?.[0]?.image_url ? `http://127.0.0.1:8000/${summaryVenue.images[0].image_url}` : "/placeholder.svg"} alt={summaryVenue?.name} />
                  <div className="venue-details">
                    <h4>{summaryVenue?.name}</h4>
                    <p>{summaryVenue?.address}, {summaryVenue?.city}</p>
                    <div className="booking-details">
                      <span>📅 {summaryBookingDetails?.date ? new Date(summaryBookingDetails.date).toLocaleDateString("fr-FR") : "N/A"}</span>
                      <span>🕐 {summaryBookingDetails?.time || "N/A"}</span>
                      <span>👥 {summaryBookingDetails?.number_of_guests || summaryBookingDetails?.guests || "N/A"} personnes</span>
                      {summaryBookingDetails?.duration && <span>⏳ {summaryBookingDetails.duration} heures</span>}
                    </div>
                  </div>
                </div>

                {invoice ? (
                  <div className="price-breakdown">
                    <div className="price-row total">
                      <span>Montant total de la facture</span>
                      <span>€{displayAmount.toFixed(2)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>Sous-total ({summaryBookingDetails?.duration || 0}h)</span>
                      <span>€{(summaryVenue?.price_per_hour * (summaryBookingDetails?.duration || 0) || 0).toFixed(2)}</span>
                    </div>
                    <div className="price-row">
                      <span>TVA (20%)</span>
                      <span>€{((summaryVenue?.price_per_hour * (summaryBookingDetails?.duration || 0) || 0) * 0.2).toFixed(2)}</span>
                    </div>
                    <div className="price-row">
                      <span>Frais de service</span>
                      <span>€{(5).toFixed(2)}</span>
                    </div>
                    <div className="price-row total">
                      <span>Total</span>
                      <span>€{displayAmount.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Methods */}
              <div className="payment-methods">
                <h3>Mode de paiement</h3>
                <div className="methods-grid">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon
                    return (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`method-card ${paymentMethod === method.id ? "selected" : ""}`}
                      >
                        <Icon size={24} />
                        <div className="method-info">
                          <span className="method-name">{method.name}</span>
                          <span className="method-description">{method.description}</span>
                        </div>
                        <div className="method-radio">
                          <div className={`radio ${paymentMethod === method.id ? "checked" : ""}`} />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Payment Form */}
              <div className="payment-form">
                {paymentMethod === "card" && (
                  <div className="card-form">
                    <h4>Informations de carte</h4>
                    <div className="form-grid">
                      <div className="form-group full-width">
                        <label>Numéro de carte</label>
                        <div className="input-with-icon">
                          <CreditCard size={20} />
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={cardData.number}
                            onChange={(e) => handleCardInputChange("number", e.target.value)}
                            maxLength={19}
                            className={errors.number ? "error" : ""}
                          />
                        </div>
                        {errors.number && <span className="error-text">{errors.number}</span>}
                      </div>

                      <div className="form-group">
                        <label>Date d'expiration</label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          value={cardData.expiry}
                          onChange={(e) => handleCardInputChange("expiry", e.target.value)}
                          maxLength={5}
                          className={errors.expiry ? "error" : ""}
                        />
                        {errors.expiry && <span className="error-text">{errors.expiry}</span>}
                      </div>

                      <div className="form-group">
                        <label>CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          value={cardData.cvv}
                          onChange={(e) => handleCardInputChange("cvv", e.target.value)}
                          maxLength={4}
                          className={errors.cvv ? "error" : ""}
                        />
                        {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                      </div>

                      <div className="form-group full-width">
                        <label>Nom du titulaire</label>
                        <input
                          type="text"
                          placeholder="Jean Dupont"
                          value={cardData.name}
                          onChange={(e) => handleCardInputChange("name", e.target.value)}
                          className={errors.name ? "error" : ""}
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="paypal-form">
                    <div className="paypal-info">
                      <Smartphone size={48} />
                      <h4>Paiement PayPal</h4>
                      <p>Vous serez redirigé vers PayPal pour finaliser votre paiement de manière sécurisée.</p>
                    </div>
                  </div>
                )}

                {paymentMethod === "bank" && (
                  <div className="bank-form">
                    <div className="bank-info">
                      <Building size={48} />
                      <h4>Virement Bancaire</h4>
                      <p>
                        Effectuez un virement SEPA vers notre compte bancaire. Les détails vous seront envoyés par
                        email.
                      </p>
                      <div className="bank-details">
                        <p>
                          <strong>IBAN:</strong> FR76 1234 5678 9012 3456 7890 123
                        </p>
                        <p>
                          <strong>BIC:</strong> BNPAFRPPXXX
                        </p>
                        <p>
                          <strong>Référence:</strong> {invoice ? invoice.invoice_number : `RES-${Date.now()}`}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing Address */}
                <div className="billing-address">
                  <h4>Adresse de facturation</h4>
                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label>Adresse</label>
                      <input
                        type="text"
                        placeholder="123 Rue de la Paix"
                        value={billingAddress.street}
                        onChange={(e) => setBillingAddress((prev) => ({ ...prev, street: e.target.value }))}
                        className={errors.street ? "error" : ""}
                      />
                      {errors.street && <span className="error-text">{errors.street}</span>}
                    </div>

                    <div className="form-group">
                      <label>Ville</label>
                      <input
                        type="text"
                        placeholder="Paris"
                        value={billingAddress.city}
                        onChange={(e) => setBillingAddress((prev) => ({ ...prev, city: e.target.value }))}
                        className={errors.city ? "error" : ""}
                      />
                      {errors.city && <span className="error-text">{errors.city}</span>}
                    </div>

                    <div className="form-group">
                      <label>Code postal</label>
                      <input
                        type="text"
                        placeholder="75001"
                        value={billingAddress.postalCode}
                        onChange={(e) => setBillingAddress((prev) => ({ ...prev, postalCode: e.target.value }))}
                        className={errors.postalCode ? "error" : ""}
                      />
                      {errors.postalCode && <span className="error-text">{errors.postalCode}</span>}
                    </div>

                    <div className="form-group">
                      <label>Pays</label>
                      <select
                        value={billingAddress.country}
                        onChange={(e) => setBillingAddress((prev) => ({ ...prev, country: e.target.value }))}
                      >
                        <option value="France">France</option>
                        <option value="Belgique">Belgique</option>
                        <option value="Suisse">Suisse</option>
                        <option value="Luxembourg">Luxembourg</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="security-info">
                <div className="security-badge">
                  <Shield size={20} />
                  <span>Paiement sécurisé SSL</span>
                </div>
                <div className="security-badge">
                  <Lock size={20} />
                  <span>Données cryptées</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="payment-actions">
                <button onClick={onClose} className="btn btn-ghost">
                  Annuler
                </button>
                <button onClick={handlePayment} disabled={isProcessing} className="btn btn-primary payment-btn">
                  {isProcessing ? (
                    <>
                      <div className="spinner" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      Payer €{displayAmount.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
