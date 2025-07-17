// SkillCarts.jsx (No changes needed)
import React from 'react';

const SkillCarts = ({ icon, skillName, description, progress }) => {
  return (
    <div className='bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow'>
      <div className='flex gap-3'>
        <div className='flex items-center'>
          {icon}
        </div>
        <div className='flex-1'>
          <div className='flex items-center justify-between'>
            <p className='text-sm font-medium text-black'>{skillName}</p>
            <p className='text-xs font-medium text-blue-600'>{progress}%</p>
          </div>
          <div className='w-full bg-gray-200 rounded-full h-2 mt-2'>
            <div 
              className='bg-blue-600 h-2 rounded-full' 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <p className='text-xs text-gray-600 text-justify leading-5 mt-3'>
        {description}
      </p>
    </div>
  );
}

export default SkillCarts;