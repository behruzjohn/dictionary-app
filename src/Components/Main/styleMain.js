import styled from 'styled-components';

export const StyleMain = styled.div`
  width: 800px;
  background-color: aqua;
  border-radius: 20px;
  color: black;
  font-family: cursive;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  nav {
    padding: 20px;
  }

  nav input {
    border-radius: 8px;
    width: 100%;
  }

  img {
    width: 40px;
    height: 40px;
  }

  @media (max-width: 600px) {
    width: 90%;
    height: auto;
  }
`;
export const BoxStyle = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: flex-start;
  min-height: 300px;
  height: auto;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 10px;

    & > * {
      width: 90%;
    }

    nav h1 {
      font-size: 20px;
      text-align: center;
    }

    nav input {
      width: 100%;
      font-size: 16px;
    }

    audio {
      width: 100%;
    }
  }
`;

export const HistoryStlye = styled.div`
  /* position: absolute;
  top: 250px;
  right: 35px; */
  width: 300px;
  color: black;
  height: 300px;
  background-color: yellow;
  border-radius: 12px;
`;

export const RandomWord = styled.div`
  /* position: absolute;
  top: 250px;
  right: 35px; */
  width: 300px;
  color: black;
  height: 300px;
  background-color: #fff;
  border-radius: 12px;
  .loadd {
    display: flex;
    justify-content: center;
    margin-top: 15px;
  }

  .loaderr {
    width: 50px;
    aspect-ratio: 2;
    --_g: no-repeat radial-gradient(circle closest-side, orange 90%, #0000);
    background: var(--_g) 0% 50%, var(--_g) 50% 50%, var(--_g) 100% 50%;
    background-size: calc(100% / 3) 50%;
    animation: l3 1s infinite linear;
  }
  @keyframes l3 {
    20% {
      background-position: 0% 0%, 50% 50%, 100% 50%;
    }
    40% {
      background-position: 0% 100%, 50% 0%, 100% 50%;
    }
    60% {
      background-position: 0% 50%, 50% 100%, 100% 0%;
    }
    80% {
      background-position: 0% 50%, 50% 50%, 100% 100%;
    }
  }
`;
