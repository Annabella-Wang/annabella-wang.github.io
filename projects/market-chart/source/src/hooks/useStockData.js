import { useMemo } from 'react';

export const useStockData = (days = 120) => {
  return useMemo(() => {
    const data = [];
    let price = 100;

    for (let i = 0; i < days; i++) {
      const change = (Math.random() - 0.49) * 5;
      const open = price;
      const close = Math.max(price + change, 1);
      const high = Math.max(open, close) + Math.random() * 2;
      const low = Math.min(open, close) - Math.random() * 2;
      const volume = Math.floor(Math.random() * 8000000) + 2000000;
      price = close;

      const date = new Date();
      date.setDate(date.getDate() - (days - i));

      data.push({ time: date.toISOString().split('T')[0], open, high, low, close, volume });
    }

    const mas = [5, 10, 20, 60].map(period => ({
      period,
      data: data.map((item, idx) => {
        if (idx < period - 1) return null;
        const sum = data.slice(idx - period + 1, idx + 1).reduce((a, b) => a + b.close, 0);
        return { time: item.time, value: sum / period };
      }).filter(Boolean)
    }));

    const latest = data[data.length - 1];
    const prev = data[data.length - 2];
    const change = latest.close - prev.close;
    const changePercent = (change / prev.close) * 100;

    return { data, mas, latest, change, changePercent };
  }, [days]);
};
