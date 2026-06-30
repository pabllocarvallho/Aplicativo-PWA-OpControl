
import React from 'react';

const LoadingSpinner = ({ message = 'Carregando...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
      <p className="text-muted-foreground font-medium animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
