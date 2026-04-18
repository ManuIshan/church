'use client';

import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [bills, setBills] = useState([
    { id: 1, title: "Electricity", amount: 500, status: "pending" },
    { id: 2, title: "Water", amount: 300, status: "paid" }
  ]);

  const [receipts, setReceipts] = useState([
    { id: 1, title: "Donation", amount: 1000, method: "Cash" }
  ]);

  const [families, setFamilies] = useState([
    {
      id: 1,
      name: "Joseph Family",
      head: "Joseph",
      address: "Main Street",
      phone: "9999999999",
      email: "joseph@mail.com",

      members: [
        {
          name: "Joseph",
          relation: "Father",
          dob: "1980-01-01",
          phone: "",
          email: ""
        }
      ],

      payments: []
    }
  ]);

  const totalBills = bills.length;
  const totalAmount = bills.reduce((a,b)=>a+Number(b.amount),0);
  const totalReceipts = receipts.reduce((a,b)=>a+Number(b.amount),0);

  return (
    <AppContext.Provider value={{
      bills, setBills,
      receipts, setReceipts,
      families, setFamilies,
      totalBills,
      totalAmount,
      totalReceipts
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);