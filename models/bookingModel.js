import { pool } from "../config/db.js";

export async function createBooking(data) {
  const query = `
    INSERT INTO bookings (
      guest_name, guest_email, guest_phone, guest_country,
      check_in_date, check_out_date, room_type, num_guests,
      meal_plan, total_price, special_requests, booking_status
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    RETURNING *;
  `;

  const values = [
    data.guest_name,
    data.guest_email,
    data.guest_phone,
    data.guest_country,
    data.check_in_date,
    data.check_out_date,
    data.room_type,
    data.num_guests,
    data.meal_plan || "Breakfast Only",
    data.total_price,
    data.special_requests,
    data.booking_status || "Pending",
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function getAllBookings() {
  const result = await pool.query(
    "SELECT * FROM bookings ORDER BY created_at DESC"
  );
  return result.rows;
}
