import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getGoals } from "../services/api";
import Layout from "../components/Layout";
import { Target, Zap, Clock, TrendingUp } from "lucide-react";
import { Button, Card } from "../components/uiElements";
import GoalCard from "../components/GoalCard";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [goals, setGoals] = useState([]);
  
  const dummyGoals = [
    { id: 1, title: "Learn React Native", description: "Build 3 apps in 30 days", progress: 65, duration: 30, daysLeft: 12 },
    { id: 2, title: "Gym Routine", description: "Workout 4 days a week", progress: 40, duration: 7, daysLeft: 4 },
    { id: 3, title: "Read 10 Books", description: "Read self-improvement books", progress: 10, duration: 365, daysLeft: 300 }
  ];

  const loadGoals = useCallback(async (userId) => {
    try {
      const res = await getGoals(userId);
      if(res.data && res.data.length > 0) {
        setGoals(res.data);
      } else {
         setGoals(dummyGoals);
      }
    } catch (error) {
      console.log(error);
      setGoals(dummyGoals);
    }
  }, []);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    let currUser = loggedUser;
    if (!currUser) {
      currUser = { name: "Krishna", points: 250, email: "krishna@example.com" };
    }
    setUser(currUser);
    loadGoals(currUser.id);
  }, [loadGoals]);

  const calculateOverallProgress = () => {
    if (goals.length === 0) return 0;
    const total = goals.reduce((acc, goal) => acc + goal.progress, 0);
    return Math.round(total / goals.length);
  };

  return (
    <Layout>
      {/* Welcome Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Dashboard
        </h1>
        <p className="text-sm font-medium text-slate-500">Here's what's happening with your goals today.</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card hoverEffect className="flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-indigo-100 transition-all duration-300">
            <Target className="w-6 h-6 text-indigo-600" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Active Goals</p>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{goals.length}</h3>
          </div>
        </Card>

        <Card hoverEffect className="flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-amber-100 transition-all duration-300">
            <Zap className="w-6 h-6 text-amber-500" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Total Points</p>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{user?.points || 0}</h3>
          </div>
        </Card>

        <Card hoverEffect className="flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-emerald-100 transition-all duration-300">
            <TrendingUp className="w-6 h-6 text-emerald-600" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Progress</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{calculateOverallProgress()}%</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left Column: Goals List (Takes up 3 columns) */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Active Goals</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/edit-goals')}>
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {goals.length === 0 ? (
              <Card className="text-center py-16 border-dashed border-slate-300 bg-slate-50/50 shadow-none flex flex-col items-center">
                <Target className="w-10 h-10 text-slate-400 mb-4" strokeWidth={1.5} />
                <p className="text-sm text-slate-500 font-medium mb-6">No goals configured yet.</p>
                <Button variant="secondary" onClick={() => navigate("/create-goal")}>Create First Goal</Button>
              </Card>
            ) : (
              goals.slice(0, 3).map(goal => (
                <GoalCard key={goal.id} goal={goal} refreshGoals={() => loadGoals(user.id)} />
              ))
            )}
          </div>
        </div>

        {/* Right Column: Quick Action (Takes up 2 columns) */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-6">Today's Focus</h2>
          <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden group border-0 p-8 shadow-xl shadow-indigo-200">
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl"></div>
            
            <div className="text-center relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-inner">
                <Zap className="w-8 h-8 text-white" strokeWidth={2}/>
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">Ready to crush it?</h3>
              <p className="text-white/80 text-sm mb-8 leading-relaxed max-w-[240px] font-medium">
                You have pending tasks for today. Stay focused and keep moving forward.
              </p>
              <Button 
                onClick={() => navigate("/today-tasks")} 
                className="w-full bg-white text-indigo-600 hover:bg-slate-50 shadow-lg hover:shadow-xl font-bold py-3 transition-all duration-300"
              >
                View Today's Tasks
              </Button>
            </div>
          </Card>
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;