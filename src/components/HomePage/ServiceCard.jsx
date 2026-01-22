// components/HomePage/ServiceCard.jsx
import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => (
  <div className="card">
    <h3>{service.name}</h3>
    <p>{service.description}</p>
    <Link to={`/service/${service.id}`}>View Details</Link>
  </div>
);

export default ServiceCard;
