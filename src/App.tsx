import EmailInput from './components/EmailInput';
import TextInput from './components/TextInput';
import { UserCard } from './components/UserCard';
import { useUser } from './hooks/useUser';
import { MockUserService } from './services/UserService';

const service = new MockUserService(); // DIP

const App = () => {
  const user = useUser('123', service); // DIP

  if (!user) return <p>Loading...</p>;

  return <>
  <UserCard user={user} /> {/* LSP */}
    <form>
      <TextInput
        label="Name"
        value={user.name}
        onChange={(value) => (user.name = value)}
      />
      <EmailInput
        label="Email"
        value={user.email}
        onChange={(value) => (user.email = value)}
      />
    </form>
    </>
};

export default App;