import { useState } from 'react';
import { useId } from 'react';
import { InputField } from './InputField';
export function NameForm() {
  const [name, setName] = useState('');
  const formId = useId();
  const inputId = useId();

  return (
    <div className='form-wrapper'>
      <form id={formId} className='name-form form'>
        <InputField
          id={inputId}
          label='Enter your name'
          type='text'
          placeholder='Alex'
          name='name'
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <button
          className='name-form__submit-btn submit-btn'
          type='submit'
          form={formId}
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          Submit
        </button>
        <p className='name-form__message message'>Hello, {name}!</p>
      </form>
    </div>
  );
}
