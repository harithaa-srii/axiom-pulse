'use client';

import React from 'react';

interface FooterProps {
  selectedPreset?: string;
  onPresetChange?: (preset: string) => void;
}

export default function Footer({ selectedPreset = 'P1', onPresetChange }: FooterProps) {
  const presets = ['P1', 'P2', 'P3'];
  const walletBalance = '$51K';
  const netWorth = '00.26';
  const roi = '0.003';

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-800 h-12 flex items-center justify-between px-6 text-xs text-gray-500">
      {/* Left - Presets and Navigation */}
      <div className="flex items-center gap-4">
        {/* Preset Selector */}
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-semibold">⊡</span>
          <span>PRESET</span>
          <span className="text-gray-700">|</span>

          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => onPresetChange?.(preset)}
              className={`px-2 py-0.5 rounded transition-colors ${
                selectedPreset === preset
                  ? 'bg-cyan-600 text-white font-semibold'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {preset}
            </button>
          ))}

          <span className="text-gray-700">|</span>

          {/* Navigation Links */}
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            ⚙
          </button>
        </div>

        <span className="text-gray-700">|</span>

        {/* Quick Links */}
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            Wallet
          </button>
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            Twitter
          </button>
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            Discovery
          </button>
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            Pulse
          </button>
          <button className="text-gray-400 hover:text-cyan-400 transition-colors">
            PnL
          </button>
        </div>
      </div>

      {/* Center - Portfolio Info */}
      <div className="flex items-center gap-6">
        {/* Wallet Balance */}
        <div className="flex items-center gap-1">
          <span>Wallet:</span>
          <span className="text-cyan-400 font-semibold">{walletBalance}</span>
        </div>

        {/* Net Worth */}
        <div className="flex items-center gap-1">
          <span>Net Worth:</span>
          <span className="text-gray-300">${netWorth}</span>
        </div>

        {/* ROI */}
        <div className="flex items-center gap-1">
          <span>ROI:</span>
          <span className="text-green-400">{roi}</span>
        </div>
      </div>

      {/* Right - Status and Settings */}
      <div className="flex items-center gap-4">
        {/* Connection Status */}
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-green-400">Connection is stable</span>
        </div>

        {/* Global Settings */}
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          GLOBAL
        </button>

        {/* Additional Icons */}
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          ⊞
        </button>
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          ⟐
        </button>
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          🔔
        </button>
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          📊
        </button>
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          📋
        </button>
        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
          ⋮
        </button>
      </div>
    </footer>
  );
}
