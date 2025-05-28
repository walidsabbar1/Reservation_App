import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../assets/css/localdetails.css';
import API from '../components/Api';
import AlertModal from './AlertModal';
import { jsPDF } from "jspdf";

const LocalDetails = () => {
  const { id } = useParams();
  const [local, setLocal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('17:00');
  const [displayedMonth, setDisplayedMonth] = useState(new Date().getMonth());
  const [displayedYear, setDisplayedYear] = useState(new Date().getFullYear());
  const [reservation, setReservation] = useState(null)

  const [showReservationModal, setShowReservationModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('paypal');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const [alert, setAlert] = useState({
    show: false,
    title: '',
    message: ''
  });

  const showAlert = (title, message) => {
    setAlert({
      show: true,
      title,
      message
    });
  };

  useEffect(() => {
    const fetchLocal = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/locals/${id}`);
        setLocal(response.data);
      } catch (error) {
        console.error("Error fetching local details:", error);
        setError(error.message || "Failed to load local details");
      } finally {
        setLoading(false);
      }
    };
    fetchLocal();
  }, [id]);

  useEffect(() => {
    if (local) {
      console.log('Local data loaded:', {
        local,
        reservations: local.reservations,
        images: local.images,
        equipment: local.equipment
      });
    }
  }, [local]);

  // Safely access relationships with default empty arrays
  const reservations = local?.reservations || [];
  const images = local?.images || [];
  const equipment = local?.equipment || [];
  const reviews = local?.reviews || [];

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!local) return <div className="not-found">Local not found</div>;

  // Get reserved dates for calendar
  const reservedDates = reservations.map(reservation => {
    const start = new Date(reservation.start_time);
    const end = new Date(reservation.end_time);
    const dates = [];
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }
    return dates;
  }).flat();

  // Calendar rendering functions
  const renderCalendar = () => {
    const days = [];
    const daysInMonth = new Date(displayedYear, displayedMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(displayedYear, displayedMonth, 1).getDay();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty slots for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${displayedYear}-${String(displayedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dateObj = new Date(displayedYear, displayedMonth, day);
      const isReserved = reservedDates.includes(dateStr);
      const isPast = dateObj < today;
      const isStartDate = dateStr === startDate;
      const isEndDate = dateStr === endDate;
      const isInRange = startDate && endDate && dateStr > startDate && dateStr < endDate;

      let dayClass = 'calendar-day';
      if (isPast) dayClass += ' past-day';
      else if (isReserved) dayClass += ' reserved';
      else dayClass += ' available';
      
      if (isStartDate) dayClass += endDate ? ' start-date' : ' single-selected';
      if (isEndDate) dayClass += ' end-date';
      if (isInRange) dayClass += ' in-range';

      days.push(
        <div 
          key={`day-${day}`} 
          className={dayClass}
          onClick={() => !isReserved && !isPast && handleDateClick(dateStr)}
        >
          {day}
          {isReserved && <span className="reserved-badge">Reserved</span>}
          {isStartDate && !endDate && <span className="date-label">Selected</span>}
          {isStartDate && endDate && <span className="date-label">Start</span>}
          {isEndDate && <span className="date-label">End</span>}
        </div>
      );
    }

    return days;
  };

  const handleDateClick = (dateStr) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(dateStr);
      setEndDate('');
    } else if (new Date(dateStr) < new Date(startDate)) {
      setEndDate(startDate);
      setStartDate(dateStr);
    } else {
      setEndDate(dateStr);
    }
  };

  const goToNextMonth = () => {
    setDisplayedMonth(prev => prev === 11 ? 0 : prev + 1);
    if (displayedMonth === 11) setDisplayedYear(prev => prev + 1);
  };

  const goToPrevMonth = () => {
    const now = new Date();
    if (displayedYear > now.getFullYear() || 
        (displayedYear === now.getFullYear() && displayedMonth > now.getMonth())) {
      setDisplayedMonth(prev => prev === 0 ? 11 : prev - 1);
      if (displayedMonth === 0) setDisplayedYear(prev => prev - 1);
    }
  };

  // Get primary image or first image
  const primaryImage = images.find(img => img.is_primary) || images[0];
  const displayedImage = images[selectedImage] || primaryImage;

  // Calculate duration
const duration = startDate && endDate ? 
  Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1 : 
  0

// Handle reservation confirmation
const handleReservationConfirmed = (reservationData) => {
  setReservation(reservationData)
  // You might want to refresh the local data or reservations list here
}

const getDatesBetween = (startDate, endDate) => {
  const dates = [];
  let currentDate = new Date(startDate);
  const end = new Date(endDate);

  while (currentDate <= end) {
    dates.push(currentDate.toISOString().split('T')[0]);
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dates;
};

const handleReserveNow = () => {
  // Basic validation
  if (!startDate) {
    showAlert('Missing Information', 'Please select at least a start date');
    return;
  }

  // Check if end date is before start date
  if (endDate && new Date(endDate) < new Date(startDate)) {
    showAlert('Invalid Dates', 'End date cannot be before start date');
    return;
  }

  // Check if time is valid for same-day reservations
  if (!endDate && endTime <= startTime) {
    showAlert('Invalid Times', 'End time must be after start time');
    return;
  }

  // Check if any selected dates are reserved
  const selectedDates = getDatesBetween(startDate, endDate || startDate);
  const hasReservedDates = selectedDates.some(date => 
    reservedDates.includes(date)
  );

  if (hasReservedDates) {
    showAlert('Date Conflict', 'Some selected dates are already reserved');
    return;
  }

  setShowReservationModal(true);
};

  const confirmReservation = async () => {
  setIsProcessingPayment(true);
  try {
    // Combine date and time
    const startDateTime = `${startDate}T${startTime}:00`;
    const endDateTime = endDate ? `${endDate}T${endTime}:00` : `${startDate}T${endTime}:00`;

    // Validate the time range
    if (new Date(endDateTime) <= new Date(startDateTime)) {
      showAlert('Invalid Time Range', 'End date/time must be after start date/time');
      return;
    }

    const response = await API.post('/reservations', {
      local_id: id,
      start_time: startDateTime,
      end_time: endDateTime,
      payment_method: paymentMethod
    });

    setReservation(response.data);
    setReservationSuccess(true);
    
    // Refresh local data to update calendar
    const localResponse = await API.get(`/locals/${id}`);
    setLocal(localResponse.data);
  } catch (error) {
    console.error("Error creating reservation:", error);
    showAlert('Reservation Failed', error.response?.data?.message || "Failed to create reservation");
  } finally {
    setIsProcessingPayment(false);
  }
};



const calculateDays = () => {
  if (!startDate) return 0;
  
  // If no end date selected, it's a single day reservation
  if (!endDate) return 1;
  
  // For multi-day reservations
  const diff = new Date(endDate) - new Date(startDate);
  return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
};


const generateReservationPDF = () => {
 if (!reservation) return;

  // Constantes pour le style
  const PRIMARY_COLOR = [60, 145, 230]; // #3C91E6 en RGB
  const SECONDARY_COLOR = [100, 100, 100];
  const FONT_NORMAL = 'helvetica';
  const FONT_BOLD = 'helvetica-bold';
  
  // Créer un nouveau document PDF
  const doc = new jsPDF();
  
  // Fonction utilitaire pour ajouter du texte stylisé
  const addText = (text, x, y, options = {}) => {
    const { 
      size = 12, 
      color = [0, 0, 0], 
      font = FONT_NORMAL, 
      align = 'left' 
    } = options;
    
    doc.setFont(font);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.text(text, x, y, { align });
  };

  // Ajouter le logo
  doc.addImage(`${window.location.origin}/ldl-logo.png`, 'PNG', 10, 10, 30, 30);

  // Section En-tête
  addText('Confirmation de Réservation', 105, 30, {  // Augmentation de la position Y de 20 à 30
    size: 20,
    color: PRIMARY_COLOR,
    font: FONT_BOLD,
    align: 'center'
  });
  
  // Séparateur de ligne avec plus d'espace
  doc.setDrawColor(...PRIMARY_COLOR);
  doc.line(15, 40, 195, 40);  

  // Section Informations sur le Local - Déplacée plus bas
  addText('Informations sur le Local', 15, 55, { 
    size: 14,
    color: PRIMARY_COLOR,
    font: FONT_BOLD
  });
  
  addText(`Nom: ${local.name}`, 15, 65);  // Augmentation de la position Y de 45 à 65
  addText(`Adresse: ${local.address}, ${local.city} ${local.zip_code}`, 15, 75);  
  addText(`Capacité: ${local.capacity} personnes`, 15, 85);  

  // Section Détails de la Réservation avec plus d'espace
  addText('Détails de la Réservation', 15, 105, {  
    size: 14,
    color: PRIMARY_COLOR,
    font: FONT_BOLD
  });
  
  const days = calculateDays();
  const reservationDetails = [
    `N° de Réservation: ${reservation.reservation_number}`,
    `Dates: ${new Date(reservation.start_time).toLocaleDateString()} - ${new Date(reservation.end_time).toLocaleDateString()}`,
    `Heure: ${new Date(reservation.start_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - ${new Date(reservation.end_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`,
    `Durée: ${days} jour${days !== 1 ? 's' : ''}`,
    `Prix Total: ${local.price_per_day * days} DH`,
    `Méthode de Paiement: ${reservation.payment_method}`
  ];
  
  // Ajouter les détails de réservation avec plus d'espace
  reservationDetails.forEach((detail, index) => {
    addText(detail, 15, 115 + (index * 12));  // 90 → 115 et espacement augmenté de 10 à 12
  });

  // Pied de page
  addText(`Généré le ${new Date().toLocaleDateString()}`, 15, 280, {
    size: 10,
    color: SECONDARY_COLOR
  });

  // Sauvegarder le PDF
  doc.save(`reservation_${reservation.reservation_number}.pdf`);
};

  return (
    <div className="local-details-container">
      <br></br><br></br><br></br><br></br>
      <div className="local-header">
        <h1>{local.name}</h1>
        {local.category && (
          <div className="category-badge">{local.category.name}</div>
        )}
      </div>

      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="image-gallery">
          <div className="main-image">
            <img 
              src={displayedImage?.image_url} 
              alt={local.name}
            />
          </div>
          <div className="thumbnail-container">
            {images.map((img, index) => (
              <img
                key={index}
                src={img.image_url}
                alt={`Thumbnail ${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Local Information Section */}
      <div className="info-card">
        <h2>Local Information</h2>
        <div className="info-grid">
          <InfoItem label="Address" value={`${local.address}, ${local.city} ${local.zip_code}`} />
          <InfoItem label="Capacity" value={`${local.capacity} people`} />
          <InfoItem 
            label="Price" 
            value={`${local.price_per_hour} DH/hour or ${local.price_per_day} DH/day`} 
          />
          <InfoItem 
            label="Opening Hours" 
            value={`${local.opening_time.slice(0, 5)} - ${local.closing_time.slice(0, 5)}`} 
          />
          <InfoItem 
            label="Status" 
            value={
              <span className={local.is_active ? 'active-status' : 'inactive-status'}>
                {local.is_active ? 'Active' : 'Inactive'}
              </span>
            } 
          />
          {local.admin && (
            <InfoItem label="Managed by" value={local.admin.name} />
          )}
        </div>
        
        <div className="description-section">
          <h3>Description</h3>
          <p>{local.description}</p>
        </div>
        
        {equipment.length > 0 && (
          <div className="equipment-section">
            <h3>Equipment</h3>
            <ul>
              {equipment.map((item, index) => (
                <li key={`equip-${index}`}>{item.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Reservation Planning Section */}
      <div className="planning-card">
        <h2>Reservation Planning</h2>
        
        <div className="calendar-section">
          <h3>Availability Calendar</h3>
          <div className="calendar-header">
            <button 
              className="nav-button" 
              onClick={goToPrevMonth}
              disabled={displayedMonth === new Date().getMonth() && displayedYear === new Date().getFullYear()}
            >
              &lt;
            </button>
            <h4>
              {new Date(displayedYear, displayedMonth).toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </h4>
            <button className="nav-button" onClick={goToNextMonth}>
              &gt;
            </button>
          </div>
          
          <div className="calendar-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="calendar-day-header">{day}</div>
            ))}
            {renderCalendar()}
          </div>
          
          <CalendarLegend />
        </div>
        
        <ReservationForm 
          startDate={startDate}
          endDate={endDate}
          startTime={startTime}
          endTime={endTime}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onStartTimeChange={setStartTime}
          onEndTimeChange={setEndTime}
          pricePerDay={local.price_per_day}
          onReserveNow={handleReserveNow}
          calculateDays={calculateDays}
        />
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 ? (
        <div className="reviews-card">
          <h2>Reviews</h2>
          <div className="reviews-list">
            {reviews.map(review => (
              <ReviewItem 
                key={review.id}
                rating={review.rating}
                commentaire={review.commentaire}
                user={review.user}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="reviews-card">
          <h2>Reviews</h2>
          <p>No reviews yet.</p>
        </div>
      )}



      <AlertModal
            show={alert.show}
            title={alert.title}
            message={alert.message}
            onClose={() => setAlert({...alert, show: false})}
          />


      {/* Reservation Modal */}
      {showReservationModal && (
        <div className="modal-overlay">
          <div className="reservation-modal">
            <button 
              className="close-modal"
              onClick={() => {
                setShowReservationModal(false);
                setReservationSuccess(false);
              }}
            >
              &times;
            </button>
            
            <h2>Confirm Your Reservation</h2>
            
            {!reservationSuccess ? (
              <>
                <div className="reservation-summary">
                  <h3>Reservation Details</h3>
                  <p><strong>Local:</strong> {local.name}</p>
                  <p><strong>Date:</strong> {startDate}</p>
                  <p><strong>Time:</strong> {startTime} to {endTime}</p>
                  <p><strong>Duration:</strong> {calculateDays()} day{calculateDays() !== 1 ? 's' : ''}</p>
                  <p><strong>Total Price:</strong> {local.price_per_day * calculateDays()} DH</p>
                </div>

                <div className="payment-section">
                  <h3>Payment Method</h3>
                  <div className="payment-methods">
                    <label>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                      />
                      <img 
                        src="https://www.paypalobjects.com/webstatic/mktg/Logo/pp-logo-100px.png" 
                        alt="PayPal" 
                        className="payment-logo"
                      />
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={() => setPaymentMethod('cash')}
                      />
                      <span>Cash on Arrival</span>
                    </label>
                  </div>
                </div>

                <div className="modal-actions">
                  <button 
                    className="cancel-button"
                    onClick={() => setShowReservationModal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    className="confirm-button"
                    onClick={confirmReservation}
                    disabled={isProcessingPayment}
                  >
                    {isProcessingPayment ? 'Processing...' : 'Confirm & Pay'}
                  </button>
                </div>
              </>
            ) : (
              <div className="reservation-success">
                <div className="success-icon">✓</div>
                <h3>Reservation Confirmed!</h3>
                <p>Your reservation has been successfully created.</p>
                <p>Reservation #: {reservation.reservation_number}</p>
                {paymentMethod === 'paypal' && (
                  <p>Payment processed successfully via PayPal.</p>
                )}
                <button 
                    className="download-button"
                    onClick={generateReservationPDF}
                  >
                    Download Reservation Details (PDF)
                  </button>
                  <button 
                    className="close-success"
                    onClick={() => setShowReservationModal(false)}
                  >
                    Close
                  </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-components for better organization
const InfoItem = ({ label, value }) => (
  <div className="info-item">
    <span className="info-label">{label}:</span>
    <span className="info-value">{value}</span>
  </div>
);

const CalendarLegend = () => (
  <div className="calendar-legend">
    {[
      { color: 'available', label: 'Available' },
      { color: 'reserved', label: 'Reserved' },
      { color: 'start-date', label: 'Start Date' },
      { color: 'end-date', label: 'End Date' },
      { color: 'in-range', label: 'Selected Range' }
    ].map(item => (
      <div key={item.label} className="legend-item">
        <div className={`legend-color ${item.color}`}></div>
        <span>{item.label}</span>
      </div>
    ))}
  </div>
);



const ReservationForm = ({
  startDate,
  endDate,
  startTime,
  endTime,
  onStartDateChange,
  onEndDateChange,
  onStartTimeChange,
  onEndTimeChange,
  pricePerDay,
  onReserveNow,
  calculateDays
   
}) => {



  return (
    <div className="reservation-form">
      <br></br><br></br><br></br>
      <h3>Reservation Details</h3>
      <div className="form-row">
        <div className="form-group">
          <label>Start Date:</label>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => {
              onStartDateChange(e.target.value);
              if (endDate && new Date(e.target.value) > new Date(endDate)) {
                onEndDateChange(e.target.value);
              }
            }} 
          />
        </div>
        <TimeSelect 
          label="Start Time"
          value={startTime}
          onChange={onStartTimeChange}
          startHour={8}
          endHour={20}
        />
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>End Date:</label>
          <input 
            type="date" 
            value={endDate} 
            min={startDate}
            onChange={(e) => {
              onEndDateChange(e.target.value);
              if (startDate && new Date(e.target.value) < new Date(startDate)) {
                onStartDateChange(e.target.value);
              }
            }} 
            disabled={!startDate}
          />
        </div>
        <TimeSelect 
          label="End Time"
          value={endTime}
          onChange={onEndTimeChange}
          startHour={8}
          endHour={20}
        />
      </div>
      
      <div className="price-calculation">
        <h4>Estimated Price:</h4>
        {startDate ? (
          <div>
            <p>Days: {calculateDays()}</p>
            <p className="total-price">
              Total: {pricePerDay * calculateDays()} DH
            </p>
          </div>
        ) : (
          <p>Select dates to see pricing</p>
        )}
      </div>
      
      <button className="reserve-button" onClick={onReserveNow}>Reserve Now</button>
    </div>
  );
};

const TimeSelect = ({ label, value, onChange, startHour, endHour }) => {
  const hours = Array.from(
    { length: endHour - startHour + 1 }, 
    (_, i) => startHour + i
  );

  return (
    <div className="form-group">
      <label>{label}:</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {hours.map(hour => (
          <option key={hour} value={`${String(hour).padStart(2, '0')}:00`}>
            {`${String(hour).padStart(2, '0')}:00`}
          </option>
        ))}
      </select>
    </div>
  );
};

const ReviewItem = ({ rating, commentaire, user }) => (
  <div className="review-item">
    <div className="review-rating">
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </div>
    <p className="review-comment">"{commentaire}"</p>
    <div className="review-author">- {user?.prenom || user?.name || 'Anonymous'}</div>
  </div>
);

export default LocalDetails; 