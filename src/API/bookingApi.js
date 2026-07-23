export const getBookings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        JSON.parse(localStorage.getItem("bookings")) || []
      );
    }, 500);
  });
};

export const saveBooking = (booking) => {
  return new Promise((resolve) => {

    const bookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(bookings)
    );

    setTimeout(() => resolve(booking), 500);
  });
};