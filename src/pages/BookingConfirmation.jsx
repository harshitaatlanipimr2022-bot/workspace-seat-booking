function BookingConfirmation() {
  return (
    <div className="confirmation-page">
      <h2>🎉 Booking Confirmed!</h2>

      <p>Your workspace has been booked successfully.</p>

      <button onClick={() => window.location.reload()}>
        Book Another Seat
      </button>
    </div>
  );
}

export default BookingConfirmation;