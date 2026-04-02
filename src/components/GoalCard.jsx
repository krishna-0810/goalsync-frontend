import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import TaskCard from "./TaskCard";

function GoalCard({ goal, refreshGoals }) {
  const [showTasks, setShowTasks] = useState(false);

  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl p-6 mb-4 shadow-sm hover:shadow-lg hover:shadow-indigo-100/50 hover:border-indigo-100 transition-all duration-300">
      <div 
        className="flex items-start justify-between cursor-pointer group"
        onClick={() => setShowTasks(!showTasks)}
      >
        <div className="flex items-start gap-4">
          <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-md bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
            {showTasks ? <ChevronDown className="w-4 h-4" strokeWidth={2.5}/> : <ChevronRight className="w-4 h-4" strokeWidth={2.5}/>}
          </div>
          <div className="pr-4">
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
              {goal.title}
            </h3>
            {goal.description && <p className="text-sm font-medium text-slate-500 mt-1">{goal.description}</p>}
          </div>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span className="text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-lg">
            {goal.progress || 0}%
          </span>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mt-5 pl-10 pr-2">
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden shadow-inner">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${Math.max(0, Math.min(100, goal.progress || 0))}%` }}
          />
        </div>
      </div>

      {showTasks && goal.tasks && goal.tasks.length > 0 && (
        <div className="mt-6 pl-10 space-y-2.5 pt-5 border-t border-slate-100 slide-up">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Tasks</h4>
          {goal.tasks.map(task => (
            <TaskCard key={task.id} task={task} refreshGoals={refreshGoals}/>
          ))}
        </div>
      )}
    </div>
  );
}

export default GoalCard;