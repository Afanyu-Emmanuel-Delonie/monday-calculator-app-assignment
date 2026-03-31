import React from 'react'
import Calculator from './components/calculator'
import market from './assets/market.png'

function App() {
  return (
    <div className="flex flex-col md:flex-row h-screen w-screen">

      {/* Top on mobile / Left on desktop — calculator panel */}
      <div className="flex flex-1 items-center justify-center bg-gray-100 p-3 sm:p-6 overflow-y-auto">
        <Calculator />
      </div>

      {/* Bottom on mobile / Right on desktop — image panel */}
      <div className="relative hidden md:block md:w-1/2 h-full overflow-hidden">
        <img src={market} alt="market" className="w-full h-full object-cover" />

        {/* gradient rising from bottom, covers 1/2 */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand to-transparent flex flex-col justify-end px-8 pb-8">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5">
            <p className="text-white/70 text-sm uppercase tracking-widest mb-2">Smart Spending Starts Here</p>
            <h2 className="text-white text-2xl font-bold leading-snug">
              Know your numbers,<br />own your future.
            </h2>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
