import React, { useContext } from "react";

import { GlobalContextt } from "../context/GlobalContext";

export default function TransactionList() {
  const { transactions, handleDeletion } = useContext(GlobalContextt);
  return (
    <div>
      <h3>History</h3>
      <ul id="list" className="list">
        {transactions.map((transaction) => {
          return (
            <li
              className={transaction.amount < 0 ? "minus" : "plus"}
              key={transaction.id}
            >
              {transaction.text} <span>${Math.abs(transaction.amount)}</span>{" "}
              <button
                className="delete-btn"
                onClick={() => handleDeletion(transaction.id)}
              >
                x
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
