// MAIN IMPORTS
import React, { useState, useRef, useCallback, Fragment } from 'react';
import 'regenerator-runtime/runtime';
import type { NextPage } from 'next';
import styled from 'styled-components';

// A valid code is 9003359466966219

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  width: 100%;

  .title {
    font-size: 4rem;
    margin: 8rem 0 2rem 0;
    text-align: center;
  }

  .instructions {
    margin: 0 1rem;
    font-size: 1.7rem;
    opacity: 0.8;
    text-align: center;
  }

  .inst-1 {
    margin-bottom: 0.5rem;
  }

  .inst-2 {
    margin-bottom: 4rem;
  }

  .input-form {
    display: flex;
    flex-direction: column;
    margin-bottom: 2rem;

    input,
    button {
      margin: 0 1.5rem;
      margin-bottom: 2.5rem;
      padding: 1rem;
      outline: none;
      font-size: clamp(1.3rem, 5vw, 1.8rem);
    }

    input {
    }

    button {
      background-color: var(--main-black);
      color: var(--main-white);
      border: none;
      transition: background-color 100ms ease-in;
      cursor: pointer;

      &:hover {
        background-color: var(--main-lblue);
      }
    }
  }

  .answer-div {
    width: 95%;
    margin: 0 auto 2rem auto;
    background-color: hsl(0, 0%, 95%);
    font-size: 1.5rem;

    .content {
      padding: 1rem 2rem;

      .answer {
        color: var(--success-green);
      }

      .number-of-inquries {
      }
    }

    .error {
      color: var(--error-red);
    }
  }

  @media (min-width: 750px) {
    .input-form {
      flex-direction: row;
      justify-content: center;

      input {
        width: 40rem;
      }

      button {
        padding: 1rem 4rem;
      }
    }

    .answer-div {
      width: 55rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  PAGE COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: NextPage = () => {
  const [answer, setAnswer] = useState<{
    message: string;
    numberOfInquries: string;
  }>({ message: '', numberOfInquries: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const codeRef = useRef<HTMLInputElement>(null);

  const verifyButtonClickHandler = useCallback(async e => {
    e.preventDefault();

    setIsLoading(() => true);
    setError(() => '');
    setAnswer(() => ({ message: '', numberOfInquries: '' }));

    const code = codeRef.current ? codeRef.current.value.trim() : '';

    // If no value was inputed
    if (!code) {
      setError(() => 'No code was inputed, please input a code.');
      setIsLoading(() => false);
    }
    // If a value was inputed
    else {
      try {
        const URL = `https://ck.fw-12365.com/ashx/SecurityQueryApi.ashx`;
        const KEY = 'tc201805051108';
        const response = await fetch(
          `${URL}?Key=${KEY}&FWCode=${code}&Lang=en-gb`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        );

        if (!response.ok) {
          throw new Error('Something went wrong!');
        }

        const data = await response.json();
        console.log(data);
        const { State: state, Times: times } = data;
        console.log(state, times);

        // Not verified
        if (state === 0 || state === -1) {
          setError(() => 'The security code you inquired about is incorrect.');
        }

        // Verified
        if (state === 1 || state === 4) {
          setAnswer(() => ({
            message: 'The security code you inquired about is correct.',
            numberOfInquries: times,
          }));
        }
      } catch (err: any) {
        setError(() => err?.message); // Message was "Failed to fetch"
      }
      setIsLoading(() => false);
    }
  }, []);

  let content = <p></p>;

  if (answer.message) {
    content = (
      <div className='content'>
        <p className='answer'>{answer.message}</p>
        <p className='number-of-inquries'>
          The code has been inquired {answer.numberOfInquries} times
        </p>
      </div>
    );
  }

  if (error) {
    content = <p className='error content'>{error}</p>;
  }

  if (isLoading) {
    content = <p className='content'>Verifying...</p>;
  }

  return (
    <Wrapper>
      <p className='title'>Verify Product</p>
      <p className='instructions inst-1'>
        Locate the authentication label and scratch off its coating to obtain
        the security code.
      </p>
      <p className='instructions inst-2'>
        Then enter your security code below.
      </p>

      <form className='input-form'>
        <input
          type='text'
          ref={codeRef}
          placeholder='Enter your security code'
        />
        <button type='submit' onClick={verifyButtonClickHandler}>
          Verify
        </button>
      </form>
      <section className='answer-div'>{content}</section>
    </Wrapper>
  );
};

export default Main;
