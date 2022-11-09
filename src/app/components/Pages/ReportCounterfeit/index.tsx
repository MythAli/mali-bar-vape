// MAIN IMPORTS
import { FC, useRef, useState, useCallback, memo, SyntheticEvent } from 'react';
import styled from 'styled-components';

// STYLED COMPONENTS IMPORTS
import Button from '../../UI/styledComponents/BlackButton';

// API CALLS IMPORTS
import send_email from '../../../../api_calls/send_email';

// TS IMPORTS
import {
  EmailData,
  DBWriteReqDataCounterfeitReports,
} from '../../../../common/types';
import { MainRes as RequestRes } from '../../../../../pages/api/send-email';

/* +++++++++++++++++++++++++++++++++++++++++++
  STYLED COMPONENTS
  +++++++++++++++++++++++++++++++++++++++++++ */
// COMPONENTS
const Wrapper = styled.div`
  margin-bottom: 5rem;

  form {
    width: 90%;
    margin: auto;
    text-align: center;

    .input-div,
    .link-div {
      margin-bottom: 2rem;
      .input-inner-div,
      .link-inner-div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        label,
        input,
        textarea {
          font-size: clamp(1.3rem, 5vw, 1.8rem);
        }

        label {
          margin-bottom: 0.5rem;
          font-weight: bold;
        }

        input,
        textarea {
          width: 100%;
          padding: 1rem;
          outline: none;
          border: 1px solid rgba(0, 0, 0, 0.3);
        }
      }

      .description-inner-div {
        textarea {
          height: 10rem;
        }
      }

      .invalid-popup {
        color: var(--main-red);
        font-size: clamp(1.3rem, 5vw, 1.6rem);
        text-align: left;
        padding: 0 1rem;
      }
    }

    ${Button} {
      width: 100%;
      font-size: clamp(1.3rem, 5vw, 1.8rem);
    }

    .submit-status {
      margin: 2rem auto;
      padding: 0.5rem;
      text-align: center;
      font-size: clamp(1.3rem, 5vw, 1.6rem);
      background-color: hsl(0, 0%, 95%);
    }

    .submit-status-success {
      color: var(--success-green);
    }
    .submit-status-error {
      color: var(--error-red);
    }
  }

  .answer-div {
    width: 95%;
    margin: 2rem auto;
    background-color: hsl(0, 0%, 95%);
    font-size: clamp(1.3rem, 5vw, 1.6rem);

    .content {
      padding: 1rem 2rem;

      .answer {
        p {
          color: var(--success-green);
        }
        span {
          font-weight: bold;
        }
      }
    }

    .error {
      color: var(--error-red);
    }
  }

  @media (min-width: 350px) {
    form {
      text-align: start;
      .input-div {
        .input-inner-div {
          flex-direction: row;
          justify-content: start;
          align-items: start;

          label {
            width: 20%;
            margin: 0;
            margin-right: auto;
          }

          input,
          textarea {
            width: 70%;
          }
        }

        .invalid-popup {
          padding-left: 30%; // 100% - width of inputs
        }
      }

      .link-div {
        text-align: center;
      }
    }
  }

  @media (min-width: 600px) {
    form {
      width: 54rem;
    }
    .answer-div {
      width: 54rem;
    }
  }
`;

/* +++++++++++++++++++++++++++++++++++++++++++
  MAIN COMPONENT
  +++++++++++++++++++++++++++++++++++++++++++ */
