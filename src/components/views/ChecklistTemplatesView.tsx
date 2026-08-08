import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChecklistTemplate, ChecklistSection, ChecklistItem } from '../../types';
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  Copy,
  GripVertical,
  ChevronDown,
  ChevronRight,
  X,
  FileText,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Type,
  Hash,
  ToggleLeft,
  Image,
  PenSquare,
  List,
  MoreVertical,
} from 'lucide-react';

const mockTemplates: ChecklistTemplate[] = [
  {
    id: 'tmpl-1',
    name: 'Standard Coaster Daily Inspection',
    description: 'Comprehensive daily safety checklist for roller coaster attractions',
    rideType: 'Coaster',
    version: '2.1.0',
    frequency: 'daily',
    status: 'active',
    sections: [],
    createdBy: 'admin',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2026-07-20T00:00:00Z',
  },
  {
    id: 'tmpl-2',
    name: 'Water Slide Weekly Audit',
    description: 'Weekly inspection checklist for water slide parks and attractions',
    rideType: 'Water Slide',
    version: '1.5.0',
    frequency: 'weekly',
    status: 'active',
    sections: [],
    createdBy: 'admin',
    createdAt: '2024-03-10T00:00:00Z',
    updatedAt: '2026-08-01T00:00:00Z',
  },
  {
    id: 'tmpl-3',
    name: 'Drop Tower Monthly Safety Check',
    description: 'Monthly deep inspection for drop tower rides including structural analysis',
    rideType: 'Drop Tower',
    version: '3.0.0',
    frequency: 'monthly',
    status: 'active',
    sections: [],
    createdBy: 'admin',
    createdAt: '2024-05-22T00:00:00Z',
    updatedAt: '2026-06-15T00:00:00Z',
  },
  {
    id: 'tmpl-4',
    name: 'Ferris Wheel Quarterly Compliance',
    description: 'Quarterly compliance checklist for Ferris wheel operations',
    rideType: 'Ferris Wheel',
    version: '1.0.0',
    frequency: 'quarterly',
    status: 'inactive',
    sections: [],
    createdBy: 'admin',
    createdAt: '2025-01-05T00:00:00Z',
    updatedAt: '2026-05-10T00:00:00Z',
  },
];

const sectionTypes = [
  { id: 'mechanical', label: 'Mechanical', icon: Settings },
  { id: 'electrical', label: 'Electrical', icon: ShieldCheck },
  { id: 'hydraulic', label: 'Hydraulic', icon: Settings },
  { id: 'structural', label: 'Structural', icon: ShieldCheck },
  { id: 'safety', label: 'Safety', icon: ShieldCheck },
  { id: 'controls', label: 'Controls', icon: Settings },
  { id: 'emergency', label: 'Emergency', icon: ShieldCheck },
];

const itemTypes = [
  { id: 'pass_fail', label: 'Pass / Fail', icon: CheckCircle2 },
  { id: 'yes_no', label: 'Yes / No', icon: ToggleLeft },
  { id: 'numeric', label: 'Numeric', icon: Hash },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'dropdown', label: 'Dropdown', icon: List },
  { id: 'photo_required', label: 'Photo Required', icon: Image },
  { id: 'signature_required', label: 'Signature Required', icon: PenSquare },
];

const statusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'inactive':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};

