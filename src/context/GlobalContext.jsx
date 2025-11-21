import React, { createContext, useReducer } from "react";
const initialState = {
  transactions: [
    { id: 2, text: "Salary", amount: 300 },
    { id: 3, text: "Book", amount: -10 },
    { id: 4, text: "Camera", amount: 150 },
  ],
};
function reducer(state, action) {
  switch (action.type) {
    case "/delete": {
      return {
        ...state,
        transactions: state.transactions.filter(
          (transaction) => transaction.id !== action.payload
        ),
      };
    }
    case "/add": {
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };
    }
    default:
      return state;
  }
}
export const GlobalContextt = createContext();

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  function handleDeletion(id) {
    dispatch({ type: "/delete", payload: id });
  }
  function handleAddition({ newTransaction }) {
    dispatch({ type: "/add", payload: newTransaction });
  }
  return (
    <GlobalContextt.Provider
      value={{
        transactions: state.transactions,
        handleDeletion,
        handleAddition,
      }}
    >
      {children}
    </GlobalContextt.Provider>
  );
};
