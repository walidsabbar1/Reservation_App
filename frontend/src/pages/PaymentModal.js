"use client"

import { useState } from "react"
import { X, CreditCard, Smartphone, Building, Shield, Lock, Check, Calendar, Clock, Users, MapPin } from "lucide-react"
import "../assets/css/paymentmodal.css"

export default function PaymentModal({ 
  isOpen, 
  onClose, 
  local, 
  bookingDetails,
  onReservationConfirmed 
}) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [reservationData, setReservationData] = useState(null)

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

  const handlePayment = async () => {
    setIsProcessing(true)
    
    try {
      // Create reservation in backend
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          local_id: local.id,
          start_time: bookingDetails.startDate + 'T' + bookingDetails.startTime + ':00',
          end_time: bookingDetails.endDate + 'T' + bookingDetails.endTime + ':00',
          price_total: local.price_per_day * bookingDetails.duration,
          status: 'confirmed'
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create reservation')
      }

      const data = await response.json()
      setReservationData(data)
      setPaymentSuccess(true)
      
      // Call parent callback if needed
      if (onReservationConfirmed) {
        onReservationConfirmed(data)
      }
    } catch (error) {
      console.error('Payment error:', error)
      // Handle error state here
    } finally {
      setIsProcessing(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal">
        <div className="payment-header">
          <h2>Confirmation de réservation</h2>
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
              <h3>Réservation confirmée !</h3>
              <p>Votre réservation a été enregistrée avec succès</p>
              <div className="success-details">
                <p>N° de réservation: <strong>{reservationData?.reservation_number}</strong></p>
                <p>Un email de confirmation vous a été envoyé</p>
              </div>
            </div>
          ) : (
            <>
              {/* Reservation Summary Section */}
              <div className="reservation-summary">
                <h3>Résumé de la réservation</h3>
                
                <div className="summary-card">
                  <div className="summary-header">
                    <h4>{local.name}</h4>
                    <p><MapPin size={16} /> {local.address}, {local.city}</p>
                  </div>
                  
                  <div className="summary-details">
                    <div className="detail-item">
                      <Calendar size={18} />
                      <div>
                        <span>Dates</span>
                        <p>
                          {new Date(bookingDetails.startDate).toLocaleDateString('fr-FR')} - 
                          {new Date(bookingDetails.endDate).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="detail-item">
                      <Clock size={18} />
                      <div>
                        <span>Heures</span>
                        <p>{bookingDetails.startTime} - {bookingDetails.endTime}</p>
                      </div>
                    </div>
                    
                    <div className="detail-item">
                      <Users size={18} />
                      <div>
                        <span>Capacité</span>
                        <p>Jusqu'à {local.capacity} personnes</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="price-summary">
                    <div className="price-row">
                      <span>{bookingDetails.duration} jours × {local.price_per_day} DH</span>
                      <span>{local.price_per_day * bookingDetails.duration} DH</span>
                    </div>
                    <div className="price-row total">
                      <span>Total</span>
                      <span>{local.price_per_day * bookingDetails.duration} DH</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods Section */}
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
                <button 
                  onClick={handlePayment} 
                  disabled={isProcessing} 
                  className="btn btn-primary payment-btn"
                >
                  {isProcessing ? (
                    <>
                      <div className="spinner" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      Confirmer et payer {local.price_per_day * bookingDetails.duration} DH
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