import { useState } from "react";
import UserForm from "./UseForm";
import Counter from "./Counter";
import RockBandList from "./RockBandList";
import WhiteChar from "./WhiteChar";
import SetInitialStateWithFunction from "./SetInitialStateWithFunction";

function App() {
  return (
    <>
      <h1>Hello aman</h1>
      <UserForm />
      <Counter />
      <RockBandList />
      <WhiteChar />
      <SetInitialStateWithFunction />
    </>
  );
}

export default App;
