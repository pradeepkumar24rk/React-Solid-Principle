import { User } from '../interfaces/User';

type Props = { user: User };

export const UserCard: React.FC<Props> = ({ user }) => (  //SRP
  <div>
    <h2>{user.name}</h2>
    <p>{user.email}</p>
  </div>
)