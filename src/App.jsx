import React, { use } from 'react'
import Home from './components/Home'
import Dairy from './components/Dairy'
import ManualEntry from './components/ManualEntry'
import { useState } from 'react'


const App = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const renderCurrentPage = () => {
    if (currentPage === 'home') {
      return (
        <Home
          dailyGoal={dailyGoal}
          dailyFoods={dailyFoods}
          manualEntries={manualEntries}
          onNavigateToDairy={() => setCurrentPage('dairy')}
        />
      )
    }
    if (currentPage === 'dairy') {
      return (
        <Dairy
          dailyFoods={dailyFoods}
          setDailyFoods={setDailyFoods}
        />
      )
    }
    if (currentPage === 'manual') {
      return (
        <ManualEntry
          manualEntries={manualEntries}
          setManualEntries={setManualEntries}
        />
      )
    }
  }
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [dailyFoods, setDailyFoods] = useState([]);
  const [manualEntries, setManualEntries] = useState([]);
  return (
    <div>
      <nav className="bg-white shadow-lg border-b-2 border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex justify-between items-center h-14 sm:h-16">

            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="text-xl sm:text-2xl">🍎</div>
              <span className="text-lg sm:text-xl font-bold text-gray-800">CalTracker</span>
            </div>

            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentPage("home")}
                className={`px-2 py-1 sm:px-4 sm:py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${currentPage === 'home'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                  }`}
              >
                <span className="sm:hidden">🏠</span>
                <span className="hidden sm:inline">🏠 Home</span>
              </button>

              <button
                onClick={() => setCurrentPage("dairy")}
                className={`px-2 py-1 sm:px-4 sm:py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${currentPage === 'dairy'
                    ? 'bg-green-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
                  }`}
              >
                <span className="sm:hidden">🥗</span>
                <span className="hidden sm:inline">🥗 Dairy</span>
              </button>

              <button
                onClick={() => setCurrentPage("manual")}
                className={`px-2 py-1 sm:px-4 sm:py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${currentPage === 'manual'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                  }`}
              >
                <span className="sm:hidden">✏️</span>
                <span className="hidden sm:inline">✏️ Manual</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      {renderCurrentPage()}
    </div>
  )
}

export default App
