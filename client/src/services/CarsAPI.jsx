// src/api/CarsAPI.jsx
const API_URL = "http://localhost:3000"; // your backend

// -------------------- CARS --------------------

// Get all cars
export const getCars = async () => {
  try {
    const res = await fetch(`${API_URL}/api/cars`);
    if (!res.ok) throw new Error("Failed to fetch cars");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getCarByID = async (carID) => {
  try {
    const res = await fetch(`${API_URL}/api/cars/${carID}`);
    if (!res.ok) throw new Error("Failed to fetch car");
    const data = await res.json();
    return data.rows ? data.rows[0] : data;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const createCar = async (carData) => {
  try {
    const res = await fetch(`${API_URL}/api/cars`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carData),
    });
    if (!res.ok) throw new Error("Failed to create car");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const updateCar = async (carID, carData) => {
  try {
    const res = await fetch(`${API_URL}/api/cars/${carID}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carData),
    });
    if (!res.ok) throw new Error("Failed to update car");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const deleteCar = async (carID) => {
  try {
    const res = await fetch(`${API_URL}/api/cars/${carID}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete car");
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};

export const getOptions = async () => {
  try {
    const res = await fetch(`${API_URL}/api/options`);
    if (!res.ok) throw new Error("Failed to fetch options");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getOptionByID = async (optionID) => {
  try {
    const res = await fetch(`${API_URL}/api/options/${optionID}`);
    if (!res.ok) throw new Error("Failed to fetch option");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const createOption = async (optionData) => {
  try {
    const res = await fetch(`${API_URL}/api/options`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(optionData),
    });
    if (!res.ok) throw new Error("Failed to create option");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const updateOption = async (optionID, optionData) => {
  try {
    const res = await fetch(`${API_URL}/api/options/${optionID}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(optionData),
    });
    if (!res.ok) throw new Error("Failed to update option");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const deleteOption = async (optionID) => {
  try {
    const res = await fetch(`${API_URL}/api/options/${optionID}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete option");
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};

export const getFeatures = async () => {
    const res = await fetch(`${API_URL}/api/features`);
    if (!res.ok) throw new Error("Failed to fetch features");
    return await res.json();
  };
  
export const getCarFiltered = async (carID) => {
    const res = await fetch(`${API_URL}/api/car-filtered/${carID}`);
    if (!res.ok) throw new Error("Failed to fetch car features");
    return await res.json();
  };
  
export const updateCarFiltered = async (selections) => {
    const res = await fetch(`${API_URL}/api/car-filtered`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selections)
    });
    if (!res.ok) throw new Error("Failed to update car features");
    return await res.json();
  };
  
export const deleteCarFiltered = async (id) => {
    const res = await fetch(`${API_URL}/api/car-filtered/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error("Failed to delete car feature mapping");
    return await res.json();
  };