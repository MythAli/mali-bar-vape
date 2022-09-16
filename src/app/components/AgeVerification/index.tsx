// Main Imports
import { FC, Fragment } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { defaultLoader as imageLoader } from '../../utils/imageLoaders';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// Components
const Wrapper = styled.div`
  width: 85%;
  position: absolute;
  top: 10rem;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  padding: 1rem;
  background-color: var(--main-white);
  z-index: 1050;
  font-family: sans-serif;

  .alert-title {
    color: var(--main-white);
    background-color: var(--warning-red);
    font-size: 2rem;
    padding: 0.5rem;
  }

  .alert-message-1,
  .alert-message-2 {
    font-size: 1.5rem;
  }

  .alert-message-1 {
    margin-bottom: 1rem;
  }

  .alert-message-2 {
    margin-bottom: 2rem;
  }

  .colored-text {
    color: var(--warning-red);
    font-weight: bolder;
  }

  .yes-button,
  .no-button {
    padding: 1rem;
    margin-bottom: 2rem;
    width: 85%;
    font-size: 1.5rem;
    cursor: pointer;
  }

  .yes-button {
    color: var(--main-white);
    background-color: var(--warning-red);
    border: none;
  }

  .no-button {
    background-color: var(--main-white);
    border: 0.5px solid var(--main-grey);
  }

  @media (min-width: 1000px) {
    width: 85rem;

    .button-div {
      display: flex;
      align-items: center;
      justify-content: space-evenly;

      & > button {
        width: 45%;
      }
    }
  }
`;

const Logo = styled.div`
  margin: auto;
  margin-top: 1rem;
  position: relative;
  aspect-ratio: 490 / 547;
  /* width: clamp(8rem, 25vw, 12rem); */
  width: 8rem;
  margin-bottom: 1rem;
`;

const Cover = styled.div`
  width: 100vw;
  height: 100vh;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 1000;
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ onAcceptingVerification: () => void }> = ({
  onAcceptingVerification,
}) => {
  const onDenyingVerification = () => {
    window.location.href = 'https://google.com';
  };

  return (
    <Fragment>
      <Cover />
      <Wrapper>
        <p className='alert-title'>Please Verify Your Age</p>
        <Logo>
          <Image
            loader={imageLoader}
            src='logo/main-black.png'
            alt='Logo'
            layout='fill'
            sizes='6rem'
          />
        </Logo>
        <p className='alert-message-1'>
          The products available on this website are{' '}
          <span className='colored-text'>
            age-restricted and intended for adults of legal smoking age only.
          </span>
        </p>
        <p className='alert-message-2'>
          By entering our website, you affirm that you are of legal smoking age
          in your jurisdication and you agree to be Age Verified
        </p>
        <div className='button-div'>
          <button onClick={onAcceptingVerification} className='yes-button'>
            YES, I AM OVER 21
          </button>
          <button onClick={onDenyingVerification} className='no-button'>
            NO, I AM UNDER 21
          </button>
        </div>
      </Wrapper>
    </Fragment>
  );
};

export default Main;
