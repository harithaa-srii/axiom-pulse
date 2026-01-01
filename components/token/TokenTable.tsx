'use client';

import React from 'react';
import {
  FiZap,
  FiFilter,
  FiSettings,
  FiStar,
  FiTrendingUp,
} from 'react-icons/fi';
import { TableColumn } from '@/types/token';
import TokenCard from './TokenCard';
import Utilities from './Utilities';

interface TokenTableProps {
  columns: TableColumn[];
}

export default function TokenTable({ columns }: TokenTableProps) {
  const handleHideToken = (tokenId: string) => {
    console.log('Hide token:', tokenId);
  };

  const handleBlacklistDev = (tokenId: string) => {
    console.log('Blacklist dev:', tokenId);
  };

  const handleBlacklistTwitter = (tokenId: string) => {
    console.log('Blacklist twitter:', tokenId);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 px-6 pt-2 pb-6">
      {/* ───────────── Top micro toolbar ───────────── */}
      <div className="flex items-center text-gray-400 pb-2 border-b border-gray-800/60">
        <FiSettings size={14} />
        <div className="mx-4 h-4 border-l border-gray-700" />
        <FiStar size={14} />
        <div className="mx-4 h-4 border-l border-gray-700" />
        <FiTrendingUp size={14} />
      </div>

      {/* ───────────── Pulse + Utilities row ───────────── */}
      <div className="flex items-center justify-between py-3 border-b border-gray-800/60">
        {/* Left: Pulse + network icons */}
        <div className="flex items-center gap-3">
          <h1 className="text-[22px] font-semibold text-white leading-none">
            Pulse
          </h1>

          <div className="flex items-center gap-1">
            <img
              src="/icons/sol-fill.svg"
              alt="Solana"
              className="w-4 h-4"
            />
            <img
              src="/icons/bnb-fill.svg"
              alt="BNB"
              className="w-4 h-4"
            />
          </div>
        </div>

        {/* Right: Utilities (exact icons handled inside Utilities component) */}
        <Utilities />
      </div>

      {/* ───────────── Token Columns ───────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {columns.map((column) => (
          <div key={column.id} className="space-y-4">
            {/* Column Header */}
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white">
                    {column.title}
                  </h2>
                  <span className="flex items-center justify-center w-6 h-6 bg-gray-800 rounded text-xs font-semibold text-gray-400">
                    {column.count}
                  </span>
                </div>

                {/* Column Controls */}
                <div className="flex items-center gap-1">
                  <button className="text-gray-400 hover:text-cyan-500 p-1">
                    <FiZap size={16} />
                  </button>

                  <button className="text-gray-400 hover:text-cyan-500 p-1">
                    <FiFilter size={16} />
                  </button>

                  <div className="flex gap-1 ml-2">
                    {['P1', 'P2', 'P3'].map((preset) => (
                      <button
                        key={preset}
                        className="text-xs text-gray-500 hover:text-cyan-400 px-2 py-0.5 hover:bg-gray-800 rounded"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cards */}
            <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-380px)] pr-2">
              {column.cards.length ? (
                column.cards.map((card) => (
                  <TokenCard
                    key={card.id}
                    token={card}
                    onHide={handleHideToken}
                    onBlacklistDev={handleBlacklistDev}
                    onBlacklistTwitter={handleBlacklistTwitter}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No tokens in this column
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
