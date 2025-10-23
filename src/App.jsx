import React, { useState } from 'react';
import { Download, FileJson, Maximize2 } from 'lucide-react';

const SFWArchitectureDiagrams = () => {
  const [activeTab, setActiveTab] = useState('web-arch');
  const [zoom, setZoom] = useState(1);

  const exportToJSON = (diagramType) => {
    const diagrams = {
      'web-arch': {
        name: 'Web Application Architecture',
        type: 'architecture'
      },
      'mobile-arch': {
        name: 'Mobile Application Architecture',
        type: 'architecture'
      },
      'data-flow': {
        name: 'Data Flow Diagram',
        type: 'flow'
      },
      'system-flow': {
        name: 'System Components',
        type: 'components'
      },
      'flowchart': {
        name: 'Process Flowchart',
        type: 'flowchart'
      }
    };

    const data = diagrams[diagramType];
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagramType}-diagram.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToDrawIO = (diagramType) => {
    const mxGraphXML = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net">
  <diagram name="${diagramType}">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;

    const blob = new Blob([mxGraphXML], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagramType}-drawio.xml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const WebArchitecture = () => (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-50 to-blue-50 p-8 overflow-auto">
      <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Web Application Architecture</h2>
          <p className="text-sm text-gray-600 mt-2">React/Next.js Progressive Web Application</p>
        </div>
        
        <div className="mb-6">
          <div className="bg-blue-100 border-2 border-blue-300 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 mb-3">Presentation Layer</h3>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-blue-900">User Browser</div>
                <div className="text-xs text-gray-600 mt-1">Chrome, Firefox, Safari</div>
              </div>
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-blue-900">PWA Frontend</div>
                <div className="text-xs text-gray-600 mt-1">React 18+</div>
              </div>
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-blue-900">Service Worker</div>
                <div className="text-xs text-gray-600 mt-1">Offline Caching</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-green-100 border-2 border-green-300 rounded-lg p-4">
            <h3 className="font-bold text-green-900 mb-3">Edge Layer</h3>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-green-900">CDN</div>
                <div className="text-xs text-gray-600 mt-1">Static Assets</div>
              </div>
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-green-900">Load Balancer</div>
                <div className="text-xs text-gray-600 mt-1">Traffic Distribution</div>
              </div>
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-green-900">API Gateway</div>
                <div className="text-xs text-gray-600 mt-1">Rate Limiting</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-purple-100 border-2 border-purple-300 rounded-lg p-4">
            <h3 className="font-bold text-purple-900 mb-3">Application Layer</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-purple-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-purple-900">Auth Service</div>
                <div className="text-xs text-gray-600 mt-1">JWT/OAuth2</div>
              </div>
              <div className="bg-white border-2 border-purple-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-purple-900">Ingestion</div>
                <div className="text-xs text-gray-600 mt-1">CSV/Excel/PDF</div>
              </div>
              <div className="bg-white border-2 border-purple-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-purple-900">RAG Engine</div>
                <div className="text-xs text-gray-600 mt-1">Query Processing</div>
              </div>
              <div className="bg-white border-2 border-purple-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-purple-900">Visualization</div>
                <div className="text-xs text-gray-600 mt-1">Charts/Dashboards</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-orange-100 border-2 border-orange-300 rounded-lg p-4">
            <h3 className="font-bold text-orange-900 mb-3">AI Processing</h3>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-white border-2 border-orange-400 rounded-lg p-4 shadow-md w-64">
                <div className="font-semibold text-orange-900">Embedding Service</div>
                <div className="text-xs text-gray-600 mt-1">OpenAI Ada / Cohere</div>
              </div>
              <div className="bg-white border-2 border-orange-400 rounded-lg p-4 shadow-md w-64">
                <div className="font-semibold text-orange-900">LLM Provider</div>
                <div className="text-xs text-gray-600 mt-1">GPT-4 / Claude</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4">
            <h3 className="font-bold text-red-900 mb-3">Data Layer</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-red-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-red-900">Vector Store</div>
                <div className="text-xs text-gray-600 mt-1">Pinecone</div>
              </div>
              <div className="bg-white border-2 border-red-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-red-900">PostgreSQL</div>
                <div className="text-xs text-gray-600 mt-1">User Data</div>
              </div>
              <div className="bg-white border-2 border-red-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-red-900">Object Storage</div>
                <div className="text-xs text-gray-600 mt-1">S3</div>
              </div>
              <div className="bg-white border-2 border-red-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-red-900">Redis Cache</div>
                <div className="text-xs text-gray-600 mt-1">Responses</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const MobileArchitecture = () => (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-50 to-purple-50 p-8 overflow-auto">
      <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Mobile Application Architecture</h2>
          <p className="text-sm text-gray-600 mt-2">Flutter Framework - iOS and Android</p>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-100 border-2 border-indigo-300 rounded-lg p-4">
            <h3 className="font-bold text-indigo-900 mb-3">Device Layer</h3>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-white border-2 border-indigo-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-indigo-900">Mobile User</div>
                <div className="text-xs text-gray-600 mt-1">iOS / Android</div>
              </div>
              <div className="bg-white border-2 border-indigo-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-indigo-900">Local Storage</div>
                <div className="text-xs text-gray-600 mt-1">SQLite</div>
              </div>
              <div className="bg-white border-2 border-indigo-400 rounded-lg p-4 shadow-md w-48">
                <div className="font-semibold text-indigo-900">Secure Storage</div>
                <div className="text-xs text-gray-600 mt-1">Keychain</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-100 border-2 border-blue-300 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 mb-3">Presentation Layer</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-blue-900">Flutter UI</div>
                <div className="text-xs text-gray-600 mt-1">Material Design</div>
              </div>
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-blue-900">State Mgmt</div>
                <div className="text-xs text-gray-600 mt-1">BLoC Pattern</div>
              </div>
              <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-md">
                <div className="font-semibold text-blue-900">Navigation</div>
                <div className="text-xs text-gray-600 mt-1">Deep Linking</div>
              </div>
            </div>
          </div>

          <div className="bg-green-100 border-2 border-green-300 rounded-lg p-4">
            <h3 className="font-bold text-green-900 mb-3">Network Layer</h3>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-56">
                <div className="font-semibold text-green-900">HTTP Client</div>
                <div className="text-xs text-gray-600 mt-1">Dio Package</div>
              </div>
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-56">
                <div className="font-semibold text-green-900">WebSocket</div>
                <div className="text-xs text-gray-600 mt-1">Real-time</div>
              </div>
              <div className="bg-white border-2 border-green-400 rounded-lg p-4 shadow-md w-56">
                <div className="font-semibold text-green-900">Push Notifications</div>
                <div className="text-xs text-gray-600 mt-1">FCM / APNS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const DataFlowDiagram = () => {
    const flows = [
      {
        title: 'Flow 1: Data Ingestion',
        color: 'blue',
        steps: [
          { step: 1, title: 'User uploads file', desc: 'CSV/Excel/PDF' },
          { step: 2, title: 'File sent to API', desc: 'HTTPS POST with JWT' },
          { step: 3, title: 'Auth validates', desc: 'Token verification' },
          { step: 4, title: 'Ingestion receives', desc: 'Validates file' },
          { step: 5, title: 'Store in S3', desc: 'Encrypted at rest' },
          { step: 6, title: 'Parse data', desc: 'Extract and validate' },
          { step: 7, title: 'Schema detection', desc: 'Auto-identify types' },
          { step: 8, title: 'Data chunked', desc: '512-1024 tokens' },
          { step: 9, title: 'Generate embeddings', desc: 'Convert to vectors' },
          { step: 10, title: 'Store vectors', desc: 'Vector DB with metadata' },
          { step: 11, title: 'Update status', desc: 'Log in PostgreSQL' },
          { step: 12, title: 'Notify user', desc: 'WebSocket/Push' }
        ]
      },
      {
        title: 'Flow 2: Query Processing',
        color: 'purple',
        steps: [
          { step: 1, title: 'Enter query', desc: 'Natural language' },
          { step: 2, title: 'Send to API', desc: 'With context' },
          { step: 3, title: 'Auth validates', desc: 'Check token' },
          { step: 4, title: 'RAG receives', desc: 'Process query' },
          { step: 5, title: 'Convert to vector', desc: 'Query embedding' },
          { step: 6, title: 'Hybrid search', desc: '90% vector + 10% keyword' },
          { step: 7, title: 'Retrieve chunks', desc: 'Top-K results' },
          { step: 8, title: 'Re-rank', desc: 'Cross-encoder' },
          { step: 9, title: 'Build prompt', desc: 'Context + query' },
          { step: 10, title: 'LLM generates', desc: 'GPT-4 / Claude' },
          { step: 11, title: 'Validate', desc: 'Check quality' },
          { step: 12, title: 'Cache result', desc: 'Redis TTL 1h' },
          { step: 13, title: 'Return response', desc: 'With citations' }
        ]
      },
      {
        title: 'Flow 3: Visualization',
        color: 'green',
        steps: [
          { step: 1, title: 'Request viz', desc: 'Describe chart' },
          { step: 2, title: 'Classify intent', desc: 'Determine type' },
          { step: 3, title: 'Query DB', desc: 'Fetch data' },
          { step: 4, title: 'Aggregate', desc: 'GROUP BY, SUM' },
          { step: 5, title: 'Generate config', desc: 'Chart setup' },
          { step: 6, title: 'Render chart', desc: 'Client-side' },
          { step: 7, title: 'Add controls', desc: 'Filters, zoom' },
          { step: 8, title: 'Export option', desc: 'PDF / HTML' }
        ]
      }
    ];

    return (
      <div className="relative w-full h-full bg-gradient-to-br from-slate-50 to-green-50 p-8 overflow-auto">
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Data Flow Diagram</h2>
            <p className="text-sm text-gray-600 mt-2">End-to-End Processing Flows</p>
          </div>

          <div className="space-y-8">
            {flows.map((flow, idx) => (
              <div key={idx} className={`bg-${flow.color}-100 border-2 border-${flow.color}-400 rounded-lg p-6`}>
                <h3 className={`font-bold text-${flow.color}-900 mb-4 text-lg`}>{flow.title}</h3>
                <div className="space-y-3">
                  {flow.steps.map((item) => (
                    <div key={item.step} className="flex items-center gap-3">
                      <div className={`bg-${flow.color}-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0`}>
                        {item.step}
                      </div>
                      <div className={`bg-white border border-${flow.color}-300 rounded p-3 flex-1`}>
                        <div className="font-semibold text-sm">{item.title}</div>
                        <div className="text-xs text-gray-600">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const SystemFlowDiagram = () => {
    const components = [
      { name: 'Frontend Layer', items: ['UI Components', 'PWA Features', 'State Management'] },
      { name: 'API Gateway', items: ['Routing', 'Rate Limiting', 'Load Balancing'] },
      { name: 'Auth Service', items: ['JWT Validation', 'User Management', 'RBAC'] },
      { name: 'Ingestion Service', items: ['File Parsing', 'Schema Detection', 'Validation'] },
      { name: 'Embedding Service', items: ['Preprocessing', 'Vector Generation', 'Batching'] },
      { name: 'Vector Store', items: ['Semantic Search', 'Namespace Isolation', 'Metadata'] },
      { name: 'RAG Orchestrator', items: ['Query Processing', 'Context Assembly', 'Prompting'] },
      { name: 'LLM Provider', items: ['Text Generation', 'Context Understanding', 'Quality'] },
      { name: 'Visualization', items: ['Chart Generation', 'Dashboard Layout', 'Export'] },
      { name: 'Data Layer', items: ['Persistence', 'Encryption', 'Backup'] }
    ];

    return (
      <div className="relative w-full h-full bg-gradient-to-br from-slate-50 to-amber-50 p-8 overflow-auto">
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">System Components</h2>
            <p className="text-sm text-gray-600 mt-2">Component Responsibilities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {components.map((comp, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-300 rounded-lg p-5 shadow-md">
                <h3 className="font-bold text-gray-900 mb-3">{comp.name}</h3>
                <ul className="space-y-2">
                  {comp.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ProcessFlowchart = () => (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-50 to-rose-50 p-8 overflow-auto">
      <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Process Flowchart</h2>
          <p className="text-sm text-gray-600 mt-2">Complete User Journey</p>
        </div>

        <div className="flex flex-col items-center space-y-4 max-w-5xl mx-auto">
          <div className="bg-green-500 text-white rounded-full px-8 py-4 font-bold text-lg shadow-lg">
            START
          </div>

          <div className="text-2xl text-gray-400">↓</div>

          <div className="bg-yellow-200 border-4 border-yellow-500 px-8 py-6 font-bold text-center shadow-lg">
            <div>Is User</div>
            <div>Authenticated?</div>
          </div>

          <div className="flex gap-12">
            <div className="flex flex-col items-center">
              <div className="text-sm font-bold text-red-600">NO</div>
              <div className="text-2xl text-gray-400">↓</div>
              <div className="bg-blue-500 text-white rounded-lg px-6 py-3 font-semibold">Login</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-sm font-bold text-green-600">YES</div>
              <div className="text-2xl text-gray-400">↓</div>
              <div className="bg-green-500 text-white rounded-lg px-6 py-3 font-semibold">Validate</div>
            </div>
          </div>

          <div className="text-2xl text-gray-400">↓</div>

          <div className="bg-indigo-500 text-white rounded-lg px-8 py-4 font-bold shadow-lg">
            Main Dashboard
          </div>

          <div className="text-2xl text-gray-400">↓</div>

          <div className="bg-yellow-200 border-4 border-yellow-500 px-8 py-6 font-bold text-center shadow-lg">
            User Action?
          </div>

          <div className="grid grid-cols-3 gap-6 w-full">
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
              <div className="bg-blue-600 text-white rounded px-4 py-2 font-bold text-center mb-4">
                Upload Data
              </div>
              <div className="space-y-2 text-sm">
                <div className="bg-white border rounded p-2">Select File</div>
                <div className="bg-white border rounded p-2">Upload</div>
                <div className="bg-white border rounded p-2">Parse</div>
                <div className="bg-white border rounded p-2">Generate Embeddings</div>
                <div className="bg-white border rounded p-2">Store Vectors</div>
                <div className="bg-green-500 text-white rounded p-2 text-center">Done</div>
              </div>
            </div>

            <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
              <div className="bg-purple-600 text-white rounded px-4 py-2 font-bold text-center mb-4">
                Ask Question
              </div>
              <div className="space-y-2 text-sm">
                <div className="bg-white border rounded p-2">Enter Query</div>
                <div className="bg-white border rounded p-2">Convert to Vector</div>
                <div className="bg-white border rounded p-2">Search</div>
                <div className="bg-white border rounded p-2">Build Prompt</div>
                <div className="bg-white border rounded p-2">LLM Generate</div>
                <div className="bg-green-500 text-white rounded p-2 text-center">Display</div>
              </div>
            </div>

            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
              <div className="bg-green-600 text-white rounded px-4 py-2 font-bold text-center mb-4">
                Create Dashboard
              </div>
              <div className="space-y-2 text-sm">
                <div className="bg-white border rounded p-2">Request Viz</div>
                <div className="bg-white border rounded p-2">Classify Intent</div>
                <div className="bg-white border rounded p-2">Query Data</div>
                <div className="bg-white border rounded p-2">Generate Chart</div>
                <div className="bg-white border rounded p-2">Render</div>
                <div className="bg-green-500 text-white rounded p-2 text-center">Export</div>
              </div>
            </div>
          </div>

          <div className="text-2xl text-gray-400 mt-8">↓</div>

          <div className="bg-yellow-200 border-4 border-yellow-500 px-8 py-6 font-bold text-center shadow-lg">
            Continue?
          </div>

          <div className="flex gap-12">
            <div className="flex flex-col items-center">
              <div className="text-sm font-bold text-green-600">YES</div>
              <div className="text-2xl text-gray-400">↓</div>
              <div className="text-gray-600 text-sm">Return to Dashboard</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-sm font-bold text-red-600">NO</div>
              <div className="text-2xl text-gray-400">↓</div>
              <div className="bg-red-500 text-white rounded-full px-8 py-4 font-bold shadow-lg">END</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full h-screen flex flex-col bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">SFW Insights Chatbot - Architecture Diagrams</h1>
        <p className="text-sm text-blue-100 mt-1">Interactive diagrams with export capabilities</p>
      </div>

      <div className="flex border-b bg-white shadow-sm overflow-x-auto">
        {[
          { id: 'web-arch', label: 'Web Architecture', color: 'blue' },
          { id: 'mobile-arch', label: 'Mobile Architecture', color: 'purple' },
          { id: 'data-flow', label: 'Data Flow', color: 'green' },
          { id: 'system-flow', label: 'System Components', color: 'orange' },
          { id: 'flowchart', label: 'Process Flowchart', color: 'rose' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? `border-b-2 border-${tab.color}-600 text-${tab.color}-600`
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white border-b p-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Zoom:</span>
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
            >
              -
            </button>
            <span className="text-sm font-medium text-gray-700 w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.1))}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
            >
              +
            </button>
            <button
              onClick={() => setZoom(1)}
              className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportToJSON(activeTab)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <FileJson className="w-4 h-4" />
            Export JSON
          </button>
          <button
            onClick={() => exportToDrawIO(activeTab)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Draw.io
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === 'web-arch' && <WebArchitecture />}
        {activeTab === 'mobile-arch' && <MobileArchitecture />}
        {activeTab === 'data-flow' && <DataFlowDiagram />}
        {activeTab === 'system-flow' && <SystemFlowDiagram />}
        {activeTab === 'flowchart' && <ProcessFlowchart />}
      </div>

      <div className="bg-gray-100 border-t p-3 text-sm text-gray-600">
        <div className="flex justify-between items-center">
          <div>
            <strong>Export Options:</strong> JSON format for programmatic access | Draw.io XML for visual editing
          </div>
          <div className="text-xs text-gray-500">
            Last Updated: October 22, 2025 | Version 2.0
          </div>
        </div>
      </div>
    </div>
  );
};

export default SFWArchitectureDiagrams;