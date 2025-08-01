import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Summary() {
  const [crewmates, setCrewmates] = useState([]);

  useEffect(() => {
    async function fetchData() {
      let { data } = await supabase
        .from('crewmates')
        .select('*')
        .order('created_at', { ascending: false });
      setCrewmates(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <Navbar /> 
      <h2>Your Crewmates</h2>
      <Link to="/create">Add New</Link>
      {crewmates.map(c => (
        <div key={c.id}>
          <Link to={`/crewmate/${c.id}`}>{c.name}</Link> - {c.color} - {c.role}
          <Link to={`/edit/${c.id}`}>  Edit</Link>
        </div>
      ))}
    </div>
  );
}
