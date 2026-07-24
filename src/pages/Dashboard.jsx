import { getEmployee } from "../api/employeeApi";
import { saveBooking, getBookings } from "../api/bookingApi";
import BookingConfirmation from "./BookingConfirmation";
import { useState, useEffect } from "react";
import "../styles/Dashboard.css";

function Dashboard() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [employee, setEmployee] = useState(null);

 useEffect(() => {
  async function loadData() {
    try {
      const data = await getBookings();
      setBookings(data);

      console.log("Bookings:", data);

      const employeeData = await getEmployee();
setEmployee(employeeData);

console.log("Employee:", employeeData);

      
    } catch (error) {
      console.error("Error:", error);
    }
  }

  loadData();
}, []);

  const [bookingConfirmed, setBookingConfirmed] = useState(false);

const [employeeName, setEmployeeName] = useState("");
const [employeeId, setEmployeeId] = useState("");
const [department, setDepartment] = useState("");
const [email, setEmail] = useState("");

useEffect(() => {
  if (employee) {
    setEmployeeName("Harshita Atlani");
    setEmployeeId("EMP1024");
    setDepartment("Engineering");
    setEmail("harshita.atlani@company.com");
  }
}, [employee]);
  const seats = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"];

  async function handleConfirmBooking() {
  if (
    employeeName === "" ||
    employeeId === "" ||
    department === "" ||
    email === "" ||
    selectedDate === "" ||
    selectedTime === "" ||
    selectedSeats.length === 0
  ) {
    alert("Please fill all the details.");
    return;
  }

  const booking = {
  employeeName,
  employeeId,
  department,
  email,
  selectedDate,
  selectedTime,
  selectedSeats,
};

  await saveBooking(newBooking);
  console.log("Booking saved:", newBooking);

localStorage.setItem("booking", JSON.stringify(booking));

setBookingConfirmed(true);
}

  function handleSeatClick(seat) {
    if (selectedSeats.includes(seat)) {
      const remainingSeats = selectedSeats.filter(
        (selectedSeat) => selectedSeat !== seat
      );

      setSelectedSeats(remainingSeats);
    } else if (selectedSeats.length < 3) {
      setSelectedSeats([...selectedSeats, seat]);
    } else {
      alert("You can select a maximum of 3 seats.");
    }
  }

  function handleConfirmBooking() {
    if (
      selectedDate === "" ||
      selectedTime === "" ||
      selectedSeats.length === 0
    ) {
      alert("Please select date, time slot and at least one seat.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      date: selectedDate,
      time: selectedTime,
      seats: selectedSeats,
      status: "Confirmed",
      checkIn: "Pending",
    };

    const existingBookings =
  JSON.parse(localStorage.getItem("bookings")) || [];

existingBookings.push(newBooking);

localStorage.setItem(
  "bookings",
  JSON.stringify(existingBookings)
);


    setBookings([...bookings, newBooking]);
    setBookingConfirmed(true);

    setSelectedDate("");
    setSelectedTime("");
    setSelectedSeats([]);


    alert("Booking confirmed successfully.");
  }
  
  function handleCheckIn(id) {
  const updatedBookings = bookings.map((booking) =>
    booking.id === id
      ? { ...booking, checkIn: "Completed" }
      : booking
  );

  setBookings(updatedBookings);
}

  if (bookingConfirmed) {
  return <BookingConfirmation />;
}

  return (
    <div className="dashboard">
      <h1>Welcome Harshita</h1>
      <p>Choose a date, time slot and seat to continue.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Seats</h3>
          <p>{seats.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Available Seats</h3>
          <p>{seats.length - bookings.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Selected Seats</h3>
          <p>{bookings.length}</p>
        </div>
      </div>

      <div className="booking-section">
        <h2>Book Your Seat</h2>

        <div className="booking-form">

<label>Employee Name</label>
<input
  type="text"
  placeholder="Enter Employee Name"
  value={employeeName}
  onChange={(event) => setEmployeeName(event.target.value)}
/>

<label>Employee ID</label>
<input
  type="text"
  placeholder="Enter Employee ID"
  value={employeeId}
  onChange={(event) => setEmployeeId(event.target.value)}
/>

<label>Department</label>
<input
  type="text"
  placeholder="Enter Department"
  value={department}
  onChange={(event) => setDepartment(event.target.value)}
/>

<label>Email</label>
<input
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>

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

      <div className="booking-summary">
        <h2>Booking Summary</h2>

<p>
  <strong>Employee Name:</strong> {employeeName || "Not Entered"}
</p>

<p>
  <strong>Employee ID:</strong> {employeeId || "Not Entered"}
</p>

<p>
  <strong>Department:</strong> {department || "Not Entered"}
</p>

<p>
  <strong>Email:</strong> {email || "Not Entered"}
</p>

<p>
  <strong>Seats:</strong>{" "}
  {selectedSeats.length > 0
    ? selectedSeats.join(", ")
    : "Not Selected"}
</p>

<p>
  <strong>Date:</strong> {selectedDate || "Not Selected"}
</p>

<p>
  <strong>Time:</strong> {selectedTime || "Not Selected"}
</p>

      
        <button onClick={handleConfirmBooking}>
          Confirm Booking
        </button>
      </div>

      <div className="your-bookings">
        <h2>Your Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          bookings.map((booking) => (
            <div className="booking-item" key={booking.id}>
              <p>
                <strong>Seats:</strong> {booking.seats.join(", ")}
              </p>

              <p>
                <strong>Date:</strong> {booking.date}
              </p>

              <p>
                <strong>Time:</strong> {booking.time}
              </p>

              <p>
                <strong>Status:</strong> {booking.status}
              </p>

              <p>
  <strong>Check In:</strong> {booking.checkIn}
</p>

<button onClick={() => handleCheckIn(booking.id)}>
  Check In
</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;