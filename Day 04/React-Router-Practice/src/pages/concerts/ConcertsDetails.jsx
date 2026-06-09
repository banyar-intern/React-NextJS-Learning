import React from "react";
import { useParams } from "react-router";
import { concerts } from "./../../data/concerts";
import { Link } from "react-router";
export default function ConcertsDetails() {
  const { id } = useParams();
  const concert = concerts.find((c) => c.id === id);
  if (!concert) return <p>Not found.</p>;
  return (
    <div>
      <h1>{concert.name}</h1>
      <p>City: {concert.city}</p>
      <p>Price: {concert.price}</p>
      <Link to={`/concerts/${id}/book`}>Book Ticket</Link>
    </div>
  );
}
