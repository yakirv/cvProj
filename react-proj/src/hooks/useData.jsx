import { useContext } from 'react';
import { DataContext } from '../contexts/DataContext';

// Custom hook to use the DataContext
export const useData = () => {
  const context = useContext(DataContext);
  
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  
  return context;
};
