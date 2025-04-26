import { User } from 'firebase/auth';
import { create } from 'zustand';

type Usertype = User | null;

interface IUserStateStore {
    user: Usertype
    setUser: (user: Usertype) => void
}

export const useUserState = create<IUserStateStore>(set => ({
   isLoading: true,
   user:null,
    setUser: user => set({user}),
}))