// MAIN IMPORTS
import { FC, memo } from 'react';
import styled from 'styled-components';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
export interface QAndA {
  question: string;
  answer: string;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  margin: auto;
  width: 90%;
  margin-bottom: 3rem;
  padding: 1rem;
  background-color: var(--main-lgrey);

  .question-div,
  .answer-div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin-bottom: 0.5rem;
  }

  .question,
  .answer {
    font-weight: bold;
    font-size: 1.6rem;
  }

  .question-value,
  .answer-value {
    font-size: 1.5rem;
  }

  .question-value {
    color: hsl(192, 81%, 35%);
  }

  @media (min-width: 1000px) {
    width: 70%;
    padding: 1.5rem;
    .question-div,
    .answer-div {
      flex-direction: row;
      justify-content: start;
      align-items: start;
    }

    .question-div {
      margin-bottom: 1rem;
    }

    .question,
    .answer {
      width: 6%;
      text-align: start;
    }

    .question-value,
    .answer-value {
      margin-left: 5rem;
      text-align: start;
    }
  }

  @media (min-width: 1350px) {
    width: 94.5rem;
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<QAndA> = ({ question, answer }) => {
  return (
    <Wrapper>
      <div className='question-div'>
        <p className='question'>Question:</p>
        <p className='question-value'>{question}?</p>
      </div>
      <div className='answer-div'>
        <p className='answer'>Answer:</p>
        <p className='answer-value'>{answer}</p>
      </div>
    </Wrapper>
  );
};

export default memo(Main);
