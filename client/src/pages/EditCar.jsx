import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../App.css';
import { getCarByID, updateCar } from '../services/CarsAPI';

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const wheelPrices = { Standard: 0, Alloy: 1500, Sport: 2000 };
  const roofPrices = { Standard: 0, Sunroof: 1500, Panoramic: 2500 };
  const exteriorPrices = { Maroon: 0, Red: 500, Green: 700 };

  const colorImages = {
    Red: '/images/red.png',
    Green: '/images/green.png',
    Maroon: '/images/maroon.png',
  };
  
  const wheelImages = {
    Standard: '/images/stanwheeel.png',
    Alloy: '/images/alloywheel.png',
    Sport: '/images/sportWheel.png',
  };
  
  const roofImages = {
    Standard: '/images/roof.png',
    Sunroof: '/images/transSunroof.jpeg',
    Panoramic: '/images/panarom.webp',
  };
  

  const [car, setCar] = useState({
    name: '',
    base_price: 0,
    wheels: 'Standard',
    roof: 'Standard',
    exterior: 'Maroon',
  });

  useEffect(() => {
    if (!id) return;
    getCarByID(id).then((data) => {
      setCar({
        name: data.name,
        base_price: data.base_price,
        wheels: data.options?.wheels || data.wheels,
        roof: data.options?.roof || data.roof,
        exterior: data.options?.exterior || data.exterior,
      });
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const options = {
      wheels: car.wheels,
      roof: car.roof,
      exterior: car.exterior,
    };

    const updatedCar = {
      name: car.name,
      base_price: car.base_price,
      options,
    };

    const result = await updateCar(id, updatedCar);
    if (result) {
      navigate(`/customcars/${id}`);
    } else {
      alert('Error updating car.');
    }
  };

  const totalPrice =
    Number(car.base_price || 0) +
    (wheelPrices[car.wheels] || 0) +
    (roofPrices[car.roof] || 0) +
    (exteriorPrices[car.exterior] || 0);

  return (
    <div className="edit-car-container">
      <h1>Edit Car</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={car.name} onChange={handleChange} />

        <label>Base Price:</label>
        <input type="number" name="base_price" value={car.base_price} onChange={handleChange} />

        <label>Wheels:</label>
        <select name="wheels" value={car.wheels} onChange={handleChange}>
          <option value="Standard">Standard</option>
          <option value="Alloy">Alloy</option>
          <option value="Sport">Sport</option>
        </select>

        <label>Roof:</label>
        <select name="roof" value={car.roof} onChange={handleChange}>
          <option value="Standard">Standard</option>
          <option value="Sunroof">Sunroof</option>
          <option value="Panoramic">Panoramic</option>
        </select>

        <label>Exterior:</label>
        <select name="exterior" value={car.exterior} onChange={handleChange}>
          <option value="Maroon">Maroon</option>
          <option value="Red">Red</option>
          <option value="Green">Green</option>
        </select>

        <p><strong>Total Price:</strong> ${totalPrice.toLocaleString()}</p>
        <div style={{ position: 'relative', width: '400px', height: '200px' }}>
          <img
            src="/images/baseCar.png"
            alt="Base Car"
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
          <img
            src={colorImages[car.exterior]}
            alt={`${car.exterior} Color`}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
          <img
            src={roofImages[car.roof]}
            alt={`${car.roof} Roof`}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
          <img
            src={wheelImages[car.wheels]}
            alt={`${car.wheels} Wheels`}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
        </div>
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default EditCar;
