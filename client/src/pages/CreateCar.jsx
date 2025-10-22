import React, {useState, useEffect} from 'react'
import '../App.css'
import { useNavigate } from 'react-router-dom';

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
const CreateCar = ({title}) => {
    useEffect(() => {
        document.title = title;
    }, [title])
    
    const wheelPrices = {
        Standard: 0,
        Alloy: 1500,
        Sport: 2000
      };
      
      const roofPrices = {
        Standard: 0,
        Sunroof: 1500,
        Panoramic: 2500
      };
      
      const exteriorPrices = {
        Maroon: 0,
        Red: 500,
        Green: 700
      };

    const [carName, setCarName] = useState('');
    const [basePrice, setBasePrice] = useState('');
    const [message, setMessage] = useState('');
    const [exterior, setExterior] =  useState('Maroon');
    const [roof, setRoof] = useState('Standard');
    const [wheels, setWheels] = useState('Standard');
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
      const total =
        Number(basePrice || 0) +
        wheelPrices[wheels] +
        roofPrices[roof] +
        exteriorPrices[exterior];
      setTotalPrice(total);
    }, [basePrice, wheels, roof, exterior]);

    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const response = await fetch('http://localhost:3000/api/cars', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    name: carName,
                    base_price: parseFloat(basePrice),
                    wheels: wheels,
                    roof: roof,
                    exterior: exterior,
                })
            });
            if (response.ok) {
                setMessage('Car created successfully!');
                setCarName('');
                setBasePrice('');
                setWheels(wheels);
                setRoof(roof);
                navigate('/customcars');
            } else {
                setMessage('Failed to create car.');
            }
        } catch (err) {
            console.error(err);
            setMessage('Error connecting to server.');
        }
    };
    useEffect(() => {
        const bp = parseFloat(basePrice) || 0;
        const newTotal =
          bp +
          (wheelPrices[wheels] || 0) +
          (roofPrices[roof] || 0) +
          (exteriorPrices[exterior] || 0);
      
        setTotalPrice(newTotal);
      }, [basePrice, wheels, roof, exterior]);



    return (
        <div className="create-car-container">
          <h2>Create a New Car</h2>
          <form onSubmit={handleSubmit}>
            <label>Car Name:</label>
            <input type="text" value={carName} onChange={e => setCarName(e.target.value)} />
    
            <label>Base Price:</label>
            <input type="number" value={basePrice} onChange={e => setBasePrice(e.target.value)} />
    
            <label>Wheels:</label>
            <select value={wheels} onChange={e => setWheels(e.target.value)}>
              <option value="Standard">Standard</option>
              <option value="Alloy">Alloy</option>
              <option value="Sport">Sport</option>
            </select>
    
            <label>Exterior Color:</label>
            <select value={exterior} onChange={e => setExterior(e.target.value)}>
              <option value="Green">Green</option>
              <option value="Red">Red</option>
              <option value="Maroon">Maroon</option>
            </select>
    
            <label>Roof:</label>
            <select value={roof} onChange={e => setRoof(e.target.value)}>
              <option value="Standard">Standard</option>
              <option value="Sunroof">Sunroof</option>
              <option value="Panoramic">Panoramic</option>
            </select>
            <p><strong>Total Price:</strong> ${totalPrice.toLocaleString()}</p>
            <div style={{ position: 'relative', width: '400px', height: '200px' }}>
              <img
                src="/images/baseCar.png"
                alt="Base Car"
                style={{ position: 'absolute', width: '100%', height: '100%' }}
              />

              <img
                src={colorImages[exterior]}
                alt={`${exterior} Color`}
                style={{ position: 'absolute', width: '100%', height: '100%' }}
              />

              <img
                src={roofImages[roof]}
                alt={`${roof} Roof`}
                style={{ position: 'absolute', width: '100%', height: '100%' }}
              />
              <img
                src={wheelImages[wheels]}
                alt={`${wheels} Wheels`}
                style={{ position: 'absolute', width: '100%', height: '100%' }}
              />
  
            </div>
            <button type="submit">Create Car</button>
          </form>
          {message && <p>{message}</p>}
        </div>
      );
    };
    

export default CreateCar