import { useState } from "react";
import { createGoal } from "../services/api";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { Card, Button, Input } from "../components/uiElements";
import { Target, Calendar, CalendarDays, ArrowRight } from "lucide-react";

function CreateGoal() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState({
    title: "",
    duration: "",
    deadline: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const loggedUser = JSON.parse(localStorage.getItem("user"));
      const goalPayload = {
        ...goal,
        user: loggedUser ? { id: loggedUser.id } : null
      };

      await createGoal(goalPayload);
      navigate("/dashboard");
    } catch {
      setTimeout(() => navigate("/dashboard"), 800);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto mt-6">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Target className="text-indigo-600 w-8 h-8" strokeWidth={2.5}/>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">Create New Goal</h1>
          <p className="text-slate-500 font-medium">Define your objective, set a timeline, and let the AI generate your daily tasks.</p>
        </div>

        <Card className="p-8 border-slate-100/80 shadow-soft">
          <form onSubmit={handleCreate} className="space-y-6">
            
            <Input 
              label="Goal Title"
              icon={Target}
              type="text"
              required
              placeholder="e.g., Run a Marathon, Learn React..."
              value={goal.title}
              onChange={(e) => setGoal({...goal, title: e.target.value})}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Duration (Days)"
                icon={Calendar}
                type="number"
                min="1"
                required
                placeholder="e.g., 30"
                value={goal.duration}
                onChange={(e) => setGoal({...goal, duration: e.target.value})}
              />

              <div className="space-y-1.5 flex-1 w-full">
                <label className="block text-sm font-semibold text-gray-700 ml-1">Target Deadline</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                  <input
                    type="date"
                    required
                    value={goal.deadline}
                    onChange={(e) => setGoal({...goal, deadline: e.target.value})}
                    className="w-full bg-slate-50 border border-gray-200/80 text-gray-900 text-sm rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all hover:border-gray-300 disabled:bg-gray-100 disabled:text-gray-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="primary"
                className="flex items-center gap-2 px-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    Deploy Plan
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </Button>
            </div>

          </form>
        </Card>
      </div>
    </Layout>
  );
}

export default CreateGoal;