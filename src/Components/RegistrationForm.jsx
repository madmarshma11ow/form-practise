import { useState } from 'react';
import { useId } from 'react';
import { InputField } from './InputField';

export function RegistrationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const formId = useId();
  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const ageId = useId();
  const cityId = useId();

  return (
    <div className='form-wrapper'>
      <form id={formId} className='registration-form form'>
        <InputField
          id={nameId}
          label='Name'
          type='text'
          placeholder='name'
          name=''
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <InputField
          id={emailId}
          label='Email'
          type='email'
          placeholder='email'
          name='email'
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <InputField
          id={passwordId}
          label='Password'
          type='password'
          placeholder='******'
          name='password'
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <InputField
          id={ageId}
          label='Age'
          type='number'
          placeholder='18'
          name='age'
          onChange={(e) => setAge(e.target.value)}
          value={age}
        />
        <InputField
          id={cityId}
          label='City'
          type='text'
          placeholder='Moscow'
          name='city'
          onChange={(e) => setCity(e.target.value)}
          value={city}
        />
        <button
          className='registration-form__submit-btn submit-btn'
          type='submit'
          form={formId}
          onClick={(e) => {
            e.preventDefault();
            console.log({
              name: name,
              email: email,
              password: password,
              age: age,
              city: city,
            });
          }}
        >
          Enter
        </button>
      </form>
    </div>
  );
}
