import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import Navbar from '../components/Navbar';

export default function Detail() {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

  useEffect(() => {
    async function fetchCrewmate() {
      const { data } = await supabase.from('crewmates').select('*').eq('id', id).single();
      setCrewmate(data);
    }
    fetchCrewmate();
  }, [id]);

  if (!crewmate) return <p>Loading...</p>;

  return (
    <div>
        <Navbar />
      <h2>{crewmate.name}</h2>
      <p>Color: {crewmate.color}</p>
      <p>Role: {crewmate.role}</p>
      <Link to={`/edit/${crewmate.id}`}>Edit</Link>
    </div>
  );
}
