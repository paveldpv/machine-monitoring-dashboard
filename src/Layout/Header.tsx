import React from 'react';
import { Link } from 'react-router-dom';


export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            
            <h1 className="text-2xl font-bold text-gray-800">
              Мониторинг станков
            </h1>
          </Link>
          <div className="text-sm text-gray-500">
            Локальная сеть • Реальное время
          </div>
        </div>
      </div>
    </header>
  );
};