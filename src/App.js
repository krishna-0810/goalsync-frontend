import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateGoal from "./pages/CreateGoal";
import TodayTasks from "./pages/TodayTasks.js";
import EditGoals from "./pages/EditGoals";
import "./styles/style.css";
function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login/>} />

        <Route path="/register" element={<Register/>} />

        <Route path="/dashboard" element={<Dashboard/>} />

        <Route path="/create-goal" element={<CreateGoal/>} />

        <Route path="/today-tasks" element={<TodayTasks/>} />

        <Route path="/edit-goals" element={<EditGoals/>} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;