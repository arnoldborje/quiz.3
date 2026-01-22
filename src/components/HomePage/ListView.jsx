import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices } from '../../features/services/serviceSlice';
import Loader from '../common/Loader';
import Message from '../common/Message';

const ListView = () => {
  const dispatch = useDispatch();

  const { services, loading, error } = useSelector(
    state => state.services || { services: [], loading: false, error: null }
  );

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <Message text={error} />;

  return (
    <div>
      <h2>Roofing & Gutter Services</h2>
      {services.map(service => (
        <div key={service.id}>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ListView;
