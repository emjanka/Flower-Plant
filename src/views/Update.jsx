import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { defaultPlants} from './DefaultPlants'


export default function Update() {
  const { id } = useParams(); // get the plant id from URL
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

  useEffect(() => {
  const userPlants = JSON.parse(localStorage.getItem("userPlants") || "[]");
  const combined = [...defaultPlants, ...userPlants];
  const plantToEdit = combined.find(p => p.id === Number(id) || p.id === id);
  if (plantToEdit) {
    setFormData(plantToEdit);
  }
}, [id]);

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

  const userPlants = JSON.parse(localStorage.getItem("userPlants") || "[]");

  if (formData.isUserCreated) {
    const updatedUserPlants = userPlants.map(p => p.id === formData.id ? formData : p);
    localStorage.setItem("userPlants", JSON.stringify(updatedUserPlants));
  } else {
    const alreadyUpdated = userPlants.find(p => p.id === formData.id);
    if (alreadyUpdated) {
      const updatedUserPlants = userPlants.map(p => p.id === formData.id ? formData : p);
      localStorage.setItem("userPlants", JSON.stringify(updatedUserPlants));
    } else {
      localStorage.setItem("userPlants", JSON.stringify([...userPlants, formData]));
    }
  }

  navigate("/");
}

  return (
    <div className="create-form">
      <h1>Update Plant</h1>

      <div className="form-group">
        <label>Plant Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {formData.image && <img src={formData.image} alt="preview" style={{ width: "150px", marginTop: "10px" }} />}
      </div>

      <div className="form-group">
        <label>Common Name</label>
        <input
          type="text"
          name="commonName"
          value={formData.commonName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Scientific Name</label>
        <input
          type="text"
          name="scientificName"
          value={formData.scientificName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Light Requirements</label>
        <input
          type="text"
          name="light"
          value={formData.light}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Watering Schedule</label>
        <input
          type="text"
          name="watering"
          value={formData.watering}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Soil Type</label>
        <input
          type="text"
          name="soil"
          value={formData.soil}
          onChange={handleChange}
        />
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
        <textarea name="comment" value={formData.comment} onChange={handleChange} />
      </div>

      <button type="button" onClick={handleSubmit} className="submit-button">
        Update Plant
      </button>
    </div>
  );
}