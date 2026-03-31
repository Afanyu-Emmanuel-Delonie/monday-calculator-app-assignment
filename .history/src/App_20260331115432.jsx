import { useState } from 'react'

const buttons = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

const isOperator = (val) => ['÷', '×', '−', '+', '=', 'C', '±', '%'].includes(val)

export default function App() {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')

  function handleClick(val) {
    if (val === 'C') {
      setDisplay('0')
      setExpression('')
      return
    }
    if (val === '±') {
      setDisplay((d) => String(parseFloat(d) * -1))
      return
    }
    if (val === '%') {
      setDisplay((d) => String(parseFloat(d) / 100))
      return
    }
    if (val === '=') {
      try {
        const expr = expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-')
        const result = String(Function(`"use strict"; return (${expr})`)())
        setDisplay(result)
        setExpression('')
      } catch {
        setDisplay('Error')
        setExpression('')
      }
      return
    }
    if (['÷', '×', '−', '+'].includes(val)) {
      setExpression((e) => (e || display) + val)
      setDisplay('0')
      return
    }
    setDisplay((d) => {
      if (val === '.' && d.includes('.')) return d
      return d === '0' ? val : d + val
    })
    setExpression((e) => e + (display === '0' ? '' : '') + val)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-72">
        {/* Header */}
        <div className="bg-brand px-5 py-4">
          <p className="text-white/60 text-sm min-h-5">{expression}</p>
          <p className="text-white text-4xl font-light text-right truncate">{display}</p>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-px bg-gray-200">
          {buttons.flat().map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={[
                'py-5 text-lg font-medium transition-colors',
                btn === '0' ? 'col-span-2' : '',
                btn === '=' ? 'bg-brand text-white hover:bg-brand-light' : '',
                isOperator(btn) && btn !== '='
                  ? 'bg-brand/10 text-brand hover:bg-brand/20'
                  : '',
                !isOperator(btn)
                  ? 'bg-white text-gray-800 hover:bg-gray-50'
                  : '',
              ].join(' ')}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>A
  )
}
