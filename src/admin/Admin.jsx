import { useState, useEffect } from 'react';
import { useContentStore } from '../store/contentStore';
import { Layout } from '../components/Layout';

export function Admin() {
  const {
    content,
    updateSection,
    updatePageContent,
    loadFromLocalStorage,
    resetToDefault,
    exportContent,
    importContent
  } = useContentStore();

  const [activePage, setActivePage] = useState('home');
  const [activeSection, setActiveSection] = useState('hero');
  const [editingField, setEditingField] = useState(null);
  const [exportText, setExportText] = useState('');
  const [importMode, setImportMode] = useState(false);

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  const pages = Object.keys(content);
  const sections = Object.keys(content[activePage]);

  const handleFieldChange = (path, value) => {
    const keys = path.split('.');
    updateSection(activePage, activeSection, {
      [keys[keys.length - 1]]: value
    });
  };

  const handleArrayItemChange = (arrayName, index, field, value) => {
    const items = [...content[activePage][activeSection][arrayName]];
    items[index] = {
      ...items[index],
      [field]: value
    };
    updateSection(activePage, activeSection, {
      [arrayName]: items
    });
  };

  const handleAddArrayItem = (arrayName) => {
    const items = content[activePage][activeSection][arrayName] || [];
    const newItem = items[0] ? { ...items[0] } : {};
    Object.keys(newItem).forEach(key => {
      newItem[key] = '';
    });
    updateSection(activePage, activeSection, {
      [arrayName]: [...items, newItem]
    });
  };

  const handleRemoveArrayItem = (arrayName, index) => {
    const items = [...content[activePage][activeSection][arrayName]];
    items.splice(index, 1);
    updateSection(activePage, activeSection, {
      [arrayName]: items
    });
  };

  const renderFieldEditor = (fieldName, value) => {
    if (Array.isArray(value)) {
      return (
        <div className="space-y-4">
          {value.map((item, index) => (
            <div key={index} className="bg-gray-100 p-4 rounded border border-gray-300">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold text-chemical-dark">
                  Item {index + 1}
                </h4>
                <button
                  onClick={() => handleRemoveArrayItem(fieldName, index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                {Object.entries(item).map(([key, val]) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                    {key === 'url' ? (
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => handleArrayItemChange(fieldName, index, key, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-chemical-blue"
                        placeholder="https://..."
                      />
                    ) : typeof val === 'string' && val.length > 50 ? (
                      <textarea
                        value={val}
                        onChange={(e) => handleArrayItemChange(fieldName, index, key, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-chemical-blue resize-none"
                        rows="3"
                      />
                    ) : (
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => handleArrayItemChange(fieldName, index, key, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-chemical-blue"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() => handleAddArrayItem(fieldName)}
            className="bg-chemical-blue hover:bg-chemical-dark text-white px-4 py-2 rounded w-full"
          >
            + Add {fieldName}
          </button>
        </div>
      );
    } else if (typeof value === 'string') {
      if (value.length > 100 || value.includes('\n')) {
        return (
          <textarea
            value={value}
            onChange={(e) => handleFieldChange(fieldName, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-chemical-blue resize-none"
            rows="4"
          />
        );
      }
      return (
        <input
          type="text"
          value={value}
          onChange={(e) => handleFieldChange(fieldName, e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-chemical-blue"
        />
      );
    }
    return null;
  };

  const sectionData = content[activePage][activeSection];

  return (
    <Layout showAdmin={true}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-chemical-dark mb-2">
          Admin Panel
        </h1>
        <p className="text-gray-600 mb-8">
          Manage and edit all website content
        </p>

        {/* Admin Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Pages Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4 sticky top-24">
              <h2 className="text-xl font-bold text-chemical-dark mb-4">Pages</h2>
              <div className="space-y-2">
                {pages.map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setActivePage(page);
                      setActiveSection(Object.keys(content[page])[0]);
                    }}
                    className={`w-full text-left px-4 py-2 rounded transition ${
                      activePage === page
                        ? 'bg-chemical-blue text-white'
                        : 'bg-gray-100 text-chemical-dark hover:bg-gray-200'
                    }`}
                  >
                    {page.charAt(0).toUpperCase() + page.slice(1)}
                  </button>
                ))}
              </div>

              {/* Sections */}
              <h2 className="text-xl font-bold text-chemical-dark mt-6 mb-4">Sections</h2>
              <div className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section}
                    onClick={() => setActiveSection(section)}
                    className={`w-full text-left px-4 py-2 rounded transition text-sm ${
                      activeSection === section
                        ? 'bg-chemical-accent text-white'
                        : 'bg-gray-100 text-chemical-dark hover:bg-gray-200'
                    }`}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow p-6 space-y-6">
              <h2 className="text-2xl font-bold text-chemical-dark">
                Edit {activePage} - {activeSection}
              </h2>

              <div className="space-y-6">
                {Object.entries(sectionData).map(([key, value]) => (
                  <div key={key} className="border-b border-gray-200 pb-4">
                    <label className="block text-lg font-semibold text-chemical-dark mb-3">
                      {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                    </label>
                    {renderFieldEditor(key, value)}
                  </div>
                ))}
              </div>
            </div>

            {/* Data Management Tools */}
            <div className="mt-8 bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-chemical-dark mb-6">
                Data Management
              </h2>

              <div className="space-y-4">
                {/* Export */}
                <div>
                  <button
                    onClick={() => setExportText(exportContent())}
                    className="bg-chemical-blue hover:bg-chemical-dark text-white px-6 py-2 rounded font-semibold transition"
                  >
                    Export Content as JSON
                  </button>
                  {exportText && (
                    <div className="mt-4">
                      <textarea
                        value={exportText}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded font-mono text-sm resize-none"
                        rows="6"
                      />
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(exportText);
                          alert('Copied to clipboard!');
                        }}
                        className="mt-2 bg-chemical-accent hover:bg-orange-600 text-white px-4 py-2 rounded text-sm"
                      >
                        Copy to Clipboard
                      </button>
                    </div>
                  )}
                </div>

                {/* Import */}
                <div>
                  <button
                    onClick={() => setImportMode(!importMode)}
                    className="bg-chemical-accent hover:bg-orange-600 text-white px-6 py-2 rounded font-semibold transition"
                  >
                    Import Content from JSON
                  </button>
                  {importMode && (
                    <div className="mt-4">
                      <textarea
                        placeholder="Paste your JSON content here..."
                        className="w-full px-3 py-2 border border-gray-300 rounded font-mono text-sm resize-none"
                        rows="6"
                        onChange={(e) => setExportText(e.target.value)}
                        value={exportText}
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => {
                            if (importContent(exportText)) {
                              alert('Content imported successfully!');
                              setImportMode(false);
                              setExportText('');
                            }
                          }}
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                        >
                          Import
                        </button>
                        <button
                          onClick={() => {
                            setImportMode(false);
                            setExportText('');
                          }}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reset */}
                <div>
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure? This will reset all content to default.')) {
                        resetToDefault();
                        alert('Content reset to default!');
                      }
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded font-semibold transition"
                  >
                    Reset to Default
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
