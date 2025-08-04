import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Plus, FileText, AlertTriangle, CheckCircle, Calendar, Users, TrendingUp, Search, Edit2, Trash2, Eye, X, Download, Upload } from 'lucide-react';

const ProjectManagementTool = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(1);
  const [activeTemplate, setActiveTemplate] = useState('meeting_minutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  // Sample project data
  const [projects, setProjects] = useState([
    { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 75, budget: 50000, spent: 37500, startDate: '2024-01-15', endDate: '2024-06-30', risk: 'Medium' },
    { id: 2, name: 'Mobile App Development', status: 'Planning', progress: 25, budget: 80000, spent: 15000, startDate: '2024-03-01', endDate: '2024-12-15', risk: 'High' },
    { id: 3, name: 'Data Migration', status: 'Completed', progress: 100, budget: 30000, spent: 28500, startDate: '2023-11-01', endDate: '2024-02-28', risk: 'Low' }
  ]);

  // Project activities data
  const [projectActivities, setProjectActivities] = useState([
    { id: 1, projectId: 1, name: 'UI/UX Design Review', description: 'Review and finalize UI/UX designs', startDate: '2024-08-01', dueDate: '2024-08-15', status: 'In Progress', priority: 'High', assignedTo: 'John Doe', estimatedHours: 40, actualHours: 30, reminderDate: '2024-08-10', notes: 'Initial designs completed' },
    { id: 2, projectId: 1, name: 'Frontend Development', description: 'Implement frontend components', startDate: '2024-08-15', dueDate: '2024-09-15', status: 'Not Started', priority: 'High', assignedTo: 'Jane Smith', estimatedHours: 120, actualHours: 0, reminderDate: '2024-08-14', notes: '' },
    { id: 3, projectId: 2, name: 'Requirements Gathering', description: 'Collect and document app requirements', startDate: '2024-08-01', dueDate: '2024-08-20', status: 'Completed', priority: 'Critical', assignedTo: 'Mike Johnson', estimatedHours: 60, actualHours: 55, reminderDate: null, notes: 'Requirements document finalized' }
  ]);

  // New project form state
  const [newProject, setNewProject] = useState({
    name: '', status: 'Planning', progress: 0, budget: '', spent: 0, startDate: '', endDate: '', risk: 'Low'
  });

  // New activity form state
  const [newActivity, setNewActivity] = useState({
    projectId: 1, name: '', description: '', startDate: '', dueDate: '', status: 'Not Started', priority: 'Medium', assignedTo: '', estimatedHours: '', actualHours: 0, reminderDate: '', notes: ''
  });

  // Template definitions
  const templates = [
    { id: 'meeting_minutes', name: 'Meeting Minutes', icon: FileText, color: '#3B82F6' },
    { id: 'risk_tracking', name: 'Risk Tracking', icon: AlertTriangle, color: '#EF4444' },
    { id: 'gate_control', name: 'Gate Control Checklist', icon: CheckCircle, color: '#10B981' },
    { id: 'issues', name: 'Issue Tracking', icon: AlertTriangle, color: '#DC2626' }
  ];

  // Sample template data
  const [templateItems, setTemplateItems] = useState([
    { id: 1, templateId: 'meeting_minutes', title: 'Weekly Standup', status: 'Completed', createdDate: '2024-07-20', assignedTo: 'John Doe' },
    { id: 2, templateId: 'risk_tracking', title: 'Budget Overrun Risk', status: 'Active', createdDate: '2024-07-25', assignedTo: 'Jane Smith' },
    { id: 3, templateId: 'issues', title: 'API Integration Issue', status: 'In Progress', createdDate: '2024-07-28', assignedTo: 'Mike Johnson' }
  ]);

  // Helper functions
  const getUpcomingReminders = () => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return projectActivities.filter(activity => {
      if (!activity.reminderDate) return false;
      const reminderDate = new Date(activity.reminderDate);
      return reminderDate >= today && reminderDate <= nextWeek;
    }).sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate));
  };

  const getOverdueActivities = () => {
    const today = new Date();
    return projectActivities.filter(activity => {
      const dueDate = new Date(activity.dueDate);
      return dueDate < today && activity.status !== 'Completed';
    }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  };

  // Chart data
  const projectStatusData = projects.map(p => ({
    name: p.name.length > 15 ? p.name.substring(0, 15) + '...' : p.name,
    fullName: p.name,
    progress: p.progress,
    budget: Math.round(p.budget / 1000),
    spent: Math.round(p.spent / 1000),
    risk: p.risk,
    status: p.status
  }));

  const riskDistribution = [
    { name: 'Low', value: projects.filter(p => p.risk === 'Low').length, color: '#10B981' },
    { name: 'Medium', value: projects.filter(p => p.risk === 'Medium').length, color: '#F59E0B' },
    { name: 'High', value: projects.filter(p => p.risk === 'High').length, color: '#EF4444' }
  ];

  // Handle functions
  const handleCreateProject = () => {
    if (newProject.name && newProject.budget && newProject.startDate && newProject.endDate) {
      const project = {
        id: Date.now(),
        ...newProject,
        budget: parseInt(newProject.budget),
        spent: parseInt(newProject.spent) || 0
      };
      setProjects([...projects, project]);
      setNewProject({ name: '', status: 'Planning', progress: 0, budget: '', spent: 0, startDate: '', endDate: '', risk: 'Low' });
      setShowNewProjectModal(false);
      alert('Project created successfully!');
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleCreateActivity = () => {
    if (newActivity.name && newActivity.dueDate && newActivity.assignedTo) {
      const activity = {
        id: Date.now(),
        ...newActivity,
        estimatedHours: parseInt(newActivity.estimatedHours) || 0
      };
      setProjectActivities([...projectActivities, activity]);
      setNewActivity({
        projectId: selectedProject, name: '', description: '', startDate: '', dueDate: '', status: 'Not Started', priority: 'Medium', assignedTo: '', estimatedHours: '', actualHours: 0, reminderDate: '', notes: ''
      });
      setShowActivityModal(false);
      alert('Activity created successfully!');
    } else {
      alert('Please fill in all required fields (Name, Due Date, Assigned To)');
    }
  };

  const handleUpdateActivity = () => {
    if (editingActivity) {
      setProjectActivities(projectActivities.map(a => a.id === editingActivity.id ? editingActivity : a));
      setEditingActivity(null);
      setShowActivityModal(false);
      alert('Activity updated successfully!');
    }
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== projectId));
      setProjectActivities(projectActivities.filter(a => a.projectId !== projectId));
      alert('Project deleted successfully!');
    }
  };

  const handleEditProject = (project) => {
    setEditingProject({ ...project });
  };

  const handleUpdateProject = () => {
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? editingProject : p));
      setEditingProject(null);
      alert('Project updated successfully!');
    }
  };

  const handleExport = () => {
    const dataToExport = {
      projects: projects,
      projectActivities: projectActivities,
      templates: templateItems,
      exportDate: new Date().toISOString()
    };
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `project_data_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    alert('Data exported successfully!');
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          if (importedData.projects) {
            setProjects(importedData.projects);
          }
          if (importedData.projectActivities) {
            setProjectActivities(importedData.projectActivities);
          }
          if (importedData.templates) {
            setTemplateItems(importedData.templates);
          }
          setShowImportModal(false);
          alert('Data imported successfully!');
        } catch (error) {
          alert('Error importing data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  // Modal component
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </button>
          </div>
          {children}
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
             onClick={() => setActiveTab('projects')}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Projects</p>
              <p className="text-3xl font-bold">{projects.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Completed</p>
              <p className="text-3xl font-bold">{projects.filter(p => p.status === 'Completed').length}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">In Progress</p>
              <p className="text-3xl font-bold">{projects.filter(p => p.status === 'In Progress').length}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-yellow-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm">High Risk</p>
              <p className="text-3xl font-bold">{projects.filter(p => p.risk === 'High').length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-200" />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Project Progress & Budget</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="progress" fill="#3B82F6" name="Progress %" />
              <Bar dataKey="budget" fill="#10B981" name="Budget (k)" />
              <Bar dataKey="spent" fill="#EF4444" name="Spent (k)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Planning Overview & Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Reminders</h3>
          <div className="space-y-3">
            {getUpcomingReminders().length === 0 ? (
              <p className="text-gray-500 text-center py-4">No upcoming reminders</p>
            ) : (
              getUpcomingReminders().slice(0, 5).map((activity) => {
                const project = projects.find(p => p.id === activity.projectId);
                const reminderDate = new Date(activity.reminderDate);
                const daysUntil = Math.ceil((reminderDate - new Date()) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-yellow-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.name}</p>
                      <p className="text-xs text-gray-500">{project?.name} • Due: {new Date(activity.dueDate).toLocaleDateString()}</p>
                      <p className="text-xs text-yellow-600">Reminder in {daysUntil} day{daysUntil !== 1 ? 's' : ''}</p>
                    </div>
                    <div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        activity.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                        activity.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                        activity.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {activity.priority}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Overdue Activities</h3>
          <div className="space-y-3">
            {getOverdueActivities().length === 0 ? (
              <p className="text-gray-500 text-center py-4">No overdue activities</p>
            ) : (
              getOverdueActivities().slice(0, 5).map((activity) => {
                const project = projects.find(p => p.id === activity.projectId);
                const daysOverdue = Math.ceil((new Date() - new Date(activity.dueDate)) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.name}</p>
                      <p className="text-xs text-gray-500">{project?.name} • Assigned to: {activity.assignedTo}</p>
                      <p className="text-xs text-red-600">{daysOverdue} day{daysOverdue !== 1 ? 's' : ''} overdue</p>
                    </div>
                    <div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        activity.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                        activity.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                        activity.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {activity.priority}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => {
    const filteredProjects = projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
      return matchesSearch && matchesFilter;
    });

    return (
      <div className="space-y-6">
        {/* Project Actions */}
        <div className="bg-white p-4 rounded-xl shadow-lg border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Project Management</h3>
            <button
              onClick={() => setShowActivityModal(true)}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>New Activity</span>
            </button>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Project List</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{project.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">${(project.spent / 1000).toFixed(0)}k / ${(project.budget / 1000).toFixed(0)}k</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEditProject(project)}
                          className="text-green-600 hover:text-green-900"
                          title="Edit Project"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Project"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activities Table */}
        <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Project Activities</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {projectActivities.map((activity) => {
                  const project = projects.find(p => p.id === activity.projectId);
                  return (
                    <tr key={activity.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{activity.name}</div>
                        <div className="text-sm text-gray-500">{activity.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {project?.name || 'Unknown Project'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {activity.assignedTo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          activity.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          activity.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {activity.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(activity.dueDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => {
                              setEditingActivity({ ...activity });
                              setShowActivityModal(true);
                            }}
                            className="text-green-600 hover:text-green-900"
                            title="Edit Activity"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete "${activity.name}"?`)) {
                                setProjectActivities(projectActivities.filter(a => a.id !== activity.id));
                                alert('Activity deleted successfully!');
                              }
                            }}
                            className="text-red-600 hover:text-red-900"
                            title="Delete Activity"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderTemplates = () => {
    const template = templates.find(t => t.id === activeTemplate);
    const Icon = template.icon;
    const currentItems = templateItems.filter(item => item.templateId === activeTemplate);

    return (
      <div className="space-y-6">
        {/* Project Selector */}
        <div className="bg-white p-4 rounded-xl shadow-lg border">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Project</label>
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(parseInt(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {projects.map(project => (
              <option key={project.id} value={project.id}>{project.name}</option>
            ))}
          </select>
        </div>

        {/* Template Navigation */}
        <div className="bg-white p-4 rounded-xl shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Project Templates</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {templates.map((template) => {
              const Icon = template.icon;
              return (
                <button
                  key={template.id}
                  onClick={() => setActiveTemplate(template.id)}
                  className={`flex flex-col items-center p-3 rounded-lg border-2 transition-all ${
                    activeTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-6 w-6 mb-2" style={{ color: template.color }} />
                  <span className="text-xs text-gray-700 text-center font-medium">
                    {template.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Template Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg border">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Icon className="h-6 w-6" style={{ color: template.color }} />
              <h3 className="text-xl font-semibold text-gray-800">{template.name}</h3>
            </div>
            <button
              onClick={() => {
                const newItem = {
                  id: Date.now(),
                  templateId: activeTemplate,
                  title: `New ${template.name}`,
                  status: 'Open',
                  createdDate: new Date().toISOString().split('T')[0],
                  assignedTo: 'Current User'
                };
                setTemplateItems([...templateItems, newItem]);
                alert('New item added successfully!');
              }}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add New</span>
            </button>
          </div>

          {/* Simple Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
              <input
                type="text"
                value={editingProject.name}
                onChange={(e) => setEditingProject({...editingProject, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter project name"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={editingProject.status}
                  onChange={(e) => setEditingProject({...editingProject, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                <select
                  value={editingProject.risk}
                  onChange={(e) => setEditingProject({...editingProject, risk: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Budget</label>
                <input
                  type="number"
                  value={editingProject.budget}
                  onChange={(e) => setEditingProject({...editingProject, budget: parseInt(e.target.value) || 0})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter budget amount"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount Spent</label>
                <input
                  type="number"
                  value={editingProject.spent}
                  onChange={(e) => setEditingProject({...editingProject, spent: parseInt(e.target.value) || 0})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter amount spent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Progress (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={editingProject.progress}
                onChange={(e) => setEditingProject({...editingProject, progress: parseInt(e.target.value) || 0})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                <input
                  type="date"
                  value={editingProject.startDate}
                  onChange={(e) => setEditingProject({...editingProject, startDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                <input
                  type="date"
                  value={editingProject.endDate}
                  onChange={(e) => setEditingProject({...editingProject, endDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateProject}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Update Project
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Import Modal */}
      <Modal isOpen={showImportModal} onClose={() => setShowImportModal(false)} title="Import Data">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">Import Project Data</p>
            <p className="text-sm text-gray-500 mb-4">Select a JSON file exported from this application</p>
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
              id="import-file"
            />
            <label
              htmlFor="import-file"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
            >
              <Upload className="h-4 w-4 mr-2" />
              Choose File
            </label>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-2" />
              <div>
                <h4 className="text-sm font-medium text-yellow-800">Important Notes:</h4>
                <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                  <li>• This will replace all existing data</li>
                  <li>• Only import files exported from this application</li>
                  <li>• Make sure to backup your current data first</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowImportModal(false)}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default ProjectManagementTool; 
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter assignee"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
                placeholder="Enter description"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mb-8">
            <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button 
              onClick={() => alert('Form saved successfully!')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
          </div>

          {/* Items Table */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Existing {template.name}</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-4 py-2 text-left">Title</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Status</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Created Date</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Assigned To</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="border border-gray-200 px-4 py-8 text-center text-gray-500">
                        No items found. Click "Add New" to create your first entry.
                      </td>
                    </tr>
                  ) : (
                    currentItems.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-2">{item.title}</td>
                        <td className="border border-gray-200 px-4 py-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            item.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-2">{item.createdDate}</td>
                        <td className="border border-gray-200 px-4 py-2">{item.assignedTo}</td>
                        <td className="border border-gray-200 px-4 py-2">
                          <div className="flex space-x-2">
                            <button 
                              onClick={() => alert(`Viewing item: ${item.title}`)}
                              className="text-blue-600 hover:text-blue-800"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => alert(`Editing item: ${item.title}`)}
                              className="text-green-600 hover:text-green-800"
                              title="Edit"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if (window.confirm(`Are you sure you want to delete "${item.title}"?`)) {
                                  setTemplateItems(templateItems.filter(i => i.id !== item.id));
                                  alert('Item deleted successfully!');
                                }
                              }}
                              className="text-red-600 hover:text-red-800"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Project Management Tool</h1>
              <div className="hidden md:flex items-center space-x-4">
                <div className="relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setShowImportModal(true)}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Upload className="h-5 w-5" />
                <span className="hidden sm:inline">Import</span>
              </button>
              <button 
                onClick={handleExport}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="h-5 w-5" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button 
                onClick={() => setShowNewProjectModal(true)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span className="hidden sm:inline">New Project</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'templates'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Templates
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'projects'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Projects
          </button>
        </div>

        {/* Content */}
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'templates' && renderTemplates()}
        {activeTab === 'projects' && renderProjects()}
      </div>

      {/* Activity Modal */}
      <Modal isOpen={showActivityModal} onClose={() => {setShowActivityModal(false); setEditingActivity(null);}} title={editingActivity ? "Edit Activity" : "Create New Activity"}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Activity Name *</label>
            <input
              type="text"
              value={editingActivity ? editingActivity.name : newActivity.name}
              onChange={(e) => editingActivity 
                ? setEditingActivity({...editingActivity, name: e.target.value})
                : setNewActivity({...newActivity, name: e.target.value})
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter activity name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={editingActivity ? editingActivity.description : newActivity.description}
              onChange={(e) => editingActivity 
                ? setEditingActivity({...editingActivity, description: e.target.value})
                : setNewActivity({...newActivity, description: e.target.value})
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
              placeholder="Enter activity description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
              <select
                value={editingActivity ? editingActivity.projectId : newActivity.projectId}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, projectId: parseInt(e.target.value)})
                  : setNewActivity({...newActivity, projectId: parseInt(e.target.value)})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {projects.map(project => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To *</label>
              <input
                type="text"
                value={editingActivity ? editingActivity.assignedTo : newActivity.assignedTo}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, assignedTo: e.target.value})
                  : setNewActivity({...newActivity, assignedTo: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter assignee name"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={editingActivity ? editingActivity.startDate : newActivity.startDate}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, startDate: e.target.value})
                  : setNewActivity({...newActivity, startDate: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
              <input
                type="date"
                value={editingActivity ? editingActivity.dueDate : newActivity.dueDate}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, dueDate: e.target.value})
                  : setNewActivity({...newActivity, dueDate: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={editingActivity ? editingActivity.status : newActivity.status}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, status: e.target.value})
                  : setNewActivity({...newActivity, status: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                value={editingActivity ? editingActivity.priority : newActivity.priority}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, priority: e.target.value})
                  : setNewActivity({...newActivity, priority: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reminder Date</label>
              <input
                type="date"
                value={editingActivity ? editingActivity.reminderDate : newActivity.reminderDate}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, reminderDate: e.target.value})
                  : setNewActivity({...newActivity, reminderDate: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Hours</label>
              <input
                type="number"
                min="0"
                value={editingActivity ? editingActivity.estimatedHours : newActivity.estimatedHours}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, estimatedHours: parseInt(e.target.value) || 0})
                  : setNewActivity({...newActivity, estimatedHours: e.target.value})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Actual Hours</label>
              <input
                type="number"
                min="0"
                value={editingActivity ? editingActivity.actualHours : newActivity.actualHours}
                onChange={(e) => editingActivity 
                  ? setEditingActivity({...editingActivity, actualHours: parseInt(e.target.value) || 0})
                  : setNewActivity({...newActivity, actualHours: parseInt(e.target.value) || 0})
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={editingActivity ? editingActivity.notes : newActivity.notes}
              onChange={(e) => editingActivity 
                ? setEditingActivity({...editingActivity, notes: e.target.value})
                : setNewActivity({...newActivity, notes: e.target.value})
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="2"
              placeholder="Add any additional notes..."
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => {setShowActivityModal(false); setEditingActivity(null);}}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={editingActivity ? handleUpdateActivity : handleCreateActivity}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {editingActivity ? 'Update Activity' : 'Create Activity'}
            </button>
          </div>
        </div>
      </Modal>

      {/* New Project Modal */}
      <Modal isOpen={showNewProjectModal} onClose={() => setShowNewProjectModal(false)} title="Create New Project">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
            <input
              type="text"
              value={newProject.name}
              onChange={(e) => setNewProject({...newProject, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter project name"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={newProject.status}
                onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
              <select
                value={newProject.risk}
                onChange={(e) => setNewProject({...newProject, risk: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget *</label>
              <input
                type="number"
                value={newProject.budget}
                onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter budget amount"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Progress (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={newProject.progress}
                onChange={(e) => setNewProject({...newProject, progress: parseInt(e.target.value) || 0})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
              <input
                type="date"
                value={newProject.startDate}
                onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
              <input
                type="date"
                value={newProject.endDate}
                onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowNewProjectModal(false)}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateProject}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Project
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Project Modal */}
      <Modal isOpen={editingProject !== null} onClose={() => setEditingProject(null)} title="Edit Project">
        {editingProject && (
          <div className="space-y-4">
            <div>
              <label
                