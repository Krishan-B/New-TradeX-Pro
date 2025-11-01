import { useState } from 'react';
import { TextInput } from '@mantine/core';
import { SYMBOLS_BY_ASSET_CLASS, ASSET_CLASS_CONFIG, SYMBOLS } from '../../config/assets';
import { useTradingStore } from '../../store/tradingStore';
import { useMarketDataStore } from '../../store/marketDataStore';
import { AssetClass } from '../../types/trading';
import { formatPrice, formatPercent } from '../../utils/formatting';

export default function AssetTree() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<AssetClass>>(
    new Set(['forex', 'stocks', 'crypto'])
  );

  const { selectedSymbol, selectSymbol } = useTradingStore();
  const { prices } = useMarketDataStore();

  const toggleCategory = (category: AssetClass) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const handleSymbolClick = (symbol: string) => {
    selectSymbol(symbol);
  };

  // Filter symbols based on search query
  const filterSymbols = (symbols: string[]) => {
    if (!searchQuery) return symbols;
    const query = searchQuery.toLowerCase();
    return symbols.filter((symbol) => {
      const config = SYMBOLS[symbol];
      return symbol.toLowerCase().includes(query) || config.name.toLowerCase().includes(query);
    });
  };

  return (
    <div className="h-full bg-bg-primary border-r border-border-color flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-color">
        <h3 className="font-bold mb-2">Assets</h3>
        <TextInput
          placeholder="Search symbols..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="xs"
        />
      </div>

      {/* Asset Categories */}
      <div className="flex-1 overflow-y-auto">
        {Object.entries(SYMBOLS_BY_ASSET_CLASS).map(([category, symbols]) => {
          const assetClass = category as AssetClass;
          const config = ASSET_CLASS_CONFIG[assetClass];
          const isExpanded = expandedCategories.has(assetClass);
          const filteredSymbols = filterSymbols(symbols);

          // Hide category if no symbols match search
          if (searchQuery && filteredSymbols.length === 0) {
            return null;
          }

          return (
            <div key={category} className="border-b border-border-color">
              {/* Category Header */}
              <div
                onClick={() => toggleCategory(assetClass)}
                className="px-4 py-2 bg-bg-secondary hover:bg-bg-tertiary cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span>{config.icon}</span>
                  <span className="font-semibold text-sm">{config.name}</span>
                  <span className="text-xs text-text-muted">({filteredSymbols.length})</span>
                </div>
                <span className="text-text-muted">{isExpanded ? '▼' : '▶'}</span>
              </div>

              {/* Symbol List */}
              {isExpanded && (
                <div>
                  {filteredSymbols.map((symbol) => {
                    const config = SYMBOLS[symbol];
                    const priceData = prices.get(symbol);
                    const isSelected = selectedSymbol === symbol;

                    return (
                      <div
                        key={symbol}
                        onClick={() => handleSymbolClick(symbol)}
                        className={`px-4 py-2 cursor-pointer transition ${
                          isSelected
                            ? 'bg-brand/20 border-l-2 border-brand'
                            : 'hover:bg-bg-secondary border-l-2 border-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-bold text-sm">{symbol}</div>
                            <div className="text-xs text-text-secondary truncate">
                              {config.name}
                            </div>
                          </div>
                          {priceData && (
                            <div className="text-right">
                              <div className="font-mono text-sm">{formatPrice(priceData.bid)}</div>
                              <div
                                className={`text-xs font-mono ${
                                  priceData.changePercent > 0
                                    ? 'text-success'
                                    : priceData.changePercent < 0
                                    ? 'text-danger'
                                    : 'text-text-muted'
                                }`}
                              >
                                {formatPercent(priceData.changePercent)}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {searchQuery &&
        Object.values(SYMBOLS_BY_ASSET_CLASS).every(
          (symbols) => filterSymbols(symbols).length === 0
        ) && (
          <div className="px-4 py-8 text-center text-text-secondary text-sm">
            No symbols found matching "{searchQuery}"
          </div>
        )}
    </div>
  );
}
