import React, { useState } from "react";
import { Check, X, Circle, Clock } from "lucide-react";
import { updateTask } from "../services/api";

function TaskCard({ task, refreshGoals }) {
  const [isLoading, setIsLoading] = useState(false);

  const completeTask = async () => {
    setIsLoading(true);
    try {
      await updateTask({
        id: task.id,
        title: task.title,
        status: "COMPLETED"
      });
      if (refreshGoals) refreshGoals();
    } catch (e) {
      console.error(e);
      setIsLoading(false);
    }
  };

  const missTask = async () => {
    const reason = prompt("Why did you miss the task?");
    if (reason === null) return; 
    
    setIsLoading(true);
    try {
      await updateTask({
        id: task.id,
        title: task.title,
        status: "MISSED",
        reason: reason
      });
      if (refreshGoals) refreshGoals();
    } catch (e) {
      console.error(e);
      setIsLoading(false);
    }
  };

  const isCompleted = task.status === "COMPLETED";
  const isMissed = task.status === "MISSED";
  const isPending = !isCompleted && !isMissed;

  return (
    <div className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
      isCompleted 
        ? "bg-slate-50 border-slate-200" 
        : isMissed 
        ? "bg-red-50 border-red-200" 
        : "bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm"
    }`}>
      
      <div className="flex items-center gap-3.5">
        <div className="flex-shrink-0">
          {isCompleted && <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center"><Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5}/></div>}
          {isMissed && <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center"><X className="w-3.5 h-3.5 text-red-600" strokeWidth={2.5}/></div>}
          {isPending && <Circle className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300" strokeWidth={2}/>}
        </div>
        <div>
          <p className={`text-sm font-semibold transition-colors duration-300 ${
            isCompleted ? "text-slate-400 line-through" :
            isMissed ? "text-red-700" :
            "text-slate-800 group-hover:text-indigo-900"
          }`}>
            {task.title}
          </p>
          {task.taskDate && (
            <div className={`flex items-center gap-1.5 text-xs font-medium mt-0.5 ${
              isCompleted ? "text-slate-400" :
              isMissed ? "text-red-500" :
              "text-slate-500"
            }`}>
              <Clock className="w-3 h-3" strokeWidth={2} />
              Day {task.taskDate}
            </div>
          )}
        </div>
      </div>

      {isPending && (
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={completeTask}
            disabled={isLoading}
            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors disabled:opacity-50"
            title="Complete task"
          >
            <Check className="w-4 h-4" strokeWidth={2.5} />
          </button>
          <button 
            onClick={missTask}
            disabled={isLoading}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            title="Miss task"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}

      {isMissed && task.reason && (
        <div className="text-xs font-medium text-red-700 bg-red-100/50 border border-red-200 px-2.5 py-1 rounded-md max-w-[150px] truncate" title={task.reason}>
          {task.reason}
        </div>
      )}
    </div>
  );
}

export default TaskCard;