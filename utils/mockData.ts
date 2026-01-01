import { TokenCard, PulsePageData } from '@/types/token';

export const mockTokens: TokenCard[] = [
  {
    id: '1',
    symbol: 'BEPO',
    name: 'Jason Furle\'s Dog',
    imageUrl: '/file.svg',
    address: '25Qf..._pump',
    age: '16s',
    price: {
      marketCap: '$3.71K',
      volume: '$632',
      fees: '0.09',
      transactions: 6,
    },
    stats: {
      views: 1,
      comments: 0,
      shares: 0,
      favorites: 3,
    },
    performance: {
      buyPressure: { value: 5, type: 'positive' },
      comments: { value: 3, type: 'positive', label: '35m' },
      momentum: { value: 3, type: 'positive' },
      snipersHolding: { value: 3, type: 'positive' },
      insidersHolding: { value: 0, type: 'neutral' },
      bundleHolding: { value: 0, type: 'neutral' },
    },
    tradeStatus: {
      label: 'Trade',
      value: '0 SOL',
    },
  },
  {
    id: '2',
    symbol: 'UNCED',
    name: 'UNCLASSIFIED',
    imageUrl: '/file.svg',
    address: 'FB5q..._pump',
    age: '6s',
    price: {
      marketCap: '$3.67K',
      volume: '$96',
      fees: '0.02',
      transactions: 3,
    },
    stats: {
      views: 2,
      comments: 0,
      shares: 0,
      favorites: 1,
    },
    performance: {
      buyPressure: { value: 1, type: 'positive' },
      comments: { value: 2, type: 'positive', label: '7m' },
      momentum: { value: 3, type: 'positive' },
      snipersHolding: { value: 0, type: 'neutral' },
      insidersHolding: { value: 0, type: 'neutral' },
      bundleHolding: { value: 0, type: 'neutral' },
    },
    tradeStatus: {
      label: 'Trade',
      value: '0 SOL',
    },
  },
  {
    id: '3',
    symbol: 'PEPA',
    name: 'PEPA',
    imageUrl: '/file.svg',
    address: 'B2aF..._pump',
    age: '14s',
    price: {
      marketCap: '$35.5K',
      volume: '$7K',
      fees: '0.01',
      transactions: 3,
    },
    stats: {
      views: 2,
      comments: 0,
      shares: 1,
      favorites: 2,
    },
    performance: {
      buyPressure: { value: 79, type: 'negative' },
      comments: { value: 79, type: 'negative', label: '11d' },
      momentum: { value: 79, type: 'negative' },
      snipersHolding: { value: 0, type: 'neutral' },
      insidersHolding: { value: 0, type: 'neutral' },
      bundleHolding: { value: 0, type: 'neutral' },
    },
    tradeStatus: {
      label: 'Trade',
      value: '0 SOL',
    },
  },
];

export const mockPulseData: PulsePageData = {
  columns: [
    {
      id: 'new-pairs',
      title: 'New Pairs',
      count: 0,
      cards: mockTokens.slice(0, 2),
    },
    {
      id: 'final-stretch',
      title: 'Final Stretch',
      count: 0,
      cards: mockTokens.slice(2, 3),
    },
    {
      id: 'migrated',
      title: 'Migrated',
      count: 0,
      cards: [],
    },
  ],
  totalCards: 3,
  lastUpdated: new Date(),
};
