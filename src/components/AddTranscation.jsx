import React, { useContext, useState } from "react";
import { GlobalContextt } from "../context/GlobalContext";

export default function AddTranscation() {
  const [transaction, setTransaction] = useState("");
  const [amount, setAmount] = useState(0);
  const { handleAddition } = useContext(GlobalContextt);
  function handleSubmit(e) {
    e.preventDefault();
    let newTransaction = {
      id: Math.floor(Math.random() * 1000000),
      text: transaction,
      amount: +amount,
    };
    handleAddition({ newTransaction });
  }
  return (
    <div>
      <h3>Add new transaction</h3>
      <form id="form" onSubmit={handleSubmit}>
        <div className="form-control">
          <label for="text">Text</label>
          <input
            type="text"
            value={transaction}
            onChange={(e) => setTransaction(e.target.value)}
            id="text"
            placeholder="Enter text..."
          />
        </div>
        <div className="form-control">
          <label for="amount">
            Amount <br />
            (negative - expense, positive - income)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            id="amount"
            placeholder="Enter amount..."
          />
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </div>
  );
}
