import React, { useEffect, useState } from "react";
import { getGoals, getTasks } from "../services/api";
import GoalCard from "../components/GoalCard";

function Dashboard(){

  const [goals,setGoals] = useState([]);
  const [tasks,setTasks] = useState([]);

  useEffect(()=>{

    getGoals().then(res => setGoals(res.data));
    getTasks().then(res => setTasks(res.data));

  },[]);

  return(

    <div>

      <h1>GoalSync Dashboard</h1>

      {goals.map(goal => (
        <GoalCard
          key={goal.id}
          goal={goal}
          tasks={tasks.filter(t => t.goal.id === goal.id)}
        />
      ))}

    </div>

  )

}

export default Dashboard;