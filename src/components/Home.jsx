import React, { useState } from 'react'


const Home = ({ onNavigateToDairy, dailyGoal, dailyFoods, manualEntries }) => {

    const dailyFoodCalories = dailyFoods.reduce((total, food) => total + food.calories, 0)
    const manualCalories = manualEntries.reduce((total, entry) => total + entry.calories, 0)
    const caloriesConsumed = dailyFoodCalories + manualCalories
    const caloriesRemaining = dailyGoal - caloriesConsumed;
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
            <div className='max-w-md mx-auto'>
                <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
                    Calorie Tracker
                </h1>
                <p className="text-gray-600 text-center mb-8">Track your daily nutrition goals</p>
                <div className='space-y-4'>
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">Daily Progress</h2>
                        <div className="relative flex items-center justify-center">
                            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">

                                <circle
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="none"
                                    stroke="#e5e7eb"
                                    strokeWidth="8"
                                />
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="40"
                                    fill="none"
                                    stroke={caloriesConsumed > dailyGoal ? "#ef4444" : "#10b981"}
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeDasharray={`${Math.min((caloriesConsumed / dailyGoal) * 251, 251)} 251`}
                                    className="transition-all duration-500 ease-in-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <p className="text-3xl font-bold text-gray-800">{caloriesConsumed}</p>
                                <p className="text-sm text-gray-600">of {dailyGoal}</p>
                                <p className="text-xs text-gray-500">calories</p>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                            <div>
                                <p className="text-2xl font-bold text-green-600">{Math.max(caloriesRemaining, 0)}</p>
                                <p className="text-sm text-gray-600">Remaining</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-blue-600">{Math.round((caloriesConsumed / dailyGoal) * 100)}%</p>
                                <p className="text-sm text-gray-600">Complete</p>
                            </div>
                        </div>
                    </div>
                    <button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg py-4 mt-6' onClick={onNavigateToDairy}>
                        Add Food to dairy
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Home
