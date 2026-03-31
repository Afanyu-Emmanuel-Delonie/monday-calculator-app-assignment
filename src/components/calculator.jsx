import React, { useState } from 'react'
import Keys from './keys'

function round(n) {
  return parseFloat(parseFloat(n).toPrecision(10))
}

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')
  const [history, setHistory] = useState([])
  const [memory, setMemory] = useState(0)
  const [showHistory, setShowHistory] = useState(false)

  function pushHistory(expr, result) {
    setHistory((h) => [{ expr, result, timestamp: new Date().toLocaleTimeString() }, ...h].slice(0, 20))
  }

  function loadHistory(item) {
    setDisplay(item.result)
    setExpression(item.expr)
    setShowHistory(false)
  }

  function handleKey(key) {
    const val = parseFloat(display)

    if (key === 'C') { setDisplay('0'); setExpression(''); return }
    if (key === 'DEL') {
      setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : '0'))
      setExpression((e) => (e.length > 1 ? e.slice(0, -1) : ''))
      return
    }
    if (key === '±') { setDisplay((d) => String(parseFloat(d) * -1)); return }
    if (key === '%') { setDisplay((d) => String(round(parseFloat(d) / 100))); return }

    // Memory
    if (key === 'MRC') { setDisplay(String(memory)); setExpression(String(memory)); return }
    if (key === 'MC')  { setMemory(0); return }
    if (key === 'M+')  { setMemory((m) => round(m + val)); return }
    if (key === 'M−')  { setMemory((m) => round(m - val)); return }

    // ANS — load last result
    if (key === 'ANS') {
      if (!history.length) return
      const last = history[0].result
      setDisplay(last); setExpression(last); return
    }

    // Instant single-value ops
    const instantOps = { '√': Math.sqrt(val), 'x²': val ** 2, 'x³': val ** 3, '1/x': 1 / val, 'π': Math.PI, 'e': Math.E }
    if (key in instantOps) {
      const result = String(round(instantOps[key]))
      setDisplay(result); setExpression(result); return
    }

    const trigOps = { sin: Math.sin, cos: Math.cos, tan: Math.tan }
    if (key in trigOps) {
      const result = String(round(trigOps[key](val * (Math.PI / 180))))
      setDisplay(result); setExpression(`${key}(${val})`); return
    }
    if (key === 'log') { const r = String(round(Math.log10(val))); setDisplay(r); setExpression(`log(${val})`); return }
    if (key === 'ln')  { const r = String(round(Math.log(val)));   setDisplay(r); setExpression(`ln(${val})`);  return }

    if (key === '=') {
      try {
        const expr = expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-').replace(/\^/g, '**')
        const result = String(round(Function(`"use strict"; return (${expr})`)()))
        pushHistory(expression, result)
        setDisplay(result); setExpression('')
      } catch {
        setDisplay('Error'); setExpression('')
      }
      return
    }

    if (['÷', '×', '−', '+', '^', '(', ')'].includes(key)) {
      setExpression((e) => (e || display) + key)
      if (!['(', ')'].includes(key)) setDisplay('0')
      return
    }

    setDisplay((d) => {
      if (key === '.' && d.includes('.')) return d
      return d === '0' ? key : d + key
    })
    setExpression((e) => e + key)
  }

  return (
    <div className="relative bg-white rounded-xl md:rounded-2xl shadow-xl overflow-hidden w-full max-w-[95vw] sm:max-w-sm md:max-w-md">

      {/* Display */}
      <div className="bg-brand px-3 sm:px-5 pt-3 sm:pt-4 pb-2 sm:pb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-white/50 text-[10px] sm:text-xs">MEM: {memory}</span>
          <button
            onClick={() => setShowHistory((s) => !s)}
            className="text-white/70 text-[10px] sm:text-xs border border-white/30 rounded px-2 py-0.5 hover:bg-white/10 transition-colors"
          >
            {showHistory ? 'Close' : 'History'}
          </button>
        </div>
        <p className="text-white/50 text-[10px] sm:text-xs min-h-4 truncate">{expression || ' '}</p>
        <p className="text-white text-2xl sm:text-4xl font-light text-right truncate mt-1">{display}</p>
      </div>

      {/* History panel */}
      {showHistory && (
        <div className="absolute inset-0 z-10 bg-white flex flex-col">
          <div className="bg-brand px-5 py-3 flex justify-between items-center">
            <span className="text-white font-semibold text-sm">Calculation History</span>
            <button onClick={() => setShowHistory(false)} className="text-white/70 hover:text-white text-lg leading-none">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {history.length === 0 && (
              <p className="text-gray-400 text-sm text-center mt-10">No history yet</p>
            )}
            {history.map((item, i) => (
              <button
                key={i}
                onClick={() => loadHistory(item)}
                className="w-full text-right px-5 py-3 hover:bg-brand/5 transition-colors"
              >
                <p className="text-xs text-gray-400">{item.timestamp}</p>
                <p className="text-sm text-gray-500 truncate">{item.expr}</p>
                <p className="text-lg font-semibold text-brand">= {item.result}</p>
              </button>
            ))}
          </div>
          {history.length > 0 && (
            <button
              onClick={() => setHistory([])}
              className="text-xs text-gray-400 hover:text-brand py-3 border-t border-gray-100 transition-colors"
            >
              Clear history
            </button>
          )}
        </div>
      )}

      <Keys onKeyPress={handleKey} />
    </div>
  )
}

export default Calculator
