/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  FileText, 
  Terminal, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  Layout, 
  BookOpen, 
  Award, 
  Menu, 
  X,
  ChevronRight,
  Download,
  Printer,
  User,
  Building,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { reportContent } from './reportContent';

export default function App() {
  const [activeSection, setActiveSection] = useState('title');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const sections = [
    { id: 'title', label: 'Title Page', icon: Layout },
    { id: 'intro', label: 'Introduction', icon: BookOpen },
    { id: 'role', label: 'Job Role', icon: User },
    { id: 'tools', label: 'Tools & Tech', icon: Terminal },
    { id: 'assign1', label: 'Assignment 1', icon: Search },
    { id: 'assign2', label: 'Assignment 2', icon: AlertTriangle },
    { id: 'assign3', label: 'Assignment 3', icon: CheckCircle2 },
    { id: 'assign4', label: 'Assignment 4', icon: FileText },
    { id: 'usecase', label: 'Use Case', icon: Shield },
    { id: 'learning', label: 'Learning Outcomes', icon: Award },
    { id: 'conclusion', label: 'Conclusion', icon: CheckCircle2 },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'title':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4"
          >
            <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-indigo-200">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">OJT-1 Internship Report</h1>
            <p className="text-2xl text-indigo-600 font-medium mb-12">{reportContent.role}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl w-full text-left bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Student Name</p>
                <p className="text-lg font-semibold text-slate-800">{reportContent.studentName}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Subject</p>
                <p className="text-lg font-semibold text-slate-800">{reportContent.subject}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Course</p>
                <p className="text-lg font-semibold text-slate-800">{reportContent.course}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Organization</p>
                <p className="text-lg font-semibold text-slate-800">{reportContent.organization}</p>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <button 
                onClick={() => setActiveSection('intro')}
                className="px-8 py-3 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                Begin Reading <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        );

      case 'intro':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <BookOpen className="text-indigo-600" /> {reportContent.introduction.title}
            </h2>
            <div className="prose prose-slate lg:prose-lg max-w-none">
              <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                {reportContent.introduction.content}
              </p>
            </div>
            <div className="mt-12 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 italic text-indigo-800">
              "Identifying system weaknesses before attackers do is paramount in modern infrastructure to prevent data breaches and maintain organizational integrity."
            </div>
          </div>
        );

      case 'role':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <User className="text-indigo-600" /> {reportContent.jobRole.title}
            </h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              {reportContent.jobRole.description}
            </p>
            <div className="grid grid-cols-1 gap-4">
              {reportContent.jobRole.responsibilities.map((resp, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors">
                  <div className="mt-1 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  </div>
                  <p className="text-slate-700 font-medium">{resp}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'tools':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Terminal className="text-indigo-600" /> {reportContent.tools.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reportContent.tools.items.map((tool, i) => (
                <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    {tool.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{tool.description}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'assign1':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Search className="text-indigo-600" /> {reportContent.assignment1.title}
            </h2>
            
            <div className="mb-10">
              <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-4">Problem Statement</h3>
              <p className="text-xl text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-2xl border-l-4 border-indigo-500">
                {reportContent.assignment1.problemStatement}
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-4">Methodology</h3>
              <div className="space-y-4">
                {reportContent.assignment1.steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</span>
                    <p className="text-slate-700 font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-bottom border-slate-200">
                    <th className="p-4 font-bold text-slate-600 text-sm uppercase tracking-wider">ID</th>
                    <th className="p-4 font-bold text-slate-600 text-sm uppercase tracking-wider">Vulnerability</th>
                    <th className="p-4 font-bold text-slate-600 text-sm uppercase tracking-wider">Severity</th>
                    <th className="p-4 font-bold text-slate-600 text-sm uppercase tracking-wider">Host</th>
                  </tr>
                </thead>
                <tbody>
                  {reportContent.assignment1.vulnerabilities.map((v, i) => (
                    <tr key={i} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="p-4 text-slate-500 font-mono text-xs">{v.id}</td>
                      <td className="p-4 text-slate-800 font-semibold">{v.name}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          v.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                          v.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                          v.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {v.severity}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600 font-mono text-sm">{v.host}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-indigo-900 text-white rounded-3xl">
              <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-2">Finding Summary</h3>
              <p className="text-lg leading-relaxed">{reportContent.assignment1.summary}</p>
            </div>
          </div>
        );

      case 'assign2':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <AlertTriangle className="text-indigo-600" /> {reportContent.assignment2.title}
            </h2>
            <div className="space-y-12">
              {reportContent.assignment2.vulnerabilities.map((v, i) => (
                <div key={i} className="relative p-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
                      v.risk.includes('Critical') ? 'bg-red-600 text-white' :
                      v.risk.includes('High') ? 'bg-orange-500 text-white' :
                      'bg-yellow-500 text-white'
                    }`}>
                      {v.risk}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{v.name}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{v.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Exploitation Method</h4>
                      <p className="text-slate-700 bg-slate-50 p-4 rounded-xl text-sm leading-relaxed">{v.exploitation}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">CIA Impact</h4>
                      <ul className="space-y-2">
                        <li className="flex justify-between items-center text-sm">
                          <span className="text-slate-500">Confidentiality</span>
                          <span className="font-bold text-slate-800">{v.impact.confidentiality}</span>
                        </li>
                        <li className="flex justify-between items-center text-sm">
                          <span className="text-slate-500">Integrity</span>
                          <span className="font-bold text-slate-800">{v.impact.integrity}</span>
                        </li>
                        <li className="flex justify-between items-center text-sm">
                          <span className="text-slate-500">Availability</span>
                          <span className="font-bold text-slate-800">{v.impact.availability}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'assign3':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-indigo-600" /> {reportContent.assignment3.title}
            </h2>
            <div className="space-y-8">
              {reportContent.assignment3.remediations.map((r, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-indigo-600 mb-6 pb-4 border-b border-slate-100">{r.vulnerability}</h3>
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Remediation Steps</h4>
                    <ul className="space-y-3">
                      {r.steps.map((step, j) => (
                        <li key={j} className="flex items-start gap-3 text-slate-700">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0"></div>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Shield className="w-3 h-3" /> Best Practices
                    </h4>
                    <p className="text-sm text-emerald-800 italic">{r.bestPractices}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'assign4':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <FileText className="text-indigo-600" /> {reportContent.assignment4.title}
            </h2>
            
            <div className="mb-12 p-8 bg-slate-900 text-white rounded-3xl shadow-xl">
              <h3 className="text-sm font-bold opacity-50 uppercase tracking-widest mb-4">Overall Security Status</h3>
              <p className="text-2xl font-light leading-relaxed italic">
                "{reportContent.assignment4.status}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <AlertTriangle className="text-orange-500 w-5 h-5" /> High-Risk Areas
                </h3>
                <ul className="space-y-4">
                  {reportContent.assignment4.highRiskAreas.map((area, i) => (
                    <li key={i} className="text-slate-600 leading-relaxed pl-4 border-l-2 border-orange-200">{area}</li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Future Recommendations
                </h3>
                <ul className="space-y-4">
                  {reportContent.assignment4.recommendations.map((rec, i) => (
                    <li key={i} className="text-slate-600 leading-relaxed pl-4 border-l-2 border-emerald-200">{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'usecase':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Shield className="text-indigo-600" /> {reportContent.useCase.title}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm text-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Actors</p>
                <p className="text-slate-800 font-bold">{reportContent.useCase.actors.join(', ')}</p>
              </div>
              <div className="md:col-span-2 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Objective</p>
                <p className="text-slate-800 font-bold">{reportContent.useCase.objective}</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-6">Workflow Steps</h3>
              <div className="space-y-0 relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-100"></div>
                {reportContent.useCase.workflow.map((step, i) => (
                  <div key={i} className="relative pl-12 pb-8 last:pb-0">
                    <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center z-10">
                      <span className="text-xs font-bold text-indigo-600">{i + 1}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-emerald-600 text-white rounded-3xl shadow-lg shadow-emerald-100">
              <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-2">Expected Outcome</h3>
              <p className="text-xl font-medium">{reportContent.useCase.outcome}</p>
            </div>
          </div>
        );

      case 'learning':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Award className="text-indigo-600" /> Learning Outcomes
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {reportContent.learningOutcomes.map((outcome, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6"
                >
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-indigo-600" />
                  </div>
                  <p className="text-lg text-slate-700 font-medium leading-relaxed">{outcome}</p>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'conclusion':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-indigo-600" /> Conclusion
            </h2>
            <div className="prose prose-slate lg:prose-lg max-w-none">
              <p className="text-slate-600 leading-relaxed text-xl whitespace-pre-line font-light italic">
                "{reportContent.conclusion}"
              </p>
            </div>
            
            <div className="mt-20 pt-12 border-t border-slate-100 flex flex-col items-center">
              <div className="w-16 h-1 bg-indigo-600 rounded-full mb-8"></div>
              <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-xs mb-2">End of Report</p>
              <p className="text-slate-900 font-bold text-lg">{reportContent.studentName}</p>
              <p className="text-slate-500 text-sm">{reportContent.role}</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-72' : 'w-20'
        } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed h-full z-50`}
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          {isSidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-slate-800 tracking-tight">OJT Report</span>
            </div>
          ) : (
            <Shield className="w-8 h-8 text-indigo-600 mx-auto" />
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === section.id 
                  ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <section.icon className={`w-5 h-5 ${activeSection === section.id ? 'text-indigo-600' : 'text-slate-400'}`} />
              {isSidebarOpen && <span className="text-sm truncate">{section.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>
        {/* Header */}
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              {sections.find(s => s.id === activeSection)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all" title="Print Report">
              <Printer className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all" title="Download PDF">
              <Download className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900">{reportContent.studentName}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Intern</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                SM
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="min-h-[calc(100vh-65px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-8 px-8">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-widest">
            <div className="flex items-center gap-6 mb-4 md:mb-0">
              <span className="flex items-center gap-2"><Calendar className="w-3 h-3" /> March 2026</span>
              <span className="flex items-center gap-2"><Building className="w-3 h-3" /> {reportContent.organization}</span>
            </div>
            <div>
              &copy; 2026 {reportContent.studentName} • OJT-1 Report
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
