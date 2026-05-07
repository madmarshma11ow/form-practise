import { useState } from 'react';
import { useId } from 'react';
const statuses = {
  initial: 'Waiting an action',
  draft: 'Saved how draft',
  emptyTextarea: 'Enter some text',
  publishing: 'Publishing...',
  error: 'Publishing error',
  success: 'Post published',
};
const percentage = Math.random() * 101;
export function PostCreating() {
  const [text, setText] = useState('');
  const [status, setStatus] = useState(statuses.initial);
  const [isPublished, setIsPublished] = useState(false);
  const [errorProbability, setErrorProbability] = useState(Math.floor(percentage));
  const formId = useId();
  const textId = useId();
  const buttons = [
    {
      title: 'Save how draft',
      func: (e) => {
        e.preventDefault();
        text ? setStatus(statuses.draft) : setStatus(statuses.emptyTextarea);
      },
    },
    {
      title: 'Publish',
      func: (e) => {
        e.preventDefault();
        if (!text) {
          setStatus(statuses.emptyTextarea);
          return;
        }
        setIsPublished(false);
        setStatus(statuses.publishing);
        setTimeout(() => {
          if (errorProbability <= 30) {
            setStatus(statuses.error);
            setIsPublished(false);
          } else {
            setStatus(statuses.success);
            setIsPublished(true);
          }
        }, 1500);
        setErrorProbability(Math.floor(Math.random() * 101));
      },
    },
    {
      title: 'Reset',
      func: (e) => {
        e.preventDefault();
        setIsPublished(false);
        setText('');
        setStatus(statuses.initial);
      },
    },
  ];
  return (
    <div className='form-wrapper'>
      <form id={formId} className='post-creating-form form'>
        <label htmlFor={textId}>Create your post: </label>
        <textarea
          id={textId}
          className='post-creating-form__textarea textarea'
          placeholder='post text...'
          name='post text'
          onChange={(e) => setText(e.target.value)}
          value={text}
          disabled={isPublished}
        />
        <div className='post-creating-form-submit-btn-wrapper'>
          {buttons.map((b, i) => {
            return (
              <button
                key={i}
                className='post-creating-form__submit-btn submit-btn'
                type='submit'
                form={formId}
                onClick={b.func}
                disabled={isPublished && b.title !== 'Reset'}
              >
                {b.title}
              </button>
            );
          })}
        </div>
        <p
          className={
            status === statuses.error
              ? 'post-creating-form__message message error'
              : 'post-creating-form__message message'
          }
        >
          {isPublished ? status + ' 🎉' : status}
        </p>
      </form>
    </div>
  );
}