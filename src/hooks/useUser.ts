import { useEffect, useState } from 'react';
import { IUserService } from '../services/IUserService';
import { User } from '../interfaces/User';

export const useUser = (userId: string, service: IUserService) => { 
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    service.getUser(userId).then(setUser);
  }, [userId, service]);

  return user;
};
