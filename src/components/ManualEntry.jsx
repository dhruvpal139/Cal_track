import React, { useState } from 'react'

const ManualEntry = ({manualEntries,setManualEntries}) => {
  const [entryName, setEntryName] = useState('')
  const [calories, setCalories] = useState('')
  const [protein, setProtein] = useState('')
  const [carbs, setCarbs] = useState('')
  const [fats, setFats] = useState('')
  const addManualEntry = () => {
    if (!calories) return;

    const newEntry = {
      id: Date.now(),
      name: entryName || 'Manual Entry',
      calories: parseFloat(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fats: parseFloat(fats) || 0
    }
    setManualEntries([...manualEntries, newEntry])
    setEntryName('')
    setCalories('')
    setProtein('')
    setCarbs('')
    setFats('')
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-6'>
      <div className='max-w-md mx-auto'>
        <h1 className='text-3xl font-bold text-gray-800 text-center mb-2'>Manual Entry</h1>
        <p className='text-gray-600 text-center mb-8'>Quickly add calories and macros</p>

        <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Entry Name (Optional)
            </label>
            <input
              type="text"
              value={entryName}
              onChange={(e) => setEntryName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g., Lunch at McDonald's, Protein Shake"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Calories *
            </label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter total calories"
              min="0"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Protein (g)
              </label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="0"
                min="0"
                step="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Carbs (g)
              </label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="0"
                min="0"
                step="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fats (g)
              </label>
              <input
                type="number"
                value={fats}
                onChange={(e) => setFats(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="0"
                min="0"
                step="1"
              />
            </div>
          </div>

        </div>

        <button
          onClick={addManualEntry}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg mt-4">
          Add Entry
        </button>

      </div>
      {manualEntries.length > 0 && (
        <div className='bg-white rounded-xl shadow-lg p-6 mt-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>Custom entries</h2>

          {manualEntries.map(entry => (
            <div key={entry.id}>
              <p>{entry.name} - {entry.calories} calories</p>
            </div>
          ))}

        </div>
      )}
    </div>
  )
}

export default ManualEntry

