import { useEffect, useState } from 'react';
import { HistoryStlye } from '../Main/styleMain';
import { NoFood, UndoRounded } from '@mui/icons-material';
import WifiFindIcon from '@mui/icons-material/WifiFind';

function History({ getInfo, result }) {
  const [local, setLocal] = useState([]);

  const [clickedI, setClickedI] = useState('');
  useEffect(() => {
    const locals = JSON.parse(localStorage.getItem('savedWord')) || [];
    const a = locals.slice(-5);

    setLocal(a);
  }, [result]);

  useEffect(() => {
    getInfo(clickedI);
  }, [clickedI]);

  return (
    <HistoryStlye>
      <nav>
        <h2>History search</h2>
        {!local.length ? (
          <h3
            style={{
              color: 'red',
              padding: 20,
            }}
          >
            Siz hali hech narsa qidirmadingiz!
            <WifiFindIcon />
          </h3>
        ) : (
          local?.map((item, index) => {
            return (
              <p
                key={index}
                onClick={() => setClickedI(item)}
                style={{ color: 'blue', cursor: 'pointer' }}
              >
                {index + 1}.{item}
              </p>
            );
          })
        )}
      </nav>
    </HistoryStlye>
  );
}
export default History;
