import React from "react";
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars.jsx";
import "../styles/components.css";

const ArtisanCard = ({ id, name, category, location, rating, image }) => {
  return (
    <div className="artisan-card">
      <div className="artisan-header">
        <div className="artisan-avatar">
          {image ? <img src={image} alt={name} /> : <span>{name.charAt(0)}</span>}
        </div>
        <div className="artisan-info">
          <h3>{name}</h3>
          <p className="artisan-category">{category}</p>
          <p className="artisan-location">📍 {location}</p>
          <RatingStars value={rating} />
        </div>
      </div>
      <div className="artisan-actions">
        <Link to={`/artisans/${id}`} className="btn-secondary">View Profile</Link>
        <Link to={`/service-request`} className="btn-primary">Book Now</Link>
      </div>
    </div>
  );
};

export default ArtisanCard;