const Main: FC<{ source: string }> = ({ source }) => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);

  const [nameValid, setNameValid] = useState<[boolean, string]>([true, '']);
  const [emailValid, setEmailValid] = useState<[boolean, string]>([true, '']);
  const [descriptionValid, setDescriptionValid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [linkValid, setlinkValid] = useState<[boolean, string]>([true, '']);

  const [answer, setAnswer] = useState<JSX.Element>(<p />);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const formSubmitHandler = useCallback(async (e: SyntheticEvent) => {
    e.preventDefault();

    setIsLoading(() => true);
    setError(() => '');
    setAnswer(() => <p />);

    setNameValid(() => [true, '']);
    setEmailValid(() => [true, '']);
    setDescriptionValid(() => [true, '']);
    setlinkValid(() => [true, '']);

    const name = nameRef.current;
    const email = emailRef.current;
    const description = descriptionRef.current;
    const link = linkRef.current;

    const nameValue = name ? name.value : '';
    const emailValue = email ? email.value : '';
    const descriptionValue = description ? description.value : '';
    const linkValue = link ? link.value : '';

    // Validate email:
    const validEmailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (!emailValue.match(validEmailRegex)) {
      setEmailValid(() => [false, 'Email format not valid!']);
      setIsLoading(() => false);
    }
    // Validate description:
    else if (descriptionValue.trim().length < 20) {
      setDescriptionValid(() => [
        false,
        'Description has to be at least 20 characters long!',
      ]);
      setIsLoading(() => false);
    }
    // Send Email
    else {
      const adminEmailData: EmailData = {
        dynamicTemplateData: {
          source,
          name: nameValue,
          email: emailValue,
          description: descriptionValue,
          link: linkValue,
        },
      };

      const dBReqData: DBWriteReqDataCounterfeitReports = {
        table_name: 'counterfeit_reports',
        item_id_name: 'report_id',
        to_write: {
          r_name: nameValue,
          email: emailValue,
          description: descriptionValue,
          link: linkValue,
          resolved: false,
          resolved_date: '',
        },
      };

      const response: RequestRes = await send_email(
        adminEmailData,
        dBReqData,
        null,
      );

      if (response.item_id) {
        setAnswer(() => (
          <div className='answer'>
            <p>
              Request submitted successfully, thank you for reporting this to
              us.
            </p>
          </div>
        ));
      } else if (response.error) {
        setError(() => response.error || 'Something went wrong!');
      }

      setIsLoading(() => false);
    }
  }, []);

  let content = <p></p>;

  if (answer.props.children) {
    content = <div className='content'>{answer}</div>;
  }

  if (error) {
    content = <p className='error content'>{error}</p>;
  }

  if (isLoading) {
    content = <p className='content'>Submitting...</p>;
  }

  return (
    <Wrapper>
      <form onSubmit={formSubmitHandler}>
        <div className='input-div name-div'>
          <div className='input-inner-div name-inner-div'>
            <label htmlFor='name'>Name</label>
            <input
              type='text'
              name='name'
              id='name'
              placeholder='Name'
              ref={nameRef}
              required
            />
          </div>
          {!nameValid[0] && <p className='invalid-popup'>{nameValid[1]}</p>}
        </div>
        <div className='input-div email-div'>
          <div className='input-inner-div email-inner-div'>
            <label htmlFor='email'>Email</label>
            <input
              type='email'
              name='email'
              id='email'
              placeholder='Email'
              ref={emailRef}
              required
            />
          </div>
          {!emailValid[0] && <p className='invalid-popup'>{emailValid[1]}</p>}
        </div>
        <div className='input-div description-div'>
          <div className='input-inner-div description-inner-div'>
            <label htmlFor='description'>Description</label>
            <textarea
              id='description'
              name='description'
              placeholder='Description'
              ref={descriptionRef}
              required
            />
          </div>
          {!descriptionValid[0] && (
            <p className='invalid-popup'>{descriptionValid[1]}</p>
          )}
        </div>
        <div className='link-div'>
          <div className='link-inner-div'>
            <label htmlFor='link'>
              Please provide the link of where you found the counterfeit product
              being sold
            </label>
            <input
              type='url'
              name='link'
              id='link'
              placeholder='Link'
              ref={linkRef}
              required
            />
          </div>
          {!linkValid[0] && <p className='invalid-popup'>{linkValid[1]}</p>}
        </div>
        <Button type='submit'>Submit</Button>
      </form>
      <section className='answer-div'>{content}</section>
    </Wrapper>
  );
};

export default memo(Main);
