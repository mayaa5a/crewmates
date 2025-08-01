import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import Navbar from '../components/Navbar';

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', color: '', role: '' });

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('crewmates').select('*').eq('id', id).single();
      setForm(data);
    }
    load();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase.from('crewmates').update(form).eq('id', id);
    navigate('/');
  };

  const handleDelete = async () => {
    await supabase.from('crewmates').delete().eq('id', id);
    navigate('/');
  };

  return (
    <>
      <Navbar />
      <form onSubmit={handleUpdate}>
        <input name="name" value={form.name} onChange={handleChange} />
        <select name="color" value={form.color} onChange={handleChange}>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
        </select>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="Crewmate">Crewmate</option>
          <option value="Impostor">Impostor</option>
          <option value="Engineer">Engineer</option>
        </select>
        <button type="submit">Update</button>
        <button type="button" onClick={handleDelete}>Delete</button>
      </form>
    </>
  );
}
