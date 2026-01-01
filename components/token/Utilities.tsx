'use client';

import {
  FiHelpCircle,
  FiChevronDown,
  FiBookmark,
  FiGrid,
  FiVolume2,
  FiSettings,
} from 'react-icons/fi';

export default function Utilities() {
  return (
    <div className="flex items-center gap-3 px-2">
      {/* ───── Help ───── */}
      <button
        className="w-8 h-8 flex items-center justify-center rounded-full
                   text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
        title="Pulse info"
      >
        <FiHelpCircle size={16} />
      </button>

      {/* Divider */}
      <div className="h-5 border-l border-gray-700/70" />

      {/* ───── Display dropdown ───── */}
      <div className="relative group">
        <button
          className="flex items-center gap-2 px-3 h-8 rounded-full
                     bg-gray-900 border border-gray-800
                     text-sm text-gray-200 hover:bg-gray-800 transition-colors"
        >
          <span className="font-medium">Display</span>
          <FiChevronDown size={14} />
        </button>

        {/* Dropdown (static for now) */}
        <div
          className="absolute right-0 mt-2 w-40 rounded-lg
                     bg-gray-900 border border-gray-800 shadow-xl
                     opacity-0 invisible group-hover:opacity-100 group-hover:visible
                     transition-all duration-150 z-20"
        >
          <div className="flex flex-col p-1 text-sm">
            {['Compact', 'Comfortable', 'Dense'].map((item) => (
              <button
                key={item}
                className="px-3 py-2 text-left text-gray-300
                           hover:bg-gray-800 hover:text-white rounded"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-5 border-l border-gray-700/70" />

      {/* ───── Icon group ───── */}
      <div className="flex items-center gap-1">
        <button className="utility-icon" title="Bookmark">
          <FiBookmark size={16} />
        </button>

        <button className="utility-icon" title="Layout">
          <FiGrid size={16} />
        </button>

        <button className="utility-icon" title="Sound">
          <FiVolume2 size={16} />
        </button>

        <button className="utility-icon" title="Settings">
          <FiSettings size={16} />
        </button>
      </div>
    </div>
  );
}
