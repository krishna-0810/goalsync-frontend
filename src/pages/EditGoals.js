import { useEffect, useState, useCallback } from "react";
import { getGoals, deleteGoal } from "../services/api";
import Layout from "../components/Layout";
import { Card, Button } from "../components/uiElements";
import { Trash2, Target, Calendar, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

function EditGoals() {
  const [goals, setGoals] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const dummyGoals = [
    { id: 1, title: "Learn React Native", progress: 65, duration: 30, daysLeft: 12 },
    { id: 2, title: "Gym Routine", progress: 40, duration: 7, daysLeft: 4 },
    { id: 3, title: "Read 10 Books", progress: 10, duration: 365, daysLeft: 300 }
  ];

  const loadGoals = useCallback(async (userId) => {
    try {
      const res = await getGoals(userId);
      if(res.data && res.data.length > 0) {
        setGoals(res.data);
      } else {
        setGoals(dummyGoals);
      }
    } catch {
      setGoals(dummyGoals);
    }
  }, []);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedUser);
    if(loggedUser) {
      loadGoals(loggedUser.id);
    } else {
      loadGoals(null);
    }
  }, [loadGoals]);

  const handleDelete = async (id) => {
    try {
      if (goals === dummyGoals) {
        setGoals(goals.filter(g => g.id !== id));
      } else {
        await deleteGoal(id);
        if(user) loadGoals(user.id);
      }
    } catch(err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            My Goals
          </h1>
          <p className="text-sm font-medium text-slate-500">Manage and track your long-term objectives.</p>
        </div>
        <Button onClick={() => navigate('/create-goal')} variant="primary" size="md">
          Create New Goal
        </Button>
      </div>

      {goals.length === 0 ? (
        <Card className="text-center py-16 border-dashed border-slate-300 bg-slate-50/50 flex flex-col items-center justify-center shadow-none">
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-6 shadow-sm">
            <Target className="w-6 h-6 text-slate-400" strokeWidth={2} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Goals Found</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-sm font-medium">
            It looks like you don't have any active goals right now. Let's start building your future!
          </p>
          <Button variant="secondary" onClick={() => navigate("/create-goal")}>Create First Goal</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {goals.map(goal => (
            <Card key={goal.id} className="group relative overflow-hidden flex flex-col justify-between hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1">
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-bold text-slate-900 pr-8 truncate group-hover:text-indigo-700 transition-colors">{goal.title}</h3>
                  <button 
                    onClick={() => handleDelete(goal.id)}
                    className="absolute right-4 top-4 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete Goal"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={2}/>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
                    <Calendar className="w-4 h-4 text-slate-400" strokeWidth={2} />
                    <span>{goal.duration || 30} Days</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
                    <Clock className="w-4 h-4 text-slate-400" strokeWidth={2} />
                    <span>{goal.daysLeft || 12} Left</span>
                  </div>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="pt-5 border-t border-slate-100 mt-auto">
                <div className="flex justify-between items-center text-xs font-bold mb-3">
                  <div className="flex items-center gap-2 text-slate-500 uppercase tracking-wider">
                    <span>Completion</span>
                  </div>
                  <span className="text-indigo-700">{goal.progress}%</span>
                </div>
                
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden shadow-inner">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 ease-out" 
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Layout>
  );
}

export default EditGoals;