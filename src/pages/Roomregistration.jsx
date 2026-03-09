import React, { useState } from "react";
import { useAuth } from './authContext';
import "./roomRegistration.css";  // ✅ Import external CSS

const VITE_URL = import.meta.env.VITE_URL;

const RoomRegistration = () => {
  const { token, isLoggedIn } = useAuth();

  const [roomNumber, setRoomNumber] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [sharing, setSharing] = useState('');
  const [advance, setAdvance] = useState('');
  const [monthlyRent, setMonthlyRent] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert('You must be logged in to register room details.');
      return;
    }

    const newRoom = {
      building: building.trim(),
      floor: parseInt(floor, 10),
      room_no: roomNumber.trim(),
      number_of_share: parseInt(sharing, 10),
      advance_amount: parseInt(advance, 10),
      monthly_rent: parseInt(monthlyRent, 10),
    };

    try {
      const response = await fetch(`${VITE_URL}/api/rooms`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(newRoom),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to register room");
      }

      const data = await response.json();
      setMessage("Room registered successfully!");
      setIsError(false);
      console.log("Room created:", data);

      // reset form
      setRoomNumber("");
      setBuilding("");
      setFloor("");
      setSharing("");
      setAdvance("");
      setMonthlyRent("");
    } catch (error) {
      console.error("Error registering room:", error);
      setMessage(`Failed to register room: ${error.message}. Please try again.`);
      setIsError(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="registration-container">
        <h2>You must be logged in to access this page.</h2>
      </div>
    );
  }

  return (
    <div className="registration-container">
      <form onSubmit={handleSubmit}>
        <h2>Register New Room</h2>

        {message && (
          <div className={isError ? "error" : "success"}>
            {message}
          </div>
        )}

        <div className="form-group">
          <label>Room Number</label>
          <input 
            type="text"
            value={roomNumber} 
            onChange={(e) => setRoomNumber(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Building</label>
          <input 
            type="text"
            value={building} 
            onChange={(e) => setBuilding(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Floor</label>
          <input 
            type="number"
            value={floor} 
            onChange={(e) => setFloor(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Sharing</label>
          <input 
            type="number"
            value={sharing} 
            onChange={(e) => setSharing(e.target.value)} 
            placeholder="e.g. 2" 
            required 
          />
        </div>

        <div className="form-group">
          <label>Advance Amount</label>
          <input 
            type="number"
            value={advance} 
            onChange={(e) => setAdvance(e.target.value)} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Monthly Rent</label>
          <input 
            type="number"
            value={monthlyRent} 
            onChange={(e) => setMonthlyRent(e.target.value)} 
            required 
          />
        </div>

        <button type="submit">Register Room</button>
      </form>
    </div>
  );
};

export default RoomRegistration;
