import React, {useState, useEffect} from 'react'
import '../App.css'
import { getCars, deleteCar } from '../services/CarsAPI';
import { Link } from 'react-router-dom';

const ViewCars = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const fetchCars = async () => {
            try {
                const res = await getCars();
                setData(res);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();

    }, [])

    const handleDelete = async (id) => {
        const confirmed = window.confirm("Are you sure you want to delete this car?");
        if (!confirmed) return;
    
        const success = await deleteCar(id);
        if (success) {
          // Remove from frontend state
          setData(prev => prev.filter(car => car.id !== id));
        } else {
          alert("Failed to delete car. Try again.");
        }
      };

    if (loading) return <p>Loading cars...</p>;
    if (error) return <p>Error: {error}</p>;
    
    return (
        <div className='view-cars-main-container'>
            <h2>All Vehicles</h2>
            {data.length ===0 ? (
                <p>No Cars Found</p>
            ) : (
                <div className='cars-cards'>
                    {data.map((car) => (
                       <div className="car-card" key={car.id}>
                       <h3>{car.name}</h3>
                       <p><strong>Base Price:</strong> ${car.base_price}</p>
                       <p><strong>Total Price:</strong> ${car.total_price}</p>
                       <p><strong>Created:</strong> {new Date(car.created_at).toLocaleDateString()}</p>
                       {/* Optional: show options if your backend returns them */}
                       {car.options && (
                         <div className="car-options">
                           <p><strong>Wheels:</strong> {car.options.wheels}</p>
                           <p><strong>Roof:</strong> {car.options.roof}</p>
                           <p><strong>Exterior:</strong> {car.options.exterior}</p>
                         </div>
                       )}
                       <div className='buttons-view'>
                        <Link to={`/edit/${car.id}`}>
                            <button className="edit-btn">Edit</button>
                        </Link>
                        <button className="delete-btn" onClick={() => handleDelete(car.id)}>Delete</button>
                        <Link to={`/customcars/${car.id}`}>
                            <button>View</button>
                            </Link>
                        </div>
                     </div>
                   ))}
                </div>
            )}
        </div>
    );
}

export default ViewCars