import { onINP } from 'web-vitals';

const reportWebVitals = (onPerfEntry?: (metric: any) => void) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    // Report Input Navigation Performance (INP)
    onINP(onPerfEntry);
  }
};

export default reportWebVitals;
