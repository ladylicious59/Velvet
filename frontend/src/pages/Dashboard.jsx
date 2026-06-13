import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import { 
  Play, Plus, Layers, Zap, ToggleLeft, ToggleRight, Check, Trash2, 
  Settings, LogOut, LayoutDashboard, Database, Mail, 
  CloudLightning, RefreshCw, Eye, Sparkles, X, ChevronRight, CheckCircle2
} from 'lucide-react';

const SlackIcon = (props) => (
  <svg className={props.className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.824a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.824 5.043a2.528 2.528 0 0 1-2.52-2.522A2.528 2.528 0 0 1 8.824 0a2.528 2.528 0 0 1 2.52 2.521v2.522h-2.52zm0 1.261a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.782a2.528 2.528 0 0 1-2.522-2.522V8.824a2.528 2.528 0 0 1 2.522-2.52h5.042zm10.134 3.778a2.528 2.528 0 0 1 2.52-2.521 2.528 2.528 0 0 1 2.522 2.521 2.528 2.528 0 0 1-2.522 2.52h-2.52v-2.52zm-1.262 0a2.528 2.528 0 0 1-2.52 2.52h-5.043a2.528 2.528 0 0 1-2.521-2.52V3.781a2.528 2.528 0 0 1 2.521-2.522h5.043a2.528 2.528 0 0 1 2.52 2.522v5.042zm-3.778 10.134a2.528 2.528 0 0 1 2.52 2.522 2.528 2.528 0 0 1-2.52-2.522 2.528 2.528 0 0 1-2.522-2.522v-2.522h2.522zm0-1.262a2.528 2.528 0 0 1-2.522-2.52v-5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z" />
  </svg>
);

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('workflows');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const navigate = useNavigate();

  // Mock Workflows State
  const [workflows, setWorkflows] = useState([
    {
      id: 'wf_1',
      name: 'Sync New Leads to Slack',
      trigger: 'Gmail: New email matching "Inquiry"',
      action: 'Slack: Post message to #sales-leads',
      active: true,
      runs: 142,
      lastRun: '10 minutes ago'
    },
    {
      id: 'wf_2',
      name: 'Backup CRM Leads to Sheets',
      trigger: 'Salesforce: New Lead Created',
      action: 'Google Sheets: Add row to Spreadsheet',
      active: true,
      runs: 84,
      lastRun: '1 hour ago'
    },
    {
      id: 'wf_3',
      name: 'Auto-Respond to Support Tickets',
      trigger: 'Zendesk: New Support Ticket',
      action: 'Gmail: Send auto-response email',
      active: false,
      runs: 312,
      lastRun: '2 days ago'
    }
  ]);

  // Mock Connected Apps State
  const [apps, setApps] = useState([
    { id: 'gmail', name: 'Gmail', icon: Mail, color: 'bg-rose-50 text-rose-600 border-rose-100', connected: true },
    { id: 'slack', name: 'Slack', icon: SlackIcon, color: 'bg-amber-50 text-amber-600 border-amber-100', connected: true },
    { id: 'sheets', name: 'Google Sheets', icon: Database, color: 'bg-emerald-50 text-emerald-600 border-emerald-100', connected: true },
    { id: 'salesforce', name: 'Salesforce', icon: CloudLightning, color: 'bg-sky-50 text-sky-600 border-sky-100', connected: false },
    { id: 'zendesk', name: 'Zendesk', icon: Layers, color: 'bg-indigo-50 text-indigo-600 border-indigo-100', connected: false },
  ]);

  // Form State for New Workflow
  const [newWfName, setNewWfName] = useState('');
  const [selectedTriggerApp, setSelectedTriggerApp] = useState('Gmail');
  const [selectedActionApp, setSelectedActionApp] = useState('Slack');
  const [newWfTriggerText, setNewWfTriggerText] = useState('New Email Received');
  const [newWfActionText, setNewWfActionText] = useState('Post Slack Notification');

  useEffect(() => {
    // Redirect to login if not authenticated
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const toggleWorkflow = (id) => {
    setWorkflows(workflows.map(wf => 
      wf.id === id ? { ...wf, active: !wf.active } : wf
    ));
  };

  const deleteWorkflow = (id) => {
    setWorkflows(workflows.filter(wf => wf.id !== id));
  };

  const connectApp = (id) => {
    setApps(apps.map(app => 
      app.id === id ? { ...app, connected: !app.connected } : app
    ));
  };

  const handleCreateWorkflow = (e) => {
    e.preventDefault();
    if (!newWfName.trim()) return;

    const newWorkflow = {
      id: 'wf_' + Date.now(),
      name: newWfName,
      trigger: `${selectedTriggerApp}: ${newWfTriggerText}`,
      action: `${selectedActionApp}: ${newWfActionText}`,
      active: true,
      runs: 0,
      lastRun: 'Never run'
    };

    setWorkflows([newWorkflow, ...workflows]);
    setIsCreateModalOpen(false);
    
    // Clear form
    setNewWfName('');
    setSelectedTriggerApp('Gmail');
    setSelectedActionApp('Slack');
    setNewWfTriggerText('New Email Received');
    setNewWfActionText('Post Slack Notification');
  };

  const triggerApps = ['Gmail', 'Slack', 'Google Sheets', 'Salesforce', 'Zendesk'];
  const actionApps = ['Gmail', 'Slack', 'Google Sheets', 'Salesforce', 'Zendesk'];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col shrink-0 border-r border-slate-800">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-white">
            <div className="bg-indigo-500 text-white p-1.5 rounded-lg">
              <Play className="h-5 w-5 fill-current" />
            </div>
            <span className="font-bold text-lg tracking-tight">Flowmatic</span>
          </div>
          <span className="bg-indigo-900/50 text-indigo-300 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-800">PRO</span>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-4 space-y-1.5">
          <button
            onClick={() => setActiveTab('workflows')}
            className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition cursor-pointer ${
              activeTab === 'workflows' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15' 
                : 'hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Zap className="h-5 w-5" />
            <span>Workflows</span>
          </button>

          <button
            onClick={() => setActiveTab('connections')}
            className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition cursor-pointer ${
              activeTab === 'connections' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15' 
                : 'hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <CloudLightning className="h-5 w-5" />
            <span>App Connections</span>
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 px-2 py-2 mb-4 bg-slate-800/40 rounded-xl border border-slate-800">
            <div className="h-9 w-9 rounded-full bg-slate-700 text-white font-bold text-sm flex items-center justify-center border border-slate-600">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-semibold text-slate-200 truncate">{user.name}</div>
              <div className="text-xs text-slate-500 truncate">{user.team.name}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-slate-800/40 text-sm font-medium transition cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-100 py-5 px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activeTab === 'workflows' ? 'My Workflows' : 'App Connections'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Workspace: <strong className="text-slate-700">{user.team.name}</strong>
            </p>
          </div>
          
          {activeTab === 'workflows' && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/15 transition cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
              <span>Create Workflow</span>
            </button>
          )}
        </header>

        {/* Dashboard Banner */}
        <div className="p-8">
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-5">
              <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900">{workflows.filter(w => w.active).length}</span>
                <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Active Workflows</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-5">
              <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900">{workflows.reduce((acc, wf) => acc + wf.runs, 0)}</span>
                <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Runs This Month</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-5">
              <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                <CloudLightning className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900">{apps.filter(a => a.connected).length}</span>
                <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Connected Apps</span>
              </div>
            </div>
          </div>

          {/* Active Tab Content */}
          {activeTab === 'workflows' ? (
            /* Workflows Tab */
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <span className="font-semibold text-slate-700 text-sm">All Workflows ({workflows.length})</span>
                <div className="flex items-center space-x-1.5 text-xs text-indigo-600 font-semibold bg-indigo-50 px-2.5 py-1 rounded-lg">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  <span>Live Sync</span>
                </div>
              </div>

              {workflows.length === 0 ? (
                <div className="py-20 text-center max-w-sm mx-auto">
                  <div className="bg-slate-100 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Zap className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg">No workflows yet</h3>
                  <p className="text-slate-500 text-sm mt-1">Get started by creating your first workflow automation today.</p>
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="mt-6 inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Create Workflow</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {workflows.map((wf) => (
                    <div key={wf.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/30 transition">
                      <div className="space-y-1.5 flex-1 pr-6">
                        <div className="flex items-center space-x-3">
                          <h3 className="font-bold text-slate-800 text-base">{wf.name}</h3>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                            wf.active 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {wf.active ? 'Active' : 'Paused'}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-xs text-slate-500 font-medium">
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="font-bold text-emerald-500 uppercase tracking-wider text-[9px]">Trigger</span>
                            <span className="text-slate-700">{wf.trigger}</span>
                          </div>
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="font-bold text-indigo-500 uppercase tracking-wider text-[9px]">Action</span>
                            <span className="text-slate-700">{wf.action}</span>
                          </div>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="mt-4 sm:mt-0 flex items-center space-x-6 justify-between sm:justify-start">
                        {/* Runs counter */}
                        <div className="text-right">
                          <span className="block text-sm font-bold text-slate-800">{wf.runs} runs</span>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Last run: {wf.lastRun}</span>
                        </div>

                        <div className="flex items-center space-x-2">
                          {/* Toggle Switch */}
                          <button
                            onClick={() => toggleWorkflow(wf.id)}
                            className="text-slate-400 hover:text-indigo-600 transition cursor-pointer"
                            title={wf.active ? "Pause Workflow" : "Activate Workflow"}
                          >
                            {wf.active ? (
                              <ToggleRight className="h-8 w-8 text-indigo-600" />
                            ) : (
                              <ToggleLeft className="h-8 w-8 text-slate-300" />
                            )}
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => deleteWorkflow(wf.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                            title="Delete Workflow"
                          >
                            <Trash2 className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Connections Tab */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apps.map((app) => {
                const IconComponent = app.icon;
                return (
                  <div key={app.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition">
                    <div>
                      <div className="flex justify-between items-start">
                        <div className={`${app.color} p-3 rounded-xl border`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                          app.connected 
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' 
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {app.connected ? 'Connected' : 'Disconnected'}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-800 text-lg mt-4">{app.name}</h3>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                        {app.connected 
                          ? `Flowmatic is successfully linked to your ${app.name} account and listening for trigger events.`
                          : `Connect your ${app.name} account to enable trigger inputs and action endpoints.`}
                      </p>
                    </div>

                    <button
                      onClick={() => connectApp(app.id)}
                      className={`mt-6 w-full py-2 px-4 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        app.connected 
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/10'
                      }`}
                    >
                      {app.connected ? 'Disconnect' : 'Connect Account'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* CREATE WORKFLOW MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 overflow-hidden relative">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                <h3 className="text-lg font-bold text-slate-900">Configure New Workflow</h3>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateWorkflow} className="p-6 space-y-5">
              {/* Workflow Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Workflow Name
                </label>
                <input
                  type="text"
                  required
                  value={newWfName}
                  onChange={(e) => setNewWfName(e.target.value)}
                  placeholder="e.g. Sync new sales leads to Slack"
                  className="block w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition text-sm"
                />
              </div>

              {/* Trigger App & Event */}
              <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-100/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
                    1. Trigger App
                  </label>
                  <select
                    value={selectedTriggerApp}
                    onChange={(e) => setSelectedTriggerApp(e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    {triggerApps.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
                    Trigger Event
                  </label>
                  <input
                    type="text"
                    required
                    value={newWfTriggerText}
                    onChange={(e) => setNewWfTriggerText(e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Action App & Event */}
              <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
                    2. Action App
                  </label>
                  <select
                    value={selectedActionApp}
                    onChange={(e) => setSelectedActionApp(e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    {actionApps.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
                    Action Event
                  </label>
                  <input
                    type="text"
                    required
                    value={newWfActionText}
                    onChange={(e) => setNewWfActionText(e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-100 flex space-x-3 justify-end text-sm">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md shadow-indigo-600/15 transition cursor-pointer"
                >
                  Create Workflow
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
