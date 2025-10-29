import { useEffect, useState } from 'react';
import { HistoryStlye } from '../Main/styleMain';

function History({ getInfo, result }) {
  const [local, setLocal] = useState([]);
  const [clickedI, setClickedI] = useState('');
  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('savedWord')) || [];
    const a = local.slice(-5);

    setLocal(a);
  }, [result]);

  useEffect(() => {
    getInfo(clickedI);
  }, [clickedI]);

  return (
    <HistoryStlye>
      <nav>
        <h2>History search</h2>
        {local?.map((item, index) => {
          return (
            <p
              key={index}
              onClick={() => setClickedI(item)}
              style={{ color: 'blue', cursor: 'pointer' }}
            >
              {index + 1}.{item}
            </p>
          );
        })}
      </nav>
    </HistoryStlye>
  );
}
export default History;
