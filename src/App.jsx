import React from "react";
import Balance from "./components/Balance";
import Header from "./components/Header";
import IncomeExpenses from "./components/IncomeExpenses";
import TransactionList from "./components/TransactionList";
import AddTranscation from "./components/AddTranscation";
import { GlobalProvider } from "./context/GlobalContext";
export default function App() {
  return (
    <GlobalProvider>
      <div className="">
        <Header />
        <div className="container">
          <Balance />
          <IncomeExpenses />
          <TransactionList />
          <AddTranscation />
        </div>
      </div>
    </GlobalProvider>
  );
}
