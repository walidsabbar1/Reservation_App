import React, { useState } from 'react';
import '../assets/css/localdetails.css';

const LocalDetails = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('17:00');
  const [selectionStep, setSelectionStep] = useState(0);
  const [displayedMonth, setDisplayedMonth] = useState(new Date().getMonth());
  const [displayedYear, setDisplayedYear] = useState(new Date().getFullYear());
  const [selectionStartMonth, setSelectionStartMonth] = useState(null);

  const localData = {
    id: 1,
    name: 'Modern Conference Room',
    description: 'A spacious conference room with modern amenities, perfect for business meetings, presentations, and team gatherings.',
    category: {
      id: 2,
      name: 'Conference Room'
    },
    capacity: 20,
    price_per_hour: 25,
    price_per_day: 150,
    opening_time: '08:00:00',
    closing_time: '20:00:00',
    address: '123 Business Center',
    city: 'Downtown',
    zip_code: '10001',
    latitude: 40.7128,
    longitude: -74.0060,
    is_active: true,
    admin: {
      id_admin: 1,
      name: 'Admin User'
    },
    equipment: [
      { id: 1, name: 'Projector' },
      { id: 2, name: 'Whiteboard' },
      { id: 3, name: 'Video Conferencing' }
    ],
    images: [
      { id: 1, image_url: '/images/locals/local1.jpg', is_primary: true, order: 1 },
      { id: 2, image_url: '/images/locals/local2.jpg', is_primary: false, order: 2 },
      { id: 3, image_url: '/images/locals/local3.jpg', is_primary: false, order: 3 },
      { id: 4, image_url: '/images/locals/local4.jpg', is_primary: false, order: 4 },
      { id: 5, image_url: '/images/locals/local5.jpg', is_primary: false, order: 5 }
    ],
    reservations: [
      { 
        id: 1, 
        start_time: '2023-06-15 09:00:00', 
        end_time: '2023-06-15 17:00:00',
        status: 'confirmed'
      },
      { 
        id: 2, 
        start_time: '2023-06-16 10:00:00', 
        end_time: '2023-06-16 14:00:00',
        status: 'confirmed'
      },
      { 
        id: 3, 
        start_time: '2023-06-20 08:00:00', 
        end_time: '2023-06-21 20:00:00',
        status: 'confirmed'
      }
    ],
    reviews: [
      { id: 1, rating: 5, comment: 'Excellent space for our team meeting', user_name: 'John D.' },
      { id: 2, rating: 4, comment: 'Great location and amenities', user_name: 'Sarah M.' }
    ]
  };




  // Get reserved dates for calendar
  const reservedDates = localData.reservations.map(reservation => {
    const startDate = new Date(reservation.start_time);
    const endDate = new Date(reservation.end_time);
    const dates = [];
    
    // Add all dates between start and end
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }
    
    return dates;
  }).flat();

  // Calendar logic
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const handleDateClick = (dateStr) => {
    const clickedDate = new Date(dateStr);
    
    if (!startDate) {
      // First selection
      setStartDate(dateStr);
      setEndDate('');
      setSelectionStartMonth(displayedMonth);
      setSelectionStep(1);
    } else if (!endDate) {
      // Second selection
      const currentStart = new Date(startDate);
      
      if (clickedDate.getTime() === currentStart.getTime()) {
        // Same date clicked
        setStartDate(dateStr);
        setEndDate('');
      } else if (clickedDate < currentStart) {
        // Earlier date clicked
        setStartDate(dateStr);
        setEndDate(startDate);
      } else {
        // Later date clicked
        setEndDate(dateStr);
      }
      setSelectionStep(2);
    } else {
      // Start new selection
      setStartDate(dateStr);
      setEndDate('');
      setSelectionStartMonth(displayedMonth);
      setSelectionStep(1);
    }
  };


