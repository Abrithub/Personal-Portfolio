import React from 'react';

const Tabs = ({ tabList, activeTab, onchange }) => {
  return (
    <div className='flex items-center justify-center my-10 gap-4'>
      {tabList.map((tab) => (
        <button
          key={tab.id}
          className={`px-4 py-2 rounded-md ${
            activeTab === tab.value 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          onClick={() => onchange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;