const frequencyBadge = (freq: string) => {
  switch (freq) {
    case 'daily':
      return 'bg-teal-50 text-teal-700 border-teal-200';
    case 'weekly':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'monthly':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'quarterly':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'yearly':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};

export const ChecklistTemplatesView: React.FC = () => {
  const { setNotification, addChecklistTemplate } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);

  const [newTemplate, setNewTemplate] = useState({
    name: '', description: '', rideType: '', frequency: 'daily' as ChecklistTemplate['frequency'],
  });

  const [editorTemplate, setEditorTemplate] = useState<ChecklistTemplate | null>(null);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [selectedItemTypes, setSelectedItemTypes] = useState<string[]>([]);

  const filteredTemplates = mockTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.rideType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || template.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateTemplate = () => {
    const template: ChecklistTemplate = {
      id: `tmpl-${Date.now()}`,
      name: newTemplate.name,
      description: newTemplate.description,
      rideType: newTemplate.rideType,
      version: '1.0.0',
      frequency: newTemplate.frequency,
      status: 'active',
      sections: [],
      createdBy: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addChecklistTemplate(template);
    setNotification(`Template "${newTemplate.name}" created successfully.`);
    setNewTemplate({ name: '', description: '', rideType: '', frequency: 'daily' });
    setShowCreateForm(false);
  };

  const handleOpenEditor = (template: ChecklistTemplate) => {
    setEditorTemplate(template);
    setSelectedSections([]);
    setSelectedItemTypes([]);
  };

  const toggleSection = (sectionId: string) => {
    setSelectedSections(prev =>
      prev.includes(sectionId) ? prev.filter(id => id !== sectionId) : [...prev, sectionId]
    );
  };

  const toggleItemType = (typeId: string) => {
    setSelectedItemTypes(prev =>
      prev.includes(typeId) ? prev.filter(id => id !== typeId) : [...prev, typeId]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Checklist Templates</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Build and manage inspection checklist templates with custom sections and item types
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-sm transition text-sm"
        >
          <Plus className="w-4 h-4" />
          Create New Template
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-fade-in-up">
          <h3 className="text-lg font-bold text-slate-900">Create New Template</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Template Name</label>
              <input
                type="text"
                value={newTemplate.name}
                onChange={e => setNewTemplate({ ...newTemplate, name: e.target.value })}
                placeholder="e.g. Standard Coaster Inspection"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Ride Type</label>
              <input
                type="text"
                value={newTemplate.rideType}
                onChange={e => setNewTemplate({ ...newTemplate, rideType: e.target.value })}
                placeholder="e.g. Coaster, Water Slide"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Frequency</label>
              <select
                value={newTemplate.frequency}
                onChange={e => setNewTemplate({ ...newTemplate, frequency: e.target.value as ChecklistTemplate['frequency'] })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
              <input
                type="text"
                value={newTemplate.description}
                onChange={e => setNewTemplate({ ...newTemplate, description: e.target.value })}
                placeholder="Brief description"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleCreateTemplate}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Create Template
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search templates by name or ride type..."
              className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="pl-3 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800 appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {editorTemplate && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Template Editor: {editorTemplate.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5">Configure sections, items, and ordering</p>
            </div>
            <button
              onClick={() => setEditorTemplate(null)}
              className="p-2 hover:bg-slate-100 rounded-lg transition"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Template Sections</h4>
              <div className="space-y-2">
                {sectionTypes.map(section => {
                  const Icon = section.icon;
                  const isSelected = selectedSections.includes(section.id);
                  return (
                    <button
                      key={section.id}
                      onClick={() => toggleSection(section.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition text-left ${
                        isSelected
                          ? 'border-primary-800 bg-primary-800/5'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <GripVertical className="w-4 h-4 text-slate-400" />
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary-800/10' : 'bg-slate-100'}`}>
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-primary-800' : 'text-slate-500'}`} />
                      </div>
                      <span className={`text-sm font-semibold ${isSelected ? 'text-primary-800' : 'text-slate-700'}`}>
                        {section.label}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-primary-800 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Checklist Item Types</h4>
              <div className="grid grid-cols-2 gap-2">
                {itemTypes.map(item => {
                  const Icon = item.icon;
                  const isSelected = selectedItemTypes.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleItemType(item.id)}
                      className={`flex items-center gap-2 p-3 rounded-xl border transition text-left ${
                        isSelected
                          ? 'border-secondary-500 bg-secondary-500/5'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-secondary-500' : 'text-slate-500'}`} />
                      <span className={`text-xs font-semibold ${isSelected ? 'text-secondary-600' : 'text-slate-600'}`}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-500" />
                  Drag-and-Drop Ordering
                </h4>
                <div className="space-y-2">
                  {['Section 1: Mechanical Inspection', 'Section 2: Electrical Safety', 'Section 3: Structural Integrity', 'Section 4: Emergency Systems'].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 bg-white rounded-lg border border-slate-200 hover:border-primary-800/30 hover:shadow-sm transition cursor-move"
                    >
                      <GripVertical className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-700">{item}</span>
                      <span className="ml-auto text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        Order: {idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 text-center">
                  Drag sections to reorder inspection checklist items
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setNotification(`Template "${editorTemplate.name}" updated successfully.`);
                setEditorTemplate(null);
              }}
              className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Save Template
            </button>
            <button
              onClick={() => setEditorTemplate(null)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden group"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-800/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-primary-800 transition">
                      {template.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{template.description}</p>
                  </div>
                </div>
                <div className="relative">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusBadge(template.status)}`}>
                  {template.status}
                </span>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${frequencyBadge(template.frequency)}`}>
                  {template.frequency}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600">
                  v{template.version}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Settings className="w-3.5 h-3.5 text-slate-400" />
                  {template.rideType}
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  {template.sections?.length || 0} Sections
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-400">
                  Updated {new Date(template.updatedAt).toLocaleDateString()}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditor(template)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                    title="Edit Template"
                  >
                    <Edit3 className="w-4 h-4 text-slate-400 hover:text-primary-800" />
                  </button>
                  <button
                    className="p-2 hover:bg-slate-100 rounded-lg transition"
                    title="Duplicate Template"
                  >
                    <Copy className="w-4 h-4 text-slate-400 hover:text-secondary-500" />
                  </button>
                  <button
                    onClick={() => setNotification(`Template "${template.name}" deleted.`)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                    title="Delete Template"
                  >
                    <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No templates found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
