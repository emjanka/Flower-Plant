import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Create() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    commonName: "",
    scientificName: "",
    light: "",
    watering: "",
    soil: "",
    difficulty: "Beginner",
    comment: "",
    image: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

   function handleImageChange(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  }
}

function handleSubmit(e) {
    e.preventDefault();
    
    if (!formData.commonName || !formData.scientificName || !formData.light || !formData.watering || !formData.soil || !formData.image) {
      alert("Please fill in all required fields!");
      return;
    }

    const existingPlants = JSON.parse(localStorage.getItem("userPlants") || "[]");
    
    const newPlant = {
      ...formData,
      id: Date.now(),
      isUserCreated: true
    };

    localStorage.setItem("userPlants", JSON.stringify([...existingPlants, newPlant]));
    navigate("/MyPlants");
  }

  return (
    <div className="create-form">
      <h1>Add a New Plant</h1>

        <div className="form-group">
          <label>Plant Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <div className="form-group">
          <label>Common Name</label>
          <input type="text" name="commonName" value={formData.commonName} onChange={handleChange} placeholder="e.g. Peace Lily" />
        </div>

        <div className="form-group">
          <label>Scientific Name</label>
          <input type="text" name="scientificName" value={formData.scientificName} onChange={handleChange} placeholder="e.g. Spathiphyllum wallisii" />
        </div>

        <div className="form-group">
          <label>Light Requirements</label>
          <input type="text" name="light" value={formData.light} onChange={handleChange} placeholder="e.g. Bright indirect light" />
        </div>

        <div className="form-group">
          <label>Watering Schedule</label>
          <input type="text" name="watering" value={formData.watering} onChange={handleChange} placeholder="e.g. Once a week" />
        </div>

        <div className="form-group">
          <label>Soil Type</label>
          <input type="text" name="soil" value={formData.soil} onChange={handleChange} placeholder="e.g. Well-draining potting mix" />
        </div>

        <div className="form-group">
          <label>Difficulty Level</label>
          <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Expert">Expert</option>
          </select>
        </div>

        <div className="form-group">
          <label>Comment</label>
          <textarea name="comment" value={formData.comment} onChange={handleChange} placeholder="Any additional notes..." />
        </div>

        <button type="button" onClick={handleSubmit} className="submit-button">Add Plant</button>
    </div>
  );
}