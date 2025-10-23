import { User } from '../interfaces/User';

export interface IUserService {
  getUser(id: string): Promise<User>;
}
