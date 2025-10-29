import RecommendIcon from '@mui/icons-material/Recommend';
import { BoxStyle, RandomWord, StyleMain } from '../Main/styleMain';
import GeneratingTokensIcon from '@mui/icons-material/GeneratingTokens';
import RandomWords from '../RandomWord';
import History from '../HistorySearch';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { ErrorOutline } from '@mui/icons-material';
function Box({
  load,
  getInfo,
  setWord,
  handleClickAdd,
  result,
  imgVikipediya,

  error,
}) {
  return (
    <>
      <div
        style={{
          display: load ? 'flex' : 'none',
          position: 'absolute',
          left: 0,
          top: 0,
        }}
        id="load"
        className="load"
      >
        <span className="loader"></span>
      </div>

      <BoxStyle>
        <RandomWords getInfo={getInfo}></RandomWords>
        <StyleMain>
          <nav>
            <h1>English Dictionary</h1>
            <div style={{ display: 'flex', padding: 10, gap: 3 }}>
              <input onChange={(e) => setWord(e.target.value)} type="text" />
              <button onClick={() => handleClickAdd()}>
                <GeneratingTokensIcon />
              </button>
            </div>
            {result.map((item) => {
              return (
                <>
                  <p>
                    Word title: <strong>{item.word}</strong>
                  </p>
                  <h4 style={{ color: 'red' }}>Meaning:</h4>
                  {item.meanings?.map((item) => {
                    return (
                      <>
                        <p>
                          {item.partOfSpeech}:
                          <strong>{item.definitions[0].definition}</strong>
                        </p>
                      </>
                    );
                  })}
                  <p>
                    <strong></strong>
                  </p>
                  <audio controls src={item.phonetics[1]?.audio}></audio>
                  <a target="_blank" href={item.sourceUrls[0]}>
                    <p
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        color: 'blue',
                        cursor: 'pointer',
                      }}
                    >
                      <img src={imgVikipediya} alt="Vikipediya" />
                      Search Wikipendiya
                    </p>
                  </a>
                </>
              );
            })}
            {error ? (
              <p
                style={{
                  color: 'red',
                  fontSize: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {error}
                <ErrorOutline></ErrorOutline>
              </p>
            ) : (
              ''
            )}
          </nav>
        </StyleMain>
        <History getInfo={getInfo} result={result}></History>
      </BoxStyle>
    </>
  );
}
export default Box;
