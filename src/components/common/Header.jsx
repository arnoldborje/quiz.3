// components/common/Header.jsx
import { Link } from 'react-router-dom';

const Header = () => (
  <nav>
    <Link to="/">Home</Link>
    <Link to="/users">Users</Link>
    <Link to="/profile">Profile</Link>
  </nav>
);

export default Header;
