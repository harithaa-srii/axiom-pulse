/**
 * Token Card Data Structure
 * Represents a single token/trading pair with all its metadata
 */

export interface MetricIndicator {
  /** Percentage value (e.g., "75", "0") */
  value: number;
  /** Metric type - positive (green) or negative (red) */
  type: 'positive' | 'negative' | 'neutral';
  /** Time period or metric label (e.g., "9d", "5m") */
  label?: string;
}

export interface TokenPrice {
  /** Market cap in USD format (e.g., "$3.48K") */
  marketCap: string;
  /** Volume in USD format (e.g., "$187") */
  volume: string;
  /** Fees value (e.g., "0.08") */
  fees: string;
  /** Transaction count (e.g., 4) */
  transactions: number;
}

export interface TokenStats {
  /** Views/Interactions count */
  views: number;
  /** Comments/Messages count */
  comments: number;
  /** Shares count */
  shares: number;
  /** Favorites/Bookmarks count */
  favorites: number;
}

export interface TokenPerformance {
  /** Buy/Sell pressure indicator */
  buyPressure: MetricIndicator;
  /** Chat/Comments indicator */
  comments: MetricIndicator;
  /** Price momentum indicator */
  momentum: MetricIndicator;
  /** Snipers holding percentage */
  snipersHolding: MetricIndicator;
  /** Insiders holding percentage */
  insidersHolding: MetricIndicator;
  /** Bundle holding percentage */
  bundleHolding: MetricIndicator;
}

export interface HoverAction {
  /** Unique identifier for the action */
  id: string;
  /** Action type */
  type: 'hide-token' | 'blacklist-dev' | 'blacklist-twitter';
  /** Icon type or name */
  icon: string;
  /** Action label */
  label: 'Hide Token' | 'Blacklist Dev' | 'Blacklist Twitter Profile';
  /** Callback or action to perform */
  action?: () => void;
}

export interface TokenCard {
  /** Unique identifier */
  id: string;
  /** Token symbol/code (e.g., "UNCED") */
  symbol: string;
  /** Full token name (e.g., "UNCLASSIFIED") */
  name: string;
  /** Token logo/image URL */
  imageUrl: string;
  /** Token address or pump identifier */
  address: string;
  /** Age/Time since creation (e.g., "16s", "5m", "2h") */
  age: string;
  /** Price information */
  price: TokenPrice;
  /** Social/engagement statistics */
  stats: TokenStats;
  /** Performance metrics */
  performance: TokenPerformance;
  /** Hover actions (icons that appear on hover) */
  hoverActions?: HoverAction[];
  /** Trade status badge info (e.g., "0 SOL") */
  tradeStatus?: {
    label: string;
    value: string;
    icon?: string;
  };
  /** Optional verified badge */
  isVerified?: boolean;
  /** Optional promoted/featured badge */
  isFeatured?: boolean;
  /** Category/Table it belongs to (New Pairs, Final Stretch, Migrated) */
  category?: 'new-pairs' | 'final-stretch' | 'migrated';
}

export interface TableColumn {
  id: string;
  title: string;
  count: number;
  cards: TokenCard[];
}

export interface PulsePageData {
  columns: TableColumn[];
  totalCards: number;
  lastUpdated?: Date;
}
