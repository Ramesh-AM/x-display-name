import React, { useState } from "react";

const DisplayName = ({ initialName }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [fullName, setFullName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (firstName.trim() !== '' && lastName.trim() !== '') {
      setFullName(`Full Name: ${firstName} ${lastName}`);
    }
  };

  return (
    <div>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
            <label>First Name:</label>
            <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            />
        </div>
        <div style={{ marginBottom: '10px' }}>
            <label>Last Name:</label>
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
        </div>
        <button type="submit">Submit</button>
      </form>
      {fullName && (
        <p style={{ marginTop: '20px' }}>{fullName}</p>
      )}
    </div>
  );
}

export default DisplayName;