import React from "react";
import { useParams } from "react-router";

export default function BookTickets() {
  const { id } = useParams();
  return (
    <div>
      <h1>Booking Page</h1>
      <p>Concert ID: {id}</p>

      <button>Confirm Booking</button>
    </div>
  );
}
