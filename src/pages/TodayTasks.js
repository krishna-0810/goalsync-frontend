import { useEffect, useState, useCallback } from "react";
import { getGoals } from "../services/api";
import Layout from "../components/Layout";
import { Card, Button } from "../components/uiElements";
import { CheckSquare, Circle, CheckCircle2, XCircle, Clock, Save, X } from "lucide-react";

function TodayTasks() {
  const [goals, setGoals] = useState([]);
  const [tasks, setTasks] = useState([]);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [missedReason, setMissedReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dummy tasks
  const defaultTasks = [
    { id: 101, goalTitle: "Gym Routine", title: "Day 3 - Cardio", status: "pending" },
    { id: 102, goalTitle: "Learn React Native", title: "Module 4 - Navigation", status: "completed" },
    { id: 103, goalTitle: "Read 10 Books", title: "Read 30 pages of 'Atomic Habits'", status: "pending" }
  ];

  const loadGoals = useCallback(async (userId) => {
    try {
      const res = await getGoals(userId);
      if(res.data && res.data.length > 0) {
        setGoals(res.data);
        setTasks(defaultTasks); 
      } else {
        setGoals([]);
        setTasks(defaultTasks);
      }
    } catch {
      setTasks(defaultTasks);
    }
  }, []); // defaultTasks logic can stay outside for now to avoid ref warnings

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) {
      loadGoals(loggedUser.id);
    } else {
      loadGoals(null);
    }
  }, [loadGoals]);

  const handleMarkComplete = (taskId) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));
  };

  const handleOpenMissedModal = (task) => {
    setSelectedTask(task);
    setMissedReason("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setTasks(tasks.map(t => t.id === selectedTask.id ? { ...t, status: 'missed', reason: missedReason } : t));
      setIsSubmitting(false);
      handleCloseModal();
    }, 1000);
  };

  return (
    <Layout>
      <div className="mb-8 pl-1">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
          <div className="p-2 bg-indigo-50 rounded-xl border border-indigo-100/50">
            <CheckSquare className="w-7 h-7 text-indigo-600" strokeWidth={2.5}/>
          </div>
          Today's Focus
        </h1>
        <p className="text-slate-500 mt-2 font-medium">Crush your daily goals, or let AI re-balance your workload.</p>
      </div>

      <div className="space-y-4 max-w-4xl">
        {tasks.map((task, idx) => (
          <Card 
            key={task.id} 
            hoverEffect={task.status === 'pending'}
            className={`p-0 overflow-hidden transition-all duration-300 border ${
              task.status === 'completed' 
                ? 'opacity-80 bg-emerald-50/40 border-emerald-100 shadow-none' 
                : 'border-slate-200/80 bg-white hover:border-indigo-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between p-5 gap-4">
              
              {/* Task Info */}
              <div className="flex items-center gap-5 flex-1 w-full relative group">
                <button 
                  onClick={() => task.status !== 'completed' ? handleMarkComplete(task.id) : null}
                  className={`flex-shrink-0 transition-all duration-200 ${
                    task.status === 'completed' 
                      ? 'text-emerald-500 cursor-default scale-105' 
                      : 'text-slate-300 hover:text-emerald-500 hover:scale-105 group-hover:text-indigo-200'
                  }`}
                >
                  {task.status === 'completed' ? <CheckCircle2 className="w-8 h-8" strokeWidth={2.5} /> : <Circle className="w-8 h-8" strokeWidth={2} />}
                </button>
                <div>
                  <div className="text-xs font-bold text-indigo-500 mb-1 uppercase tracking-widest">{task.goalTitle}</div>
                  <h3 className={`text-lg transition-colors font-semibold ${
                    task.status === 'completed' 
                      ? 'text-slate-400 line-through decoration-slate-300' 
                      : 'text-slate-800 group-hover:text-indigo-900'
                  }`}>
                    {task.title}
                  </h3>
                  {task.status === 'missed' && (
                    <p className="text-xs text-rose-600 mt-1 flex items-center gap-1.5 font-bold bg-rose-50 py-1.5 px-2.5 rounded-lg border border-rose-100/50 w-fit">
                      <Clock className="w-3.5 h-3.5" /> AI Rescheduled: {task.reason}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {task.status === 'pending' && (
                <div className="flex gap-2 w-full sm:w-auto opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Button 
                    variant="ghost" 
                    className="flex-1 sm:flex-none text-rose-500 hover:text-rose-700 hover:bg-rose-50 font-bold"
                    onClick={() => handleOpenMissedModal(task)}
                  >
                    <XCircle className="w-4 h-4 mr-1.5 inline" strokeWidth={2.5} />
                    Missed
                  </Button>
                  <Button 
                    variant="secondary"
                    className="flex-1 sm:flex-none border-emerald-200 text-emerald-700 hover:bg-emerald-50 focus:ring-emerald-500 font-bold bg-emerald-50/50"
                    onClick={() => handleMarkComplete(task.id)}
                  >
                    Done
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-16 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
            <h3 className="text-xl text-slate-400 font-bold tracking-tight">All caught up for today! 🎉</h3>
          </div>
        )}
      </div>

      {/* Intelligent Rescheduling Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            <button 
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="mb-6">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4 border border-red-100">
                <Clock className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">Task Missed</h2>
              <p className="text-gray-500 mt-2 text-sm">
                Don't worry, our AI will intelligently reschedule <span className="text-gray-900 font-semibold">"{selectedTask?.title}"</span> for you.
              </p>
            </div>

            <form onSubmit={handleRescheduleSubmit}>
              <div className="space-y-2 mb-6">
                <label className="text-sm font-medium text-gray-700">Why was this missed?</label>
                <textarea
                  required
                  rows="3"
                  className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-lg py-2.5 px-3 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-gray-400 resize-none shadow-sm"
                  placeholder="e.g., Busy with exam, felt sick..."
                  value={missedReason}
                  onChange={(e) => setMissedReason(e.target.value)}
                ></textarea>
                <p className="text-xs text-indigo-600/80">Providing a reason helps the AI optimize your future schedule.</p>
              </div>

              <Button 
                type="submit" 
                variant="primary"
                className="w-full flex items-center justify-center gap-2"
                disabled={isSubmitting || !missedReason.trim()}
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Auto-Reschedule Task
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      )}

    </Layout>
  );
}

export default TodayTasks;