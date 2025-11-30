import { createBooking, getAllBookings } from "../models/bookingModel.js";

export async function addBooking(req, res) {
  try {
    const required = [
      "guest_name",
      "guest_email",
      "check_in_date",
      "check_out_date",
      "room_type",
      "num_guests",
      "total_price"
    ];

    for (const field of required) {
      if (!req.body[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const booking = await createBooking(req.body);

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (err) {
    console.error("Add booking error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function listBookings(req, res) {
  try {
    const bookings = await getAllBookings();
    res.json(bookings);
  } catch (err) {
    console.error("Get bookings error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}
