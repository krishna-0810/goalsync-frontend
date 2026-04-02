import React, { useState } from "react";
import { createGoal } from "../services/api";

function CreateGoal({ refreshGoals }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [days, setDays] = useState("");

  const handleCreateGoal = async () => {

    await createGoal({
      title,
      description,
      days
    });

    setTitle("");
    setDescription("");
    setDays("");

    refreshGoals();
  };

  return (
    <div>

      <h2>Create Goal</h2>

      <input
        placeholder="Goal Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Days"
        value={days}
        onChange={(e) => setDays(e.target.value)}
      />

      <button onClick={handleCreateGoal}>
        Create Goal
      </button>

    </div>
  );
}

export default CreateGoal;