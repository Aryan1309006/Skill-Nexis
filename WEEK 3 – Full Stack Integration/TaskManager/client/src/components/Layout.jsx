import { useState, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import TaskForm from './TaskForm';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const triggerRefresh = useCallback(() => {
    setRefreshTrigger((prev) => prev + 1);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddTask={() => setShowCreateModal(true)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet
            context={{
              searchQuery,
              setSearchQuery,
              refreshTrigger,
              triggerRefresh,
              openCreateModal: () => setShowCreateModal(true),
            }}
          />
        </main>
      </div>

      {showCreateModal && (
        <TaskForm
          onClose={() => setShowCreateModal(false)}
          onSave={triggerRefresh}
        />
      )}
    </div>
  );
};

export default Layout;
