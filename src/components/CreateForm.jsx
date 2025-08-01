import { useState } from 'react';
import { supabase } from '../supabase';
import { useNavigate } from 'react-router-dom';

export default function CreateForm() {
  const [name, setName] = useState('');
  const [color, setColor] = useState('red');
  const [role, setRole] = useState('Crewmate');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('crewmates').insert({ name, color, role });
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="Crewmate">Crewmate</option>
        <option value="Impostor">Impostor</option>
        <option value="Engineer">Engineer</option>
      </select>
      <button type="submit">Add Crewmate</button>
    </form>
  );
}
