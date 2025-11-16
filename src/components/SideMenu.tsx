
import React from 'react';

const SideMenu = () => {
  return (
    <div className="bg-gray-800 text-white w-64 h-full">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Coder's Companion</h1>
      </div>
      <nav>
        <ul>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">Home</li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">Projects</li>
          <li className="p-4 hover:bg-gray-700 cursor-pointer">Settings</li>
        </ul>
      </nav>
    </div>
  );
};

export default SideMenu;
