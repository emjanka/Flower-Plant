import { useState, useEffect } from "react";
import PlantCard from "../components/PlantCard"; // optional if you want cards
import '../App.css';

export default function MyPlants() {

  const [myPlants, setMyPlants] = useState([]);

  useEffect(() => {
    const savedPlants = localStorage.getItem("userPlants");
    
    if (savedPlants) {
      setMyPlants(JSON.parse(savedPlants));
    }
  }, []);

  function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this plant?");
    if (!confirmDelete) return;

    const updatedPlants = myPlants.filter(plant => plant.id !== id);
    setMyPlants(updatedPlants);
    localStorage.setItem("userPlants", JSON.stringify(updatedPlants));
  }

  return (
    <div className="my-plants-page">
      <h1>My Plants</h1>

      {myPlants.length > 0 ? (
        <div className="plant-grid">
          {myPlants.map(plant => (
            <PlantCard
              key={plant.id}
              plant={plant}
              deleteHandler={handleDelete}
            />
          ))}
        </div>
      ) : (
        <p>Oops! You have no plants yet!</p>
      )}
    </div>
  );
}