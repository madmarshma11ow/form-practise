import { useState } from 'react';
import { useId } from 'react';

export function ChoosingFavoriteColor() {
  const [color, setColor] = useState('');
  const formId = useId();
  const selectId = useId();

  return (
    <div className='form-wrapper'>
      <form id={formId} className='color-form form'>
        <label htmlFor={selectId}>Choose your favorite color:</label>
        <select
          id={selectId}
          className='color-form__section submit-btn'
          name='colors'
          form={formId}
          onChange={(e) => setColor(e.target.value)}
          value={color}
        >
          <option value='red'>Red</option>
          <option value='blue'>Blue</option>
          <option value='green'>Green</option>
        </select>
        <p className='color-form__message message'>
          {color && 'Your favorite color - ' + color}
        </p>
      </form>
    </div>
  );
}
