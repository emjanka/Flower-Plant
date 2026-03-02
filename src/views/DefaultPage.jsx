import PlantCard from "../components/PlantCard";
import Layout from "../Layout";
import '../App.css';
import SearchField from "../components/SearchField";
import { useState, useEffect } from "react";
import { defaultPlants} from '../views/DefaultPlants'




export default function DefaultPage() {

  const [filtertext, setFilterText] = useState("");
  const [AllPlants, setAllPlants] = useState([]);

  useEffect(() => {
  const userPlants = JSON.parse(localStorage.getItem("userPlants") || "[]");
  
  const mergedDefaults = defaultPlants.map(plant => {
    const override = userPlants.find(p => p.id === plant.id);
    return override ? { ...plant, ...override, image: override.image || plant.image } : plant;
  });

  const newUserPlants = userPlants.filter(p => p.isUserCreated);
  setAllPlants([...mergedDefaults, ...newUserPlants]);
}, []);


  function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this plant?");
    if (!confirmDelete) return;

    const plantToDelete = AllPlants.find(plant => plant.id !== id);
    const updatedPlants = AllPlants.filter(plant => plant.id !== id);
    setAllPlants(updatedPlants);

    if (plantToDelete?.isUserCreated) {
      const userPlants = JSON.parse(localStorage.getItem("userPlants") || "[]");
      const updatedUserPlants = userPlants.filter(plant => plant.id === id);
      localStorage.setItem("userPlants", JSON.stringify(updatedUserPlants));
    }

    localStorage.setItem("allPlants", JSON.stringify(updatedPlants.filter(plant => !plant.isUserCreated)));
  }

  const filteredPlants = AllPlants.filter(plant =>
    plant.commonName.toLowerCase().includes(filtertext.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(filtertext.toLowerCase())
  );

  function handleninputchange(event) {
    setFilterText(event.target.value);
  }


  return (
    <>
    <br />
      <SearchField 
        handleninput={handleninputchange} filter={filtertext}
       /> 
      <h1>Welcome to your Flower Plant App</h1>
      {filteredPlants.length > 0 ? (
      <div className="plant-grid">
        {filteredPlants.map(plant => (
            <PlantCard
              key={plant.id}
              plant={plant}
              deleteHandler={handleDelete}
            />
          ))}
      </div>
      ) : null}
      {filteredPlants.length === 0 && <p>No plants found matching "{filtertext}"</p>}
    </>
  );
}