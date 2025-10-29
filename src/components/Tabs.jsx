import { useState } from 'react';
import { useGithub } from '../context/GithubContext';
import ProfileCard from './ProfileCard';
import RepoList from './RepoList';

const Tabs = () => {
  const [activeTab, setActiveTab] = useState('repos');
  const { userData } = useGithub();

  if (!userData) return null;

  const tabs = [
    { id: 'repos', label: 'Repositories', count: userData.public_repos },
    { id: 'about', label: 'About' }
  ];

  return (
    <div className="w-full mt-8">
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors duration-200
                ${activeTab === tab.id
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`ml-2 px-2 py-1 text-xs rounded-full
                  ${activeTab === tab.id
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-fadeIn">
        {activeTab === 'repos' && <RepoList />}
        {activeTab === 'about' && <ProfileCard />}
      </div>
    </div>
  );
};

export default Tabs;
