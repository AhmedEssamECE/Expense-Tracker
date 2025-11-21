import React, { useContext } from "react";
import { GlobalContextt } from "../context/GlobalContext";

export default function IncomeExpenses() {
  const { transactions } = useContext(GlobalContextt);

  const amount = transactions.map((tr) => tr.amount);
  const Income = amount
    .filter((item) => item > 0)
    .reduce((acc, it) => (acc += it), 0);
  const Outcome = amount
    .filter((item) => item < 0)
    .reduce((acc, it) => (acc += it), 0);

  return (
    <div className="inc-exp-container">
      <div className="">
        <h4>Income</h4>
        <p className="income">{Income}</p>
      </div>
      <div className="">
        <h4>Outcome</h4>
        <p className="outcome">{Outcome}</p>
      </div>
    </div>
  );
}
