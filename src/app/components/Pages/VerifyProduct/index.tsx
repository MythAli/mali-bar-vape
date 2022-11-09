// MAIN IMPORTS
import { FC, useState, useRef, useCallback, memo, SyntheticEvent } from 'react';
import styled from 'styled-components';

// API CALLS IMPORTS
import verify_product from '../../../../api_calls/verify_product';

// STYLED COMPONENTS IMPORTS
import Button from '../../UI/styledComponents/BlackButton';

// A valid code is 9003359466966219

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  width: 100%;

  .title {
    font-size: 4rem;
    margin-bottom: 2rem;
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
    ${Button} {
      margin: 0 1.5rem;
      margin-bottom: 2.5rem;
      font-size: clamp(1.3rem, 5vw, 1.8rem);
    }

    input {
      padding: 1rem;
      outline: none;
    }

    button {
      background-color: var(--main-black);
      color: var(--main-white);
      border: none;
      transition: background-color 100ms ease-in;
      cursor: pointer;

      &:hover {
        background-color: var(--main-hover);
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

      ${Button} {
        padding: 1rem 4rem;
      }
    }

    .answer-div {
      width: 55rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC = () => {
  const [answer, setAnswer] = useState<{
    message: string;
    numberOfInquries: string;
  }>({ message: '', numberOfInquries: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const codeRef = useRef<HTMLInputElement>(null);

  const verifyButtonClickHandler = useCallback(async (e: SyntheticEvent) => {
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
      const result = await verify_product(code);

      if (result.error) {
        setError(() => result.error || 'Something went wrong!');
      }

      if (result.data) {
        const { state, times } = result.data;

        // Not verified
        if (state === 0 || state === -1) {
          setError(() => 'The security code you inquired about is incorrect.');
        }

        // Verified
        if (state === 1 || state === 4) {
          setAnswer(() => ({
            message: 'The security code you inquired about is correct.',
            numberOfInquries: times.toString(),
          }));
        }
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

      <form className='input-form' onSubmit={verifyButtonClickHandler}>
        <input
          type='text'
          ref={codeRef}
          placeholder='Enter your security code'
        />
        <Button type='submit'>Verify</Button>
      </form>
      <section className='answer-div'>{content}</section>
    </Wrapper>
  );
};
export default memo(Main);