// Update the calendar day rendering
const renderCalendar = () => {
    const days = [];
    const daysInMonth = new Date(displayedYear, displayedMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(displayedYear, displayedMonth, 1).getDay();

    // Get today's date for comparison
    const currentDate = new Date();
    const today = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

    // Empty slots for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${displayedYear}-${String(displayedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isReserved = reservedDates.includes(dateStr);
      const thisDay = new Date(displayedYear, displayedMonth, day);
      const isPast = thisDay < today;
      
      // Check if this date is part of the selection (even if in different month)
      const isStartDate = dateStr === startDate;
      const isEndDate = dateStr === endDate;
      const isSingleDay = isStartDate && !endDate;
      const isInRange = startDate && endDate && 
                       dateStr > startDate && 
                       dateStr < endDate;
      
      let dayClass = 'calendar-day';
      if (isPast) {
        dayClass += ' past-day';
      } else if (isReserved) {
        dayClass += ' reserved';
      } else {
        dayClass += ' available';
      }
      
      if (isSingleDay) dayClass += ' single-selected';
      if (isStartDate && endDate) dayClass += ' start-date';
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
          {isSingleDay && <span className="date-label">Selected</span>}
          {isStartDate && endDate && <span className="date-label">Start</span>}
          {isEndDate && <span className="date-label">End</span>}
        </div>
      );
    }

    return days;
  };


  // Month navigation with selection awareness
  const goToNextMonth = () => {
    if (displayedMonth === 11) {
      setDisplayedMonth(0);
      setDisplayedYear(displayedYear + 1);
    } else {
      setDisplayedMonth(displayedMonth + 1);
    }
  };

  const goToPrevMonth = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    if (displayedYear > currentYear || 
        (displayedYear === currentYear && displayedMonth > currentMonth)) {
      if (displayedMonth === 0) {
        setDisplayedMonth(11);
        setDisplayedYear(displayedYear - 1);
      } else {
        setDisplayedMonth(displayedMonth - 1);
      }
    }
  };

  // Add a function to navigate to the month of the start date if it exists
  const navigateToStartDateMonth = () => {
    if (startDate) {
      const start = new Date(startDate);
      setDisplayedMonth(start.getMonth());
      setDisplayedYear(start.getFullYear());
    }
  };


  // Get primary image or first image if no primary
  const primaryImage = localData.images.find(img => img.is_primary) || localData.images[0];
  const displayedImage = localData.images[selectedImage] || primaryImage;

  return (
    <div className="local-details-container">
        <br></br><br></br><br></br><br></br>
      <h1>{localData.name}</h1>
      <div className="category-badge">{localData.category.name}</div>
      

      
      {/* Local Info Card */}
      <div className="info-card">
        <h2>Local Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Address:</span>
            <span className="info-value">{localData.address}, {localData.city} {localData.zip_code}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Capacity:</span>
            <span className="info-value">{localData.capacity} people</span>
          </div>
          <div className="info-item">
            <span className="info-label">Price:</span>
            <span className="info-value">
              {localData.price_per_hour}€/hour or {localData.price_per_day}€/day
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Opening Hours:</span>
            <span className="info-value">
              {localData.opening_time.slice(0, 5)} - {localData.closing_time.slice(0, 5)}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Status:</span>
            <span className="info-value">
              {localData.is_active ? (
                <span className="active-status">Active</span>
              ) : (
                <span className="inactive-status">Inactive</span>
              )}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Managed by:</span>
            <span className="info-value">{localData.admin.name}</span>
          </div>
        </div>
        
        <div className="description">
          <h3>Description</h3>
          <p>{localData.description}</p>
        </div>
        
        <div className="equipment">
          <h3>Equipment</h3>
          <ul>
            {localData.equipment.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      </div>
      
      
      
      {/* Planning Card */}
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
    <h4>{new Date(displayedYear, displayedMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
    <button className="nav-button" onClick={goToNextMonth}>&gt;</button>
    
  </div>
          <div className="calendar-grid">
            <div className="calendar-day-header">Sun</div>
            <div className="calendar-day-header">Mon</div>
            <div className="calendar-day-header">Tue</div>
            <div className="calendar-day-header">Wed</div>
            <div className="calendar-day-header">Thu</div>
            <div className="calendar-day-header">Fri</div>
            <div className="calendar-day-header">Sat</div>
            {renderCalendar()}
          </div>
          <div className="calendar-legend">
            <div className="legend-item">
              <div className="legend-color available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="legend-color reserved"></div>
              <span>Reserved</span>
            </div>
            <div className="legend-item">
              <div className="legend-color start-date"></div>
              <span>Start Date</span>
            </div>
            <div className="legend-item">
              <div className="legend-color end-date"></div>
              <span>End Date</span>
            </div>
            <div className="legend-item">
              <div className="legend-color in-range"></div>
              <span>Selected Range</span>
            </div>
          </div>
        </div>
        
        <div className="reservation-form">
          <h3>Reservation Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date (Début):</label>
              <input 
                type="date" 
                value={startDate} 
                onChange={(e) => {
                  setStartDate(e.target.value);
                  // If end date is before new start date, reset end date
                  if (endDate && new Date(e.target.value) > new Date(endDate)) {
                    setEndDate(e.target.value);
                  }
                }} 
              />
            </div>
            <div className="form-group">
              <label>Start Time:</label>
              <select value={startTime} onChange={(e) => setStartTime(e.target.value)}>
                {Array.from({ length: 13 }, (_, i) => {
                  const hour = 8 + i;
                  return hour <= 20 ? (
                    <option key={`start-${hour}`} value={`${String(hour).padStart(2, '0')}:00`}>
                      {String(hour).padStart(2, '0')}:00
                    </option>
                  ) : null;
                })}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>End Date (Fin):</label>
              <input 
                type="date" 
                value={endDate} 
                onChange={(e) => {
                  setEndDate(e.target.value);
                  // If start date is after new end date, reset start date
                  if (startDate && new Date(e.target.value) < new Date(startDate)) {
                    setStartDate(e.target.value);
                  }
                }} 
                min={startDate}
              />
            </div>
            <div className="form-group">
              <label>End Time:</label>
              <select value={endTime} onChange={(e) => setEndTime(e.target.value)}>
                {Array.from({ length: 13 }, (_, i) => {
                  const hour = 8 + i;
                  return hour <= 20 ? (
                    <option key={`end-${hour}`} value={`${String(hour).padStart(2, '0')}:00`}>
                      {String(hour).padStart(2, '0')}:00
                    </option>
                  ) : null;
                })}
              </select>
            </div>
          </div>
          
          <div className="price-calculation">
            <h4>Estimated Price:</h4>
            {startDate && endDate ? (
              <div>
                <p>Days: {Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1}</p>
                <p className="total-price">Total: {localData.price_per_day * (Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1)} Dh</p>
              </div>
            ) : (
              <p>Select dates to see pricing</p>
            )}
          </div>
          
          <button className="reserve-button">Reserve Now</button>
        </div>
      </div>
      {/* Reviews Section */}
      <div className="reviews-card">
        <h2>Reviews</h2>
        {localData.reviews.length > 0 ? (
          <div className="reviews-list">
            {localData.reviews.map(review => (
              <div key={review.id} className="review-item">
                <div className="review-rating">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <p className="review-comment">"{review.comment}"</p>
                <div className="review-author">- {review.user_name}</div>
              </div>
            ))}
          </div>
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
  );
};

export default LocalDetails;