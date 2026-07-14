import { useState } from "react";
import "../styles/Dashboard.css";
import BookingSummary from "../components/BookingSummary";

function Dashboard() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);

  const seats = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"];

  function handleSeatClick(seat) {
    if (selectedSeats.includes(seat)) {
      const updatedSeats = selectedSeats.filter(
        (selectedSeat) => selectedSeat !== seat
      );

      setSelectedSeats(updatedSeats);
    } else {
      if (selectedSeats.length < 3) {
        setSelectedSeats([...selectedSeats, seat]);
      } else {
        alert("You can select a maximum of 3 seats.");
      }
    }
  }

  return (
    <div className="dashboard">
      <h1>Welcome Harshita</h1>
      <p>Choose a date, time slot, and seat to continue.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Seats</h3>
          <p>8</p>
        </div>

        <div className="dashboard-card">
          <h3>Available Seats</h3>
          <p>{8 - selectedSeats.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Selected Seats</h3>
          <p>{selectedSeats.length}</p>
        </div>
      </div>

      <div className="booking-section">
        <h2>Book Your Seat</h2>

        <label>Select Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        />

        <label>Select Time Slot</label>
        <select
          value={selectedTime}
          onChange={(event) => setSelectedTime(event.target.value)}
        >
          <option value="">Select a time slot</option>
          <option value="9:00 AM - 11:00 AM">
            9:00 AM - 11:00 AM
          </option>
          <option value="11:00 AM - 1:00 PM">
            11:00 AM - 1:00 PM
          </option>
          <option value="2:00 PM - 4:00 PM">
            2:00 PM - 4:00 PM
          </option>
          <option value="4:00 PM - 6:00 PM">
            4:00 PM - 6:00 PM
          </option>
        </select>
      </div>

      <div className="seat-section">
        <h2>Seat Layout</h2>
        <p>Select up to 3 seats.</p>

        <div className="seat-grid">
          {seats.map((seat) => (
            <button
              key={seat}
              className={
                selectedSeats.includes(seat)
                  ? "seat-button selected-seat"
                  : "seat-button"
              }
              onClick={() => handleSeatClick(seat)}
            >
              {seat}
            </button>
          ))}
        </div>
      </div>

      <BookingSummary
        employeeName="Harshita"
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        selectedSeats={selectedSeats}
      />

      <div className="your-bookings">
        <h2>Your Bookings</h2>
        <p>No confirmed bookings yet.</p>
      </div>
    </div>
  );
}

export default Dashboard;