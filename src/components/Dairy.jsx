import React, { useState } from 'react'

const Dairy = ({dailyFoods,setDailyFoods}) => {
  const [foodName, setFoodName] = useState('')
  const [portion, setPortion] = useState('')
  const [unit, setUnit] = useState('grams')
  const foodDatabase = {
  'apple': { 
    caloriesPerGram: 0.52, caloriesPerCup: 125, caloriesPerOunce: 14.7,
    proteinPerGram: 0.003, proteinPerCup: 0.6, proteinPerOunce: 0.08,
    carbsPerGram: 0.138, carbsPerCup: 33.4, carbsPerOunce: 3.9,
    fatsPerGram: 0.002, fatsPerCup: 0.4, fatsPerOunce: 0.05
  },
  'banana': { 
    caloriesPerGram: 0.89, caloriesPerCup: 134, caloriesPerOunce: 25.2,
    proteinPerGram: 0.011, proteinPerCup: 1.6, proteinPerOunce: 0.31,
    carbsPerGram: 0.229, carbsPerCup: 34.3, carbsPerOunce: 6.5,
    fatsPerGram: 0.003, fatsPerCup: 0.5, fatsPerOunce: 0.09
  },
  'rice': { 
    caloriesPerGram: 1.3, caloriesPerCup: 206, caloriesPerOunce: 36.8,
    proteinPerGram: 0.043, proteinPerCup: 4.3, proteinPerOunce: 1.22,
    carbsPerGram: 0.28, carbsPerCup: 45.0, carbsPerOunce: 7.94,
    fatsPerGram: 0.004, fatsPerCup: 0.4, fatsPerOunce: 0.11
  },
  'chicken': { 
    caloriesPerGram: 2.39, caloriesPerCup: 335, caloriesPerOunce: 67.8,
    proteinPerGram: 0.31, proteinPerCup: 43.5, proteinPerOunce: 8.8,
    carbsPerGram: 0, carbsPerCup: 0, carbsPerOunce: 0,
    fatsPerGram: 0.036, fatsPerCup: 5.0, fatsPerOunce: 1.02
  },
  'bread': { 
    caloriesPerGram: 2.65, caloriesPerCup: 127, caloriesPerOunce: 75.1,
    proteinPerGram: 0.09, proteinPerCup: 4.3, proteinPerOunce: 2.55,
    carbsPerGram: 0.49, carbsPerCup: 23.6, carbsPerOunce: 13.9,
    fatsPerGram: 0.032, fatsPerCup: 1.5, fatsPerOunce: 0.91
  },
  'milk': { 
    caloriesPerGram: 0.42, caloriesPerCup: 103, caloriesPerOunce: 11.9,
    proteinPerGram: 0.034, proteinPerCup: 8.3, proteinPerOunce: 0.96,
    carbsPerGram: 0.048, carbsPerCup: 11.7, carbsPerOunce: 1.36,
    fatsPerGram: 0.0097, fatsPerCup: 2.4, fatsPerOunce: 0.27
  }
}
const calculateProtein=()=>{
  const food=foodDatabase[foodName.toLowerCase()]
  if(!food||!portion) return 0;
  if(unit==='grams')return Math.round(food.proteinPerGram*parseFloat(portion)*10)/10
  if(unit==='cups')return Math.round(food.proteinPerCup*parseFloat(portion)*10)/10
  if(unit==='ounces')return Math.round(food.proteinPerOunce*parseFloat(portion)*10)/10

  return 0;
}
const calculateCarbs=()=>{
  const food=foodDatabase[foodName.toLowerCase()]
  if(!food||!portion) return 0;
  if(unit==='grams')return Math.round(food.carbsPerGram*parseFloat(portion)*10)/10
  if(unit==='cups')return Math.round(food.carbsPerCup*parseFloat(portion)*10)/10
  if(unit==='ounces')return Math.round(food.carbsPerOunce*parseFloat(portion)*10)/10
  return 0;
}
const calculateFats=()=>{
  const food=foodDatabase[foodName.toLowerCase()]
  if(!food||!portion) return 0;
  if(unit==='grams')return Math.round(food.fatsPerGram*parseFloat(portion)*10)/10
  if(unit==='cups')return Math.round(food.fatsPerCup*parseFloat(portion)*10)/10
  if(unit==='ounces')return Math.round(food.fatsPerOunce*parseFloat(portion)*10)/10
  return 0;
}
  const calculateCalories=()=>{
    const food =foodDatabase[foodName.toLowerCase()]
    if(!food||!portion) return 0;
    if(unit==='grams') return Math.round(food.caloriesPerGram*parseFloat(portion))
    if(unit==='ounces') return Math.round(food.caloriesPerOunce*parseFloat(portion))
    if(unit==='cups') return Math.round(food.caloriesPerCup*parseFloat(portion))
      return 0;
  }
  const calculate=()=>{

  }
  const addFoodToDiary=()=>{
    if(!foodName||!portion ) return;
    const calories=calculateCalories();
    if(calories===0) return
    const newFood={
      id:Date.now(),
      name:foodName,
      portion:parseFloat(portion),
      unit:unit,
      calories:calories,
      protein:calculateProtein(),
      carbs:calculateCarbs(),
      fats:calculateFats()

    }
    setDailyFoods([...dailyFoods,newFood])
    setFoodName('')
    setPortion('')
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 to-emarald-100 p-6'>
      <div className='max-w-md mx-auto'>
        <h1 className='text-3xl font-bold text-gray-800 text-center mb-2'>Food Dairy</h1>
        <p className='text-gray-700 text-center mb-8'>Add food to track your calories</p>
        <div className='bg-white rounded-xl shadow-lg p-6 space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Food Name
            </label>
            <input type='text' value={foodName} onChange={(e) => setFoodName(e.target.value)} className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ouline-none focus:ring-2 focus:ring-green-500' placeholder='Enter food name (e.g., apple, rice, chicken)'>

            </input>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Portion Size
              </label>
              <input
                type="number"
                value={portion}
                onChange={(e) => setPortion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter amount (e.g., 100, 1.5)"
                min="0"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="grams">Grams</option>
                <option value="cups">Cups</option>
                <option value="ounces">Ounces</option>
              </select>
            </div>
            <div className='mt-6 p-4 bg-green-50 rounded-lg border-2 border-green-200'>
              <h3 className='text-3xl font-semibold text-gray-700 mb-3 text-center  '>Nutrition Facts</h3>
              <div className='text-center'>
                <p className='text-3xl font-bold text-green-600 '>{calculateCalories()}</p>
                <p className='text-sm text-gray-500'>calories</p>
              </div>
              <div className='flex justify-between gap-2'>
                <div className='flex-1 text-center bg-white rounded-lg p-2'>
                  <p className='text-lg font-bold text-blue-600'>{calculateProtein()}g</p>
                  <p className='text-xs text-gray-600'>Protein</p>
                </div>
                <div className='flex-1 text-center bg-white rounded-lg p-2'>
                  <p className='text-lg font-bold text-blue-600'>{calculateCarbs()}g</p>
                  <p className='text-xs text-gray-600'>Carbs</p>
                </div>
                <div className='flex-1 text-center bg-white rounded-lg p-2'>
                  <p className='text-lg font-bold text-blue-600'>{calculateFats()}g</p>
                  <p className='text-xs text-gray-600'>Fats</p>
                </div>
                
              </div>
              <button
              onClick={addFoodToDiary} className='w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg mt-4'

              >
                Add to Dairy
              </button>
            </div>
          </div>


        </div>
        {dailyFoods.length > 0 && (
          <div className='bg-white rounded-xl shadow-lg p-6 mt-6'>
            <h2 className='text-xl font-bold text-gray-800  mb-4'>Today's Food Dairy</h2>
            {dailyFoods.map(food=>(
              <div key={food.id} className='border-b border-gray-200 py-4 last:border-b-0'>
                <div className='flex justify-between items-start mb-2'>
                  <div>
                    <p className='font-medium text-gray-800'>{food.name}</p>
                    <p className='text-sm text-gray-600'>{food.portion}{food.unit}</p>
                  </div>
                  <p className='font-bold text-green-600'>{food.calories}cal</p>
                </div>

                <div className='flex justify-around text-center'>
                  <div>
                    <p className='text-sm font-bold text-blue-600'>{food.protein}</p>
                    <p className='text-xs text-gray-500'>Protein</p>
                  </div>
                  <div>
                    <p className='text-sm font-bold text-blue-600'>{food.carbs}</p>
                    <p className='text-xs text-gray-500'>Carbs</p>
                  </div>
                  <div>
                    <p className='text-sm font-bold text-blue-600'>{food.fats}</p>
                    <p className='text-xs text-gray-500'>Fats</p>
                  </div>

                </div>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t-2 border-gray-300">
              <div className="flex justify-between items-center">
                <p className="text-lg font-bold text-gray-800">Total Calories</p>
                <p className="text-2xl font-bold text-green-600">{dailyFoods.reduce((total,food)=>total+food.calories,0)}cal</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dairy
