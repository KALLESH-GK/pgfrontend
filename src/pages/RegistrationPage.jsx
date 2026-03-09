import React, { useState, useEffect } from 'react';
import { useAuth } from './authContext';
import './RegistrationPage.css';
import { useNavigate } from 'react-router-dom';

const RegistrationPage = () => {
  const { token, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  // Personal details
  const [name, setName] = useState('');
  const [contact_number, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [profession, setProfession] = useState('');
  const [age, setAge] = useState('');
  const [joinedAt, setJoinedAt] = useState(''); // 🔹 New state for joined_at

  // Accommodation details
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [room, setRoom] = useState('');

  // File states
  const [photo, setPhoto] = useState(null);
  const [aadhar, setAadhar] = useState(null);

  // Rooms data
  const [rooms, setRooms] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [floors, setFloors] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);

  const BASE_URL = 'https://malnadpgbackend.onrender.com/api';

  // 🔹 Fetch rooms with vacancy data on load
  useEffect(() => {
    const fetchRoomsWithVacancy = async () => {
      try {
        const res = await fetch(`${BASE_URL}/rooms/vacancy`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch rooms with vacancy');
        const data = await res.json();

        const allRooms = Array.isArray(data) ? data : data.rooms || [];
        setRooms(allRooms);

        // extract unique building names
        const uniqueBuildings = [...new Set(allRooms.map(r => r.building))];
        setBuildings(uniqueBuildings);
      } catch (err) {
        console.error('Error fetching rooms:', err);
      }
    };
    if (token) fetchRoomsWithVacancy();
  }, [token]);

  // 🔹 When building changes → filter floors
  useEffect(() => {
    if (building) {
      const buildingFloors = [...new Set(
        rooms.filter(r => r.building === building).map(r => r.floor)
      )];
      setFloors(buildingFloors);
      setFloor('');
      setRoom('');
      setFilteredRooms([]);
    }
  }, [building, rooms]);

  // 🔹 When floor changes → filter rooms
  useEffect(() => {
    if (floor && building) {
      const allRoomsOnFloor = rooms.filter(r =>
        r.building === building && r.floor === parseInt(floor)
      );
      setFilteredRooms(allRoomsOnFloor);
      setRoom('');
    }
  }, [floor, building, rooms]);

  // 🔹 Form Submit
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!token) {
      alert('You must be logged in to register a customer.');
      return;
    }

    const selectedRoom = filteredRooms.find(r => r.room_no === room);
    if (!selectedRoom || selectedRoom.vacancies <= 0) {
      alert('Cannot register. The selected room has no vacancy.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("contact_number", contact_number);
      formData.append("address", address);
      formData.append("profession", profession);
      formData.append("age", parseInt(age));
      formData.append("building", building);
      formData.append("floor", parseInt(floor));
      formData.append("room", room);
      formData.append("joined_at", joinedAt); // 🔹 Add joined_at to backend

      if (photo) formData.append("photo", photo);
      if (aadhar) formData.append("aadhar", aadhar);

      const response = await fetch(`${BASE_URL}/customers`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const result = await response.json();
      console.log('Success:', result);
      alert('Registration data submitted successfully!');

      // Reset form
      setName('');
      setContactNumber('');
      setAddress('');
      setProfession('');
      setAge('');
      setBuilding('');
      setFloor('');
      setRoom('');
      setPhoto(null);
      setAadhar(null);
      setJoinedAt('');

      // refresh vacancy data
      window.location.reload();
    } catch (error) {
      console.error('Error:', error);
      alert(`Registration failed. Please try again. Error: ${error.message}`);
    }
  };

  return (
    <div className="registration-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <fieldset className="form-section">
          <legend>Personal Details</legend>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" value={contact_number} onChange={(e) => setContactNumber(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows="3" required></textarea>
          </div>
          <div className="form-group">
            <label>Profession</label>
            <input type="text" value={profession} onChange={(e) => setProfession(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="1" max="120" required />
          </div>
          <div className="form-group">
            <label>Joined At</label>
            <input
              type="date"
              value={joinedAt}
              onChange={(e) => setJoinedAt(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Upload Photo</label>
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} required />
          </div>
          <div className="form-group">
            <label>Upload Aadhaar</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setAadhar(e.target.files[0])} required />
          </div>
        </fieldset>

        {/* Accommodation Details */}
        <fieldset className="form-section">
          <legend>Accommodation Details</legend>

          <div className="form-group">
            <label>Building</label>
            <select value={building} onChange={(e) => setBuilding(e.target.value)} required>
              <option value="">-- Select Building --</option>
              {buildings.map((b, i) => (
                <option key={i} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Floor</label>
            <select value={floor} onChange={(e) => setFloor(e.target.value)} required disabled={!building}>
              <option value="">-- Select Floor --</option>
              {floors.map((f, i) => (
                <option key={i} value={f}>{f}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Room</label>
            <select value={room} onChange={(e) => setRoom(e.target.value)} required disabled={!floor}>
              <option value="">-- Select Room --</option>
              {filteredRooms.map((r) => (
                <option
                  key={r.id}
                  value={r.room_no}
                  disabled={r.vacancies <= 0}
                >
                  {r.room_no} ({r.vacancies <= 0 ? 'Full' : `Vacancy: ${r.vacancies}`})
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <button
          type="submit"
          className="submit-button"
          disabled={!room || filteredRooms.find(r => r.room_no === room)?.vacancies <= 0}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegistrationPage;
