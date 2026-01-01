'use client';

import React, { useState } from 'react';
import {
  FiEye,
  FiMessageCircle,
  FiShare2,
  FiHeart,
  FiLink,
  FiCopy,
  FiExternalLink,
  FiX,
  FiShield,
} from 'react-icons/fi';
import { TokenCard as TokenCardType } from '@/types/token';

interface TokenCardProps {
  token: TokenCardType;
  onHide?: (tokenId: string) => void;
  onBlacklistDev?: (tokenId: string) => void;
  onBlacklistTwitter?: (tokenId: string) => void;
}

export default function TokenCard({
  token,
  onHide,
  onBlacklistDev,
  onBlacklistTwitter,
}: TokenCardProps) {
  const [showHoverActions, setShowHoverActions] = useState(false);

  const getMetricColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'text-green-500';
      case 'negative':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div
      className="relative bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-cyan-500 transition-colors group cursor-pointer"
      onMouseEnter={() => setShowHoverActions(true)}
      onMouseLeave={() => setShowHoverActions(false)}
    >
      {/* Hover Actions - Left Side */}
      {showHoverActions && (
        <div className="absolute left-0 top-0 bottom-0 bg-gray-800 rounded-l-lg border-l-2 border-cyan-500 flex flex-col justify-start gap-2 p-2 z-10">
          <button
            title="Hide Token"
            onClick={() => onHide?.(token.id)}
            className="text-gray-400 hover:text-cyan-500 transition-colors p-2"
          >
            <FiX size={18} />
          </button>
          <button
            title="Blacklist Dev"
            onClick={() => onBlacklistDev?.(token.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-2"
          >
            <FiShield size={18} />
          </button>
          <button
            title="Blacklist Twitter"
            onClick={() => onBlacklistTwitter?.(token.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-2"
          >
            <FiX size={18} />
          </button>
        </div>
      )}

      <div className="space-y-3">
        {/* Header Section */}
        <div className="flex items-start justify-between gap-3">
          {/* Logo and Info */}
          <div className="flex gap-3 flex-1">
            {/* Logo */}
            <div className="relative w-12 h-12 bg-gray-800 rounded border border-gray-700 overflow-hidden flex-shrink-0">
              {token.imageUrl && (
                <img
                  src={token.imageUrl}
                  alt={token.symbol}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Token Name and Meta */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white truncate">
                  {token.symbol}
                </span>
                <span className="text-xs text-gray-500">{token.name}</span>
                {token.isVerified && (
                  <span className="text-cyan-500" title="Verified">
                    ✓
                  </span>
                )}
              </div>

              {/* Age and Stats Row */}
              <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                <span className="text-cyan-500 font-medium">{token.age}</span>
                <div className="flex gap-3">
                  <span className="flex items-center gap-1">
                    <FiEye size={12} />
                    {token.stats.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiMessageCircle size={12} />
                    {token.stats.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiLink size={12} />
                    {token.stats.shares}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiHeart size={12} />
                    {token.stats.favorites}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Price Section - Right */}
          <div className="text-right flex-shrink-0">
            <div className="text-xs text-gray-500">MC</div>
            <div className="text-lg font-bold text-cyan-400">
              {token.price.marketCap}
            </div>
            <div className="text-xs text-gray-500 mt-1">V</div>
            <div className="text-lg font-bold text-white">
              {token.price.volume}
            </div>
          </div>
        </div>

        {/* Secondary Price Info */}
        <div className="flex justify-between text-xs text-gray-400 px-15">
          <span>
            F = <span className="text-white">{token.price.fees}</span>
          </span>
          <span>
            TX <span className="text-white">{token.price.transactions}</span>
          </span>
        </div>

        {/* Performance Metrics */}
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.buyPressure.type)}>
              ↑ {token.performance.buyPressure.value}%
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.comments.type)}>
              💬 {token.performance.comments.value}%
            </span>
            {token.performance.comments.label && (
              <span className="text-gray-500">{token.performance.comments.label}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.momentum.type)}>
              ⊕ {token.performance.momentum.value}%
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.snipersHolding.type)}>
              🎯 {token.performance.snipersHolding.value}%
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.insidersHolding.type)}>
              👤 {token.performance.insidersHolding.value}%
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className={getMetricColor(token.performance.bundleHolding.type)}>
              📦 {token.performance.bundleHolding.value}%
            </span>
          </div>
        </div>

        {/* Trade Status Badge */}
        {token.tradeStatus && (
          <div className="flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded flex items-center gap-2 transition-colors">
              ⚡ {token.tradeStatus.value}
            </button>
          </div>
        )}
      </div>

      {/* Address at bottom */}
      <div className="text-xs text-gray-500 mt-2 truncate">
        {token.address}
      </div>
    </div>
  );
}
