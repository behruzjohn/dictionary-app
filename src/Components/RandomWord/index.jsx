import { useEffect, useState } from 'react';
import { RandomWord } from '../Main/styleMain';
import GeneratingTokensIcon from '@mui/icons-material/GeneratingTokens';

function RandomWords({ getInfo }) {
  const [loadWord, setLoadWord] = useState(false);
  const [randomWord, setWord] = useState('');
  const [clickedI, setClickedI] = useState('');

  const words = [
    'Happiness',
    'Trust',
    'Dream',
    'Hard work',
    'Friendship',
    'Patience',
    'Love',
    'Knowledge',
    'Courage',
    'Hope',
    'Honesty',
    'Motherland',
    'Strength',
    'Respect',
    'Victory',
    'Kindness',
    'Freedom',
    'Family',
    'Peace',
    'Honor',
  ];

  function handleClickBtn() {
    setWord('');
    setLoadWord(true);
    const a = Math.floor(Math.random() * words.length);
    setTimeout(() => {
      setLoadWord(false);
      setWord(words[a]);
      //   const old = JSON.parse(localStorage.getItem('savedWord')) || [];
      //   const add = [...old, randomWord];
      //   localStorage.setItem('savedWord', JSON.stringify(add));
    }, 3000);
  }
  useEffect(() => {
    getInfo(clickedI);
  }, [clickedI]);

  return (
    <>
      <RandomWord>
        <div>
          <nav>
            <h2>Word of the Day</h2>
            <button
              onClick={() => handleClickBtn()}
              style={{
                backgroundColor: 'orange',
              }}
            >
              Generete Word <GeneratingTokensIcon />
            </button>
            <div
              style={{ display: loadWord ? 'flex' : 'none' }}
              className="loadd"
            >
              <div className="loaderr"></div>
            </div>
            <div>
              <h3
                style={{ color: 'blue', cursor: 'pointer' }}
                onClick={() => setClickedI(randomWord)}
              >
                {randomWord}
              </h3>
            </div>
          </nav>
        </div>
      </RandomWord>
    </>
  );
}

export default RandomWords;
