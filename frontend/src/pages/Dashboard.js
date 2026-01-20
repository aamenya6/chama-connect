import { useEffect, useState } from 'react';
import { getChamas } from '../services/api';

export default function Dashboard({ token }) {
  const [chamas, setChamas] = useState([]);

  useEffect(() => {
    const fetchChamas = async () => {
      const res = await getChamas(token);
      setChamas(res.data);
    };
    fetchChamas();
  }, [token]);

  return (
    <div>
      <h1>My Chamas</h1>
      {chamas.map(chama => (
        <div key={chama._id}>
          <h2>{chama.name}</h2>
          <p>{chama.description}</p>
        </div>
      ))}
    </div>
  );
}
