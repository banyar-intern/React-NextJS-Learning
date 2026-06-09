import React from "react";
import { concerts } from "../../data/concerts";
import { Link } from "react-router";

export default function ConcertsHome() {
  return (
    <div>
      <h1>Concerts</h1>
      {concerts.map((c) => (
        <div key={c.id}>
          <h3>{c.name}</h3>
          <p>{c.city}</p>
          <Link to={`/concerts/${c.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}
