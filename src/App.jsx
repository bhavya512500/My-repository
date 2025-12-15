import React from "react";
import Counter from "./Components/Counter";
import { Outlet } from "react-router-dom";
import NavBar from "./Nav/NavBar";
import ModalForm from "./AdminPanel/ModalForm";

const App = () => {
  return (
    <div className="container-fluid ">
      <ModalForm/>
      <NavBar/>
      <Outlet/>
    </div>
  );
};

export default App;
