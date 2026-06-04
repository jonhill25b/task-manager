import { useState, useEffect, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

export default function Dashboard() {
  const { token, user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://task-manager-xmq4.onrender.com/api',
    headers: { Authorization: `Bearer ${token}` }
  });

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tasks');
        setTasks(response.data);
      } catch (err) {
        console.error('Failed to fetch tasks:', err);
        setError('Failed to retrieve tasks.');
      }
    };

    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await api.post('/tasks', { title, description });
      setTasks([response.data, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error('Failed to create task:', err);
      setError('Failed to create task.');
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    let nextStatus = 'Todo';
    if (currentStatus === 'Todo') nextStatus = 'In Progress';
    else if (currentStatus === 'In Progress') nextStatus = 'Completed';

    try {
      const response = await api.put(`/tasks/${id}`, { status: nextStatus });
      setTasks(tasks.map(t => t._id === id ? response.data : t));
    } catch (err) {
      console.error('Failed to update task:', err);
      setError('Status update failed.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError('Task deletion failed.');
    }
  };

  return (
    <div className="max-w-6xl w-full mx-auto p-6 md:p-8 grow flex flex-col gap-8">
      {/* User Greeting Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 dark:border-zinc-900 pb-6 gap-4 transition-colors duration-300">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors">
            User: <span className="text-amber-500">{user?.username}</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 uppercase tracking-wider transition-colors">Task Manager Dashboard</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-semibold p-4 rounded-md transition-colors">
          {error}
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Create Task Form Panel */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-6 rounded-xl shadow-lg lg:sticky lg:top-24 transition-colors duration-300">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-6 flex items-center gap-2 transition-colors">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Create New Task
          </h3>
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-500 mb-2 transition-colors">Task Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Database architecture design"
                className="w-full bg-gray-100 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-800 rounded-md px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-500 mb-2 transition-colors">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task..."
                rows="3"
                className="w-full bg-gray-100 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-800 rounded-md px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gray-200 dark:bg-zinc-800 hover:bg-gray-300 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-gray-300 dark:border-zinc-700 font-bold py-2.5 rounded-md text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* Task List Panel */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-6 flex items-center gap-2 transition-colors">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> Active Tasks ({tasks.length})
          </h3>

          {tasks.length === 0 ? (
            <div className="border border-dashed border-gray-300 dark:border-zinc-800 rounded-xl p-12 text-center text-sm text-zinc-500 dark:text-zinc-500 transition-colors">
              No tasks yet. Create one to get started.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-5 rounded-xl flex flex-col justify-between shadow-md group hover:border-gray-300 dark:hover:border-zinc-700 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-bold text-zinc-900 dark:text-white tracking-tight wrap-break-word max-w-[80%] transition-colors">{task.title}</h4>
                      <button
                        onClick={() => handleToggleStatus(task._id, task.status)}
                        className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                          task.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60' :
                          task.status === 'In Progress' ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60' :
                          'bg-gray-100 dark:bg-zinc-950 text-zinc-500 dark:text-zinc-400 border-gray-300 dark:border-zinc-800'
                        }`}
                      >
                        {task.status}
                      </button>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3 wrap-break-word mb-6 transition-colors">{task.description || 'No description.'}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 dark:border-zinc-950 pt-3 text-[10px] text-zinc-400 dark:text-zinc-500 transition-colors">
                    <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      className="text-zinc-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400 font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
