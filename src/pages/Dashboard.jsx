import "../styles/Dashboard.css";
import BookingSummary from "../components/BookingSummary";

function Dashboard() {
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
          <p>8</p>
        </div>

        <div className="dashboard-card">
          <h3>Booked Seats</h3>
          <p>0</p>
        </div>
      </div>

      <div className="booking-section">
        <h2>Book Your Seat</h2>

        <label>Select Date</label>
        <input type="date" />

        <label>Select Time Slot</label>
        <select>
          <option>Select a time slot</option>
          <option>9:00 AM - 1:00 PM</option>
          <option>1:00 PM - 5:00 PM</option>
          <option>5:00 PM - 9:00 PM</option>
        </select>
      </div>

      <div className="seat-section">
        <h2>Seat Layout</h2>

        <div className="seat-grid">
          <button>A1</button>
          <button>A2</button>
          <button>A3</button>
          <button>A4</button>
          <button>B1</button>
          <button>B2</button>
          <button>B3</button>
          <button>B4</button>
        </div>
      </div>

      <div className="your-bookings">
  <h2>Your Bookings</h2>
  <p>No bookings yet.</p>
</div>

<BookingSummary />

</div>
);
}

export default Dashboard;