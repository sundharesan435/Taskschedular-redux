import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import AddTask from "./components/AddTask";
import TasksList from "./components/TaskList";

function App() {
  return (
    <div className="d-flex flex-column justify-content-center w-90 align-items-center">
      <div className=" m-5 p-5">
        <Navbar />
        <AddTask />
        <TasksList />
      </div>
    </div>
  );
}

export default App;
