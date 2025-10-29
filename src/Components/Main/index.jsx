import { useEffect, useState } from 'react';
import { RandomWord, StyleMain } from './styleMain';
import SearchIcon from '@mui/icons-material/Search';
import { ErrorOutline, Try } from '@mui/icons-material';
import imgVikipediya from '../../assets/Wiki.png';

import { useNavigate } from 'react-router-dom';
import Box from '../Box';

function Main() {
  const [searchWord, setWord] = useState('');
  const [result, setResult] = useState([]);
  const [error, setError] = useState(null);
  const [load, setLoad] = useState(false);
  const [clickedLikeIcon, setClickedLikeIcon] = useState(false);
  const navigate = useNavigate();

  const defualUrl = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
  async function getInfo(searchWord) {
    try {
      if (searchWord) {
        setLoad(true);
        setError(null);
        const data = await fetch(`${defualUrl}${searchWord}`);
        const result = await data.json();

        if (data.ok) {
          setResult(result);
          setLoad(false);
        } else {
          setError("Bunday so'z topilmadi!");
          setResult([]);
          setLoad(false);
        }
      }
    } catch (error) {
      console.log(error);
      setLoad(false);
    }
  }

  function handleClickAdd() {
    setResult([]);
    getInfo(searchWord);
    if (searchWord) {
      const old = JSON.parse(localStorage.getItem('savedWord')) || [];
      const add = [...old, searchWord];
      localStorage.setItem('savedWord', JSON.stringify(add));
    }
  }
  function handleClickSave(result) {
    setClickedLikeIcon(clickedLikeIcon ? false : true);
    if (!clickedLikeIcon) {
      const old = JSON.parse(localStorage.getItem('saved')) || [];
      const add = [...old, result];
      localStorage.setItem('saved', JSON.stringify(add));
    }
  }
  // useEffect(() => {
  //   getInfo();
  // }, []);

  return (
    <>
      <Box
        load={load}
        getInfo={getInfo}
        setWord={setWord}
        handleClickAdd={handleClickAdd}
        result={result}
        imgVikipediya={imgVikipediya}
        handleClickSave={handleClickSave}
        clickedLikeIcon={clickedLikeIcon}
        error={error}
      ></Box>
    </>
  );
}

export default Main;
