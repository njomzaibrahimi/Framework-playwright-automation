import { create } from "zustand";

export namespace UserStore {
  interface IShowProfilePicture {
    show: boolean;
    toggle: () => void;
  }

  export const useShowProfilePicture = create<IShowProfilePicture>((set) => ({
    show: true,
    toggle: () => set((state) => ({ show: !state.show })),
  }));
}
