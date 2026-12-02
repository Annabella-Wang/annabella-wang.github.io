import { useEffect, useRef } from 'react';
import {
  createChart,
  ColorType,
  CandlestickSeries,
  LineSeries,
  HistogramSeries,
} from 'lightweight-charts';

const MA_COLORS = { 5: '#f59e0b', 10: '#3b82f6', 20: '#8b5cf6', 60: '#ec4899' };

const StockChart = ({ data, mas }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !data.length) return;

    const chart = createChart(containerRef.current, {
      layout: { background: { type: ColorType.Solid, color: 'transparent' }, textColor: '#6b7280' },
      grid: { vertLines: { color: '#f3f4f6' }, horzLines: { color: '#f3f4f6' } },
      crosshair: { mode: 1 },
      rightPriceScale: { borderColor: '#e5e7eb', scaleMargins: { top: 0.1, bottom: 0.25 } },
      timeScale: { borderColor: '#e5e7eb' },
      width: containerRef.current.clientWidth,
      height: 420,
    });

    const candlestick = chart.addSeries(CandlestickSeries, {
      upColor: '#ef4444',
      downColor: '#22c55e',
      borderUpColor: '#ef4444',
      borderDownColor: '#22c55e',
      wickUpColor: '#ef4444',
      wickDownColor: '#22c55e',
      priceScaleId: 'right',
    });
    candlestick.setData(data);

    mas.forEach((ma) => {
      const line = chart.addSeries(LineSeries, {
        color: MA_COLORS[ma.period],
        lineWidth: 1,
        title: `MA${ma.period}`,
        priceLineVisible: false,
        lastValueVisible: false,
      });
      line.setData(ma.data);
    });

    const volume = chart.addSeries(HistogramSeries, {
      color: '#3b82f6',
      priceFormat: { type: 'volume' },
      priceScaleId: 'volume',
    });
    volume.priceScale().applyOptions({ scaleMargins: { top: 0.85, bottom: 0 } });
    volume.setData(
      data.map((d) => ({
        time: d.time,
        value: d.volume,
        color: d.close >= d.open ? '#ef4444' : '#22c55e',
      }))
    );

    chart.timeScale().fitContent();

    const handleResize = () =>
      chart.applyOptions({ width: containerRef.current?.clientWidth });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data, mas]);

  return <div ref={containerRef} className="w-full" />;
};

export default StockChart;
