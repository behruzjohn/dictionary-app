import { useEffect, useState } from 'react';
import Box from '../Box';

function Saved() {
  const [savedWords, setSavedWords] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved')) || [];
    setSavedWords(saved);
  }, []);

  return (
    <div>
      <h2>Saved Words</h2>
      {savedWords.length === 0 ? (
        <p>No saved words yet.</p>
      ) : (
        <div>
          <Box savedWords={savedWords} />
        </div>
      )}
    </div>
  );
}

export default Saved;
