// SkillCarts.jsx - Clean card without progress bars
import React from 'react';

const SkillCarts = ({ icon, skillName, description }) => {
  return (
    <div className='bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow'>
      <div className='flex gap-3 items-start'>
        <div className='flex items-center mt-1'>
          {icon}
        </div>
        <div className='flex-1'>
          <p className='text-base font-semibold text-black mb-2'>{skillName}</p>
          <p className='text-xs text-gray-600 leading-5'>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SkillCarts;