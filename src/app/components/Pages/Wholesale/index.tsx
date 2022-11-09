// MAIN IMPORTS
import React, {
  FC,
  useRef,
  useState,
  useCallback,
  memo,
  SyntheticEvent,
} from 'react';
import styled from 'styled-components';
// import IntlTelInput from 'react-intl-tel-input';
import { getDataSet } from 'iso3166-2-db';

// STYLED COMPONENTS IMPORTS
import Button from '../../UI/styledComponents/BlackButton';

// API CALLS IMPORTS
import send_email from '../../../../api_calls/send_email';

// TS IMPORTS
import {
  EmailData,
  DBWriteReqDataWholesaleRequests,
  CountryRegionData,
} from '../../../../common/types';
import { MainRes as RequestRes } from '../../../../../pages/api/send-email';
// import { CountryData } from 'react-intl-tel-input';

// CSS IMPORTS
import 'react-intl-tel-input/dist/main.css';

/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL SCRIPT
  +++++++++++++++++++++++++++++++++++++++++++ */
// GETTING COUNTRIES AND STATES
const countryRegionData: CountryRegionData = getDataSet();
const countryRegions: { [key: string]: string[] } = {};
const countries: string[] = [];

for (const [_, value] of Object.entries(countryRegionData)) {
  const countryName = value.names.geonames;
  countries.push(countryName);

  const states: string[] = [];

  value.regions.forEach(region => {
    states.push(region.name);
  });

  countryRegions[`${countryName}`] = states.sort();
}
countries.sort();

