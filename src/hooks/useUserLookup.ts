import { useState, useCallback } from 'react';
import { findUserByPhone } from '@/data/users';
import type { User } from '@/types/booking';

interface UseUserLookupResult {
  user: User | null;
  isLoading: boolean;
  lookupUser: (phone: string) => Promise<User | null>;
}

export function useUserLookup(): UseUserLookupResult {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const lookupUser = useCallback(async (phone: string): Promise<User | null> => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const foundUser = findUserByPhone(phone);
    setUser(foundUser);
    setIsLoading(false);

    return foundUser;
  }, []);

  return {
    user,
    isLoading,
    lookupUser,
  };
}
