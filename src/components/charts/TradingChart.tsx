import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi } from 'lightweight-charts';
import { useTradingStore } from '../../store/tradingStore';
import { useMarketDataStore } from '../../store/marketDataStore';

export default function TradingChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);

  const { selectedSymbol } = useTradingStore();
  const { fetchChartData, chartData } = useMarketDataStore();

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#0f0f0f' },
        textColor: '#e0e0e0',
      },
      grid: {
        vertLines: { color: '#1a1a1a' },
        horzLines: { color: '#1a1a1a' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    chartRef.current = chart;

    // Create candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    seriesRef.current = candlestickSeries;

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (selectedSymbol && seriesRef.current) {
      // Fetch chart data for selected symbol
      fetchChartData(selectedSymbol, '1h');

      // Load data into chart
      const dataKey = `${selectedSymbol}_1h`;
      const data = chartData.get(dataKey);

      if (data && data.length > 0) {
        seriesRef.current.setData(data as any);
      }
    }
  }, [selectedSymbol, fetchChartData, chartData]);

  if (!selectedSymbol) {
    return (
      <div className="flex items-center justify-center h-full bg-bg-primary text-text-secondary">
        Select a symbol to view chart
      </div>
    );
  }

  return (
    <div className="relative h-full bg-bg-primary">
      {/* Chart Header */}
      <div className="absolute top-0 left-0 right-0 z-10 px-4 py-2 bg-bg-primary/80 backdrop-blur border-b border-border-color">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-lg">{selectedSymbol}</span>
          </div>
          <div className="flex gap-2">
            <button className="px-2 py-1 text-xs bg-bg-secondary hover:bg-bg-tertiary rounded">
              1M
            </button>
            <button className="px-2 py-1 text-xs bg-bg-secondary hover:bg-bg-tertiary rounded">
              5M
            </button>
            <button className="px-2 py-1 text-xs bg-bg-secondary hover:bg-bg-tertiary rounded">
              15M
            </button>
            <button className="px-2 py-1 text-xs bg-brand text-white rounded">1H</button>
            <button className="px-2 py-1 text-xs bg-bg-secondary hover:bg-bg-tertiary rounded">
              4H
            </button>
            <button className="px-2 py-1 text-xs bg-bg-secondary hover:bg-bg-tertiary rounded">
              1D
            </button>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartContainerRef} className="w-full h-full pt-12" />
    </div>
  );
}
