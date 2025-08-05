import { create } from "zustand";

export type User = {
  _id: string;
  username: string;
};

export type Messages = {
  _id: string;
  senderId: User;
  receiverId: User;
  text?: string;
  image?: string;
};

export interface MainScreen {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
  isAuthenticated: boolean;
  setAuthenticated: (auth: boolean) => void;
  clearAuthentication: () => void;
  friendMessages: Messages[];
  setFriendMessages: (messages: Messages) => void;
  setWithoutAppendMessages: (messagesArray: Messages[]) => void;
  onlineUsers: string[]; // New state for online user IDs
  clearOnlineUsers: () => void;
  setOnlineUsers: (userIds: string[]) => void;
  toggleOnlineStatus: (userId: string, isOnline: boolean) => void;

}

const getTheinitialState = (): boolean => {
  if (typeof window !== "undefined") {
    try {
      const storedValue = localStorage.getItem("isAuthenticated");
      return storedValue === "true";
    } catch (error) {
      console.error("Failed to read isAuthenticated from localStorage:", error);
      return false;
    }
  }
  return false;
};

export const usemainScreenStore = create<MainScreen>((set) => ({
  currentUser: null,
  setCurrentUser: (user: User) => {
    set({ currentUser: user });
  },
  onlineUsers: [],
  isAuthenticated: getTheinitialState(),
  friendMessages: [],
  setAuthenticated: (auth: boolean) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("isAuthenticated", String(auth));
        set({ isAuthenticated: auth });
        // console.log("Authentication status set to:", auth);
      } catch (error) {
        console.error("Error setting authentication status:", error);
      }
    }
  },

  clearAuthentication: () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("isAuthenticated");
        set({ isAuthenticated: false });
        console.log("Authentication status cleared.");
      } catch (error) {
        console.error("Error clearing authentication status:", error);
      }
    }
  },
  setFriendMessages: (messages: Messages) => {
    set((state) => ({
      friendMessages: [...state.friendMessages, messages],
    }));
  },
  setWithoutAppendMessages: (messagesArray: Messages[]) => {
    set({ friendMessages: messagesArray });
  },
  // New action to add or remove user IDs from the online list
  toggleOnlineStatus: (userId: string, isOnline: boolean) => {
    set((state) => {
      const isCurrentlyOnline = state.onlineUsers.includes(userId);
      if (isOnline && !isCurrentlyOnline) {
        return { onlineUsers: [...state.onlineUsers, userId] };
      }
      if (!isOnline && isCurrentlyOnline) {
        return { onlineUsers: state.onlineUsers.filter((id) => id !== userId) };
      }
      return {}; // No change needed
    });
  },
  clearOnlineUsers: () => {
    set({ onlineUsers: [] });
  },
    setOnlineUsers: (userIds: string[]) => { // <-- New action to set the array
    set({ onlineUsers: userIds });
  },
}));
