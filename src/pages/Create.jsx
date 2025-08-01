import React from 'react';
import CreateForm from '../components/CreateForm';
import Navbar from '../components/Navbar';

export default function Create() {
  return (
    <div>
        <Navbar />
      <h2>Create a New Crewmate</h2>
      <CreateForm />
    </div>
  );
}
