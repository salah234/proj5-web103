import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../App.css';
import { getCarByID } from '../services/CarsAPI';

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const wheelPrices = { Standard: 0, Alloy: 1500, Sport: 2000 };
  const roofPrices = { Standard: 0, Sunroof: 1500, Panoramic: 2500 };
  const exteriorPrices = { Maroon: 0, Red: 500, Green: 700 };
  
  useEffect(() => {
    if (!id) return;

    getCarByID(id).then((data) => {
      setCar(data);
    });
  }, [id]);

  if (!car) return <p>Loading car details...</p>;

  // Parse options JSON

  const options = car.options || {};

  const totalPrice =
    Number(car.base_price || 0) +
    (wheelPrices[options.wheels] || 0) +
    (roofPrices[options.roof] || 0) +
    (exteriorPrices[options.exterior] || 0);
  
    return (
    <div className="car-details-container">
      <h1>{car.name} Details</h1>
      <p><strong>Base Price:</strong> ${parseFloat(car.base_price).toLocaleString()}</p>
      <p><strong>Total Price:</strong> ${parseFloat(totalPrice).toLocaleString()}</p>
      <p><strong>Wheels:</strong> {options.wheels || car.wheels}</p>
      <p><strong>Roof:</strong> {options.roof || car.roof}</p>
      <p><strong>Exterior:</strong> {options.exterior || car.exterior}</p>
      <p><strong>Created At:</strong> {new Date(car.created_at).toLocaleString()}</p>
      <p><strong>Updated At:</strong> {new Date(car.updated_at).toLocaleString()}</p>
    </div>
  );
};

export default CarDetails;
