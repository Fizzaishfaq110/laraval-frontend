import React, { useState } from 'react';
import axios from 'axios';

const UserForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('/api/people', { name, email })
      .then(res => {
        setMessage(res.data.message);
        setName('');
        setEmail('');
      })
      .catch(err => {
        setMessage('Error: ' + (err.response?.data?.message || 'Something went wrong'));
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required /><br />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required type="email" /><br />
      <button type="submit">Submit</button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default UserForm;
