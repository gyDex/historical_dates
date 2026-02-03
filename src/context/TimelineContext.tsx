import { createContext, useContext, useState, ReactNode } from 'react';
import { historical_dates } from '../data/historical_dates';
import { IHistoricalDate } from '../components/Timeline/types';

interface TimelineContextType {
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  items: IHistoricalDate[];
}

const TimelineContext = createContext<TimelineContextType | undefined>(undefined);

export const TimelineProvider = ({ children }: { children: ReactNode }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <TimelineContext.Provider value={{ selectedIndex, setSelectedIndex, items: historical_dates }}>
      {children}
    </TimelineContext.Provider>
  );
};

export const useTimeline = () => {
  const context = useContext(TimelineContext);
  if (!context) throw new Error('useTimeline must be used within TimelineProvider');
  return context;
};
