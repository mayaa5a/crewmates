import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ marginBottom: '20px' }}>
      <Link to="/"> Summary</Link> |{" "}
      <Link to="/create"> New Crewmate</Link>
    </nav>
  );
}