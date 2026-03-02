import React from "react";
import { Link } from "react-router-dom";

export default function PlantCard({ plant, deleteHandler }) {
  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.commonName} className="plant-image" />
      
      <div className="plant-info">
        <h3>{plant.commonName}</h3>
        <p><em>{plant.scientificName}</em></p>
        <p><strong>Light:</strong> {plant.light}</p>
        <p><strong>Watering:</strong> {plant.watering}</p>
        <p><strong>Soil:</strong> {plant.soil}</p>
        <p><strong>Difficulty:</strong> {plant.difficulty}</p>
        {plant.comment && <p><strong>Comment:</strong> {plant.comment}</p>}
      </div>

      <div className="plant-actions">
        <Link to={`/Update/${plant.id}`} className="update-button">Update</Link>&nbsp;&nbsp;
        <button onClick={() => deleteHandler(plant.id)} className="delete-button">Delete</button>
      </div>
    </div>
  );
}