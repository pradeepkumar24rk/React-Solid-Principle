import { IUserService } from './IUserService';
import { User } from '../interfaces/User';

export class UserService implements IUserService {
  async getUser(id: string): Promise<User> {
    const res = await fetch(`/api/users/${id}`);
    return res.json();
  }
}

export class MockUserService implements IUserService {
  async getUser(id: string) {
    return { id, name: 'Test User', email: 'test@example.com' };
  }
}

