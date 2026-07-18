import React from "react";
import { useSelector } from "react-redux";
function Navbar() { 
    const {tasksList} = useSelector((state) =>  state.tasks) 

  return (
    <>
      <h1 className="text-center my-4 text-primary">Marketing AI Agent </h1>
      <p className="text-center lead">{`Currently ${tasksList.length} task(s) pending`}</p>
    </>
  );
}

export default Navbar;
