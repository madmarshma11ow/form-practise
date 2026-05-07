import { useState } from 'react';
import { useId } from 'react';
import { InputField } from './InputField';
export function EnterForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const formId = useId();
  const loginId = useId();
  const passwordId = useId();

  return (
    <div className='form-wrapper'>
      <form id={formId} className='enter-form form'>
        <InputField
          id={loginId}
          label='Login'
          type='text'
          placeholder='login'
          name='login'
          onChange={(e) => setLogin(e.target.value)}
          value={login}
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
        <button
          className='enter-form__submit-btn submit-btn'
          type='submit'
          form={formId}
          onClick={(e) => {
            e.preventDefault();
            login && password
              ? setMessage('Добро пожаловать, ' + password + '!')
              : setMessage(`Пожалуйста, заполните все поля.`);
          }}
        >
          Enter
        </button>
      </form>
      <p className='enter-form__message message'>{message}</p>
    </div>
  );
}
