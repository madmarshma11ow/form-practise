import './app.css';
import { ChoosingFavoriteColor } from './Components/ChoosingFavoriteColor';
import { EnterForm } from './Components/EnterForm';
import { NameForm } from './Components/NameForm';
import { PostCreating } from './Components/PostCreating';
import { RegistrationForm } from './Components/RegistrationForm';
function App() {
  return (
    <>
      <NameForm />
      <hr className='separator' />
      <EnterForm />
      <hr className='separator' />
      <ChoosingFavoriteColor />
      <hr className='separator' />
      <RegistrationForm />
      <hr className='separator' />
      <PostCreating />
    </>
  );
}

export default App;