const fakeCountryIndex = countries.indexOf('Israel');
if (fakeCountryIndex !== -1) {
  countries.splice(fakeCountryIndex, 1);
}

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

    .input-div {
      margin-bottom: 2rem;
      .input-inner-div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        label,
        .input-field,
        select,
        textarea {
          font-size: clamp(1.3rem, 5vw, 1.8rem);
        }

        label {
          margin-bottom: 0.5rem;
          font-weight: bold;
        }

        .input-field,
        select,
        textarea {
          width: 100%;
          padding: 1rem;
          outline: none;
          border: 1px solid rgba(0, 0, 0, 0.3);
        }

        .intl-tel-input {
          width: 100%;
          border: none;
          margin: 0;
          padding: 0;
        }

        .form-control {
          width: 100%;
          height: 100%;
          margin: 0;
          padding: 1rem 4rem;
          font-size: clamp(1.3rem, 5vw, 1.8rem);
          border: 1px solid rgba(0, 0, 0, 0.3);
        }
      }

      .requirements-inner-div {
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

  @media (min-width: 400px) {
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

          .input-field,
          .intl-tel-input,
          select,
          textarea {
            width: 70%;
          }
        }

        .invalid-popup {
          padding-left: 30%; // 100% - width of inputs
        }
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
  // Phone number state handling
  const [phoneValue, setPhoneValue] = useState<string>('');
  const [formattedPhoneValue, setFormattedPhoneValue] = useState<string>('');

  // const phoneValueChangeHandler = (
  //   isValid: boolean,
  //   value: string,
  //   _: CountryData,
  //   fullNumber: string,
  // ) => {
  //   setPhoneValue(() => value);
  //   setFormattedPhoneValue(() => fullNumber);
  //   setPhoneValid(() => [isValid, 'Invalid phone number']);
  // };

  // const phoneValueBlurHandler = (
  //   isValid: boolean,
  //   _: string,
  //   selectedCountryData: CountryData,
  // ) => {
  //   if (isValid) {
  //     const country = selectedCountryData.name || '';
  //     if (
  //       countries.indexOf(country) !== -1 &&
  //       countryRef.current &&
  //       stateRef.current
  //     ) {
  //       countryRef.current.value = country;
  //       setRegions(() => countryRegions[country]);
  //     }
  //   }
  // };

  // Regions state handling
  const [regions, setRegions] = useState<string[]>(
    countryRegions['United States'],
  );

  const countryChangeHandler = (e: React.FormEvent<HTMLSelectElement>) => {
    const country = e.currentTarget.value;
    setRegions(() => countryRegions[country]);
  };

  // HTTP request state handling
  const [answer, setAnswer] = useState<JSX.Element>(<p />);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Input fields refs
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  // const phoneRef = useRef<IntlTelInput>(null);
  const companyNameRef = useRef<HTMLInputElement>(null);
  const streetLine1Ref = useRef<HTMLInputElement>(null);
  const streetLine2Ref = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef<HTMLSelectElement>(null);
  const zipcodeRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const requirementsRef = useRef<HTMLTextAreaElement>(null);

  // Input fields validation states
  const [nameValid, setNameValid] = useState<[boolean, string]>([true, '']);
  const [emailValid, setEmailValid] = useState<[boolean, string]>([true, '']);
  const [phoneValid, setPhoneValid] = useState<[boolean, string]>([true, '']);
  const [companyNameValid, setCompanyNameValid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [streetLine1Valid, setStreetLine1Valid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [streetLine2Valid, setStreetLine2Valid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [cityValid, setCityValid] = useState<[boolean, string]>([true, '']);
  const [stateValid, setStateValid] = useState<[boolean, string]>([true, '']);
  const [zipcodeValid, setZipcodeValid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [countryValid, setCountryValid] = useState<[boolean, string]>([
    true,
    '',
  ]);
  const [requirementsValid, setRequirementsValid] = useState<[boolean, string]>(
    [true, ''],
  );

  const formSubmitHandler = useCallback(async (e: SyntheticEvent) => {
    e.preventDefault();

    // Resetting on submit
    setIsLoading(() => true);
    setError(() => '');
    setAnswer(() => <p />);
    setNameValid(() => [true, '']);
    setEmailValid(() => [true, '']);
    setPhoneValid(() => [true, '']);
    setCompanyNameValid(() => [true, '']);
    setStreetLine1Valid(() => [true, '']);
    setStreetLine2Valid(() => [true, '']);
    setCityValid(() => [true, '']);
    setStateValid(() => [true, '']);
    setZipcodeValid(() => [true, '']);
    setCountryValid(() => [true, '']);
    setRequirementsValid(() => [true, '']);

    // Extracting elements
    const name = nameRef.current;
    const email = emailRef.current;
    const companyName = companyNameRef.current;
    const streetLine1 = streetLine1Ref.current;
    const streetLine2 = streetLine2Ref.current;
    const city = cityRef.current;
    const state = stateRef.current;
    const zipcode = zipcodeRef.current;
    const country = countryRef.current;
    const requirements = requirementsRef.current;

    // Extracting values
    const nameValue = name ? name.value : '';
    const emailValue = email ? email.value : '';
    const companyNameValue = companyName ? companyName.value : '';
    const streetLine1Value = streetLine1 ? streetLine1.value : '';
    const streetLine2Value = streetLine2 ? streetLine2.value : '';
    const cityValue = city ? city.value : '';
    const stateValue = state ? state.value : '';
    const zipcodeValue = zipcode ? zipcode.value : '';
    const countryValue = country ? country.value : '';
    const requirementsValue = requirements ? requirements.value : '';

    // Setting needed values
    // const allowedPhoneNumberLength =
    //   phoneRef.current &&
    //   phoneRef.current.state.placeholder.replace(/\D/g, '').length;

    const address = `${streetLine1Value} ${
      streetLine2Value ? ',' + streetLine2Value : ''
    }${cityValue}, ${stateValue} ${zipcodeValue} ${countryValue}`;

    // Validate email
    const validEmailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (!emailValue.match(validEmailRegex)) {
      setEmailValid(() => [false, 'Email format not valid!']);
      setIsLoading(() => false);
    }
    // Validate requirements
    else if (requirementsValue.trim().length < 20) {
      setRequirementsValid(() => [
        false,
        'Requirements has to be at least 20 characters long!',
      ]);
      setIsLoading(() => false);
    }
    // Validate phone number
    // else if (phoneValue.length !== allowedPhoneNumberLength) {
    //   setPhoneValid(() => [
    //     false,
    //     `Phone number must be ${allowedPhoneNumberLength} numbers long!`,
    //   ]);
    //   setIsLoading(() => false);
    // }
    // Validate zipcode
    else if (isNaN(+zipcodeValue)) {
      setZipcodeValid(() => [false, `Zipcode must be a number`]);
      setIsLoading(() => false);
    }
    // Send Email
    else {
      const adminEmailData: EmailData = {
        dynamicTemplateData: {
          source,
          name: nameValue,
          email: emailValue,
          phone_number: formattedPhoneValue,
          company: companyNameValue,
          address,
          requirements: requirementsValue,
        },
      };

      const userEmailData: EmailData = {
        email: emailValue,
        dynamicTemplateData: {
          subject: source,
          first_name: nameValue.split(' ')[0],
        },
      };

      const dBReqData: DBWriteReqDataWholesaleRequests = {
        table_name: 'wholesale_requests',
        item_id_name: 'request_id',
        to_write: {
          r_name: nameValue,
          email: emailValue,
          phone: formattedPhoneValue,
          company: companyNameValue,
          address,
          requirements: requirementsValue,
          resolved: false,
          resolved_date: '',
        },
      };

      const response: RequestRes = await send_email(
        adminEmailData,
        dBReqData,
        userEmailData,
      );

      if (response.item_id) {
        setAnswer(() => (
          <div className='answer'>
            <p>Request submitted successfully</p> with a Request Id{' '}
            <span>"{response.item_id}"</span>.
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
    content = (
      <div className='content'>
        {answer}
        <br />
        We have also sent you a confirmation email.
        <br />
        If you can not find the email, please check your junk or spam folders.
      </div>
    );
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
              className='input-field'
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
              className='input-field'
              name='email'
              id='email'
              placeholder='Email'
              ref={emailRef}
              required
            />
          </div>
          {!emailValid[0] && <p className='invalid-popup'>{emailValid[1]}</p>}
        </div>
        {/* <div className='input-div phone-div'>
          <div className='input-inner-div phone-inner-div'>
            <label htmlFor='phone'>Phone</label>
            <IntlTelInput
              containerClassName='intl-tel-input'
              inputClassName='form-control'
              excludeCountries={['il']}
              ref={phoneRef}
              onPhoneNumberChange={phoneValueChangeHandler}
              onPhoneNumberBlur={phoneValueBlurHandler}
            />
          </div>
          {!phoneValid[0] && <p className='invalid-popup'>{phoneValid[1]}</p>}
        </div> */}
        <div className='input-div company-name-div'>
          <div className='input-inner-div company-name-inner-div'>
            <label htmlFor='company-name'>Company Name</label>
            <input
              type='text'
              className='input-field'
              name='company-name'
              id='company-name'
              placeholder='Company Name'
              ref={companyNameRef}
              required
            />
          </div>
          {!companyNameValid[0] && (
            <p className='invalid-popup'>{companyNameValid[1]}</p>
          )}
        </div>
        <div className='input-div street-line-1-div'>
          <div className='input-inner-div street-line-1-inner-div'>
            <label htmlFor='street-line-1'>Street Line 1</label>
            <input
              type='text'
              className='input-field'
              name='street-line-1'
              id='street-line-1'
              placeholder='Street Line 1'
              ref={streetLine1Ref}
              required
            />
          </div>
          {!streetLine1Valid[0] && (
            <p className='invalid-popup'>{streetLine1Valid[1]}</p>
          )}
        </div>
        <div className='input-div street-line-2-div'>
          <div className='input-inner-div street-line-2-inner-div'>
            <label htmlFor='street-line-2'>Street Line 2</label>
            <input
              type='text'
              className='input-field'
              name='street-line-2'
              id='street-line-2'
              placeholder='Street Line 2'
              ref={streetLine2Ref}
            />
          </div>
          {!streetLine2Valid[0] && (
            <p className='invalid-popup'>{streetLine2Valid[1]}</p>
          )}
        </div>
        <div className='input-div city-div'>
          <div className='input-inner-div city-inner-div'>
            <label htmlFor='city'>City</label>
            <input
              type='text'
              className='input-field'
              name='city'
              id='city'
              placeholder='City'
              ref={cityRef}
              required
            />
          </div>
          {!cityValid[0] && <p className='invalid-popup'>{cityValid[1]}</p>}
        </div>
        {regions.length !== 0 && (
          <div className='input-div state-div'>
            <div className='input-inner-div state-inner-div'>
              <label htmlFor='state'>State</label>
              <select
                name='state'
                id='state'
                defaultValue=''
                ref={stateRef}
                required
              >
                <option value='' disabled hidden>
                  --Select--
                </option>
                {regions.map((state, i) => (
                  <option value={state} key={i}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            {!stateValid[0] && <p className='invalid-popup'>{stateValid[1]}</p>}
          </div>
        )}
        <div className='input-div zipcode-div'>
          <div className='input-inner-div zipcode-inner-div'>
            <label htmlFor='zipcode'>Zipcode</label>
            <input
              type='text'
              className='input-field'
              name='zipcode'
              id='zipcode'
              placeholder='Zipcode'
              ref={zipcodeRef}
              required
            />
          </div>
          {!zipcodeValid[0] && (
            <p className='invalid-popup'>{zipcodeValid[1]}</p>
          )}
        </div>
        <div className='input-div country-div'>
          <div className='input-inner-div country-inner-div'>
            <label htmlFor='country'>Country</label>
            <select
              name='country'
              id='country'
              defaultValue=''
              ref={countryRef}
              onChange={countryChangeHandler}
              required
            >
              <option value='' disabled hidden>
                --Select--
              </option>
              {countries.map((country, i) => (
                <option value={country} key={i}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          {!countryValid[0] && (
            <p className='invalid-popup'>{countryValid[1]}</p>
          )}
        </div>
        <div className='input-div requirements-div'>
          <div className='input-inner-div requirements-inner-div'>
            <label htmlFor='requirements'>Requirements</label>
            <textarea
              id='requirements'
              name='requirements'
              placeholder='Requirements'
              ref={requirementsRef}
              required
            />
          </div>
          {!requirementsValid[0] && (
            <p className='invalid-popup'>{requirementsValid[1]}</p>
          )}
        </div>
        <Button type='submit'>Submit</Button>
      </form>
      <section className='answer-div'>{content}</section>
    </Wrapper>
  );
};

export default memo(Main);
