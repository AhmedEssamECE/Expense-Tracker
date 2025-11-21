import React, { useContext } from "react";
import { GlobalContextt } from "../context/GlobalContext";

export default function Balance() {
  const { transactions } = useContext(GlobalContextt);

  const amount = transactions.map((tr) => tr.amount);
  const total = amount.reduce((acc, item) => (acc += item), 0).toFixed(2);
  return (
    <>
      <h4>Your Balance</h4>
      <h1 className="balance">{total}</h1>
    </>
  );
}
