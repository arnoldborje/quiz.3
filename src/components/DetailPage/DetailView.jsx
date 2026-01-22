// components/DetailPage/DetailView.jsx
import { useParams } from 'react-router-dom';

const DetailView = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Service Detail</h2>
      <p>Service ID: {id}</p>
    </div>
  );
};

export default DetailView;
