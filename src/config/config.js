import { create } from "zustand";

export const useStore = create((set) => ({
    data:[
    {
      "id": 1,
      "name": "Figma",
      "url": "Figma@gmail.com",
      "card_type": "Visa",
      "card_number": "***** 2468",
      "assigned_to": {
        "name": "Itai Bracha",
      },
      "last_transaction": {
        "date": "Jan 2, 2022",
        "amount": 783.22
      },
      "status": "Done",
      "end_date": "Jan 12, 2022",
      "total_used": 783.22
    },
    {
      "id": 2,
      "name": "Adobe XD",
      "url": "Adobe@gmail.com",
      "card_type": "Visa",
      "card_number": "***** 2468",
      "assigned_to": {
        "name": "Itai Bracha",
      },
      "last_transaction": {
        "date": "Jan 2, 2022",
        "amount": 783.22
      },
      "status": "Done",
      "end_date": "Jan 12, 2022",
      "total_used": 783.22
    },
    {
      "id": 3,
      "name": "Mailchimp",
      "url": "Mailchimp@gmail.com",
      "card_type": "Visa",
      "card_number": "***** 2468",
      "assigned_to": {
        "name": "Itai Bracha",
      },
      "last_transaction": {
        "date": "Jan 2, 2022",
        "amount": 783.22
      },
      "status": "Done",
      "end_date": "Jan 12, 2022",
      "total_used": 783.22
    },
    {
      "id": 4,
      "name": "WIX",
      "url": "WIX@gmail.com",
      "card_type": "Visa",
      "card_number": "***** 2468",
      "assigned_to": {
        "name": "Itai Bracha",
      },
      "last_transaction": {
        "date": "Jan 2, 2022",
        "amount": 783.22
      },
      "status": "Pending",
      "end_date": "Jan 12, 2022",
      "total_used": 783.22
    },
    {
      "id": 5,
      "name": "Youtube",
      "url": "Youtube@gmail.com",
      "card_type": "Visa",
      "card_number": "***** 2468",
      "assigned_to": {
        "name": "Itai Bracha",
      },
      "last_transaction": {
        "date": "Jan 2, 2022",
        "amount": 783.22
      },
      "status": "Pending",
      "end_date": "Jan 12, 2022",
      "total_used": 783.22
    }
  ],
  addUser: (user) => set((state) => ({ 
    data: [...state.data, { 
      ...user, 
      id: Math.max(...state.data.map(u => u.id), 0) + 1
    }] 
  })),
  updateUser: (id, updatedUser) => set((state) => ({
    data: state.data.map((user) => (user.id === id ? { ...user, ...updatedUser } : user))
  })),
  deleteUser: (id) => set((state) => ({
    data: state.data.filter((user) => user.id !== id)
  })),
}))