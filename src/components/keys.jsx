import React from 'react'

const rows6 = [
  [{ label: 'sin' }, { label: 'cos' }, { label: 'tan' }, { label: 'log' }, { label: 'ln' }, { label: 'π' }],
  [{ label: 'e' }, { label: '√' }, { label: 'x²' }, { label: 'x³' }, { label: '^' }, { label: '1/x' }],
  [{ label: 'MRC' }, { label: 'M+' }, { label: 'M−' }, { label: 'MC' }, { label: '(' }, { label: ')' }],
  [{ label: 'C' }, { label: 'DEL' }, { label: '±' }, { label: '%' }, { label: '÷' }, { label: '×' }],
  [{ label: '7' }, { label: '8' }, { label: '9' }, { label: '−' }, { label: '+' }, { label: 'ANS' }],
  [{ label: '4' }, { label: '5' }, { label: '6' }, { label: '.' }, { label: '0', span: 2 }],
  [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '=', span: 3 }],
]

const rows4 = [
  [{ label: 'sin' }, { label: 'cos' }, { label: 'tan' }, { label: 'log' }],
  [{ label: 'ln' }, { label: 'π' }, { label: 'e' }, { label: '√' }],
  [{ label: 'x²' }, { label: 'x³' }, { label: '^' }, { label: '1/x' }],
  [{ label: 'MRC' }, { label: 'M+' }, { label: 'M−' }, { label: 'MC' }],
  [{ label: 'ANS' }, { label: '(' }, { label: ')' }, { label: 'C' }],
  [{ label: 'DEL' }, { label: '±' }, { label: '%' }, { label: '÷' }],
  [{ label: '7' }, { label: '8' }, { label: '9' }, { label: '×' }],
  [{ label: '4' }, { label: '5' }, { label: '6' }, { label: '−' }],
  [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '+' }],
  [{ label: '0', span: 2 }, { label: '.' }, { label: '=' }],
]

const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.']

function keyStyle(label) {
  if (label === '=') return 'bg-brand text-white hover:bg-brand-light font-bold'
  if (digits.includes(label)) return 'bg-white text-gray-800 hover:bg-gray-50'
  return 'bg-brand/10 text-brand hover:bg-brand/20'
}

function KeyGrid({ rows, mobile }) {
  return (
    <div className={`flex flex-col gap-px bg-gray-200 ${mobile ? 'sm:hidden' : 'hidden sm:flex'}`}>
      {rows.map((row, i) => (
        <div key={i} className="flex gap-px">
          {row.map(({ label, span = 1 }) => (
            <button
              key={label + i}
              onClick={() => rows._onKeyPress?.(label)}
              style={{ flex: span }}
              data-label={label}
              className={`py-1.5 sm:py-3 md:py-4 text-[10px] sm:text-xs font-medium transition-colors ${keyStyle(label)}`}
            >
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

function Keys({ onKeyPress }) {
  function handleClick(e) {
    const label = e.target.closest('button')?.dataset.label
    if (label) onKeyPress?.(label)
  }

  return (
    <div onClick={handleClick}>
      {/* 4-col on mobile */}
      <div className="sm:hidden flex flex-col gap-px bg-gray-200">
        {rows4.map((row, i) => (
          <div key={i} className="flex gap-px">
            {row.map(({ label, span = 1 }) => (
              <button
                key={label + i}
                data-label={label}
                style={{ flex: span }}
                className={`py-2 text-[10px] font-medium transition-colors ${keyStyle(label)}`}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* 6-col on sm+ */}
      <div className="hidden sm:flex flex-col gap-px bg-gray-200">
        {rows6.map((row, i) => (
          <div key={i} className="flex gap-px">
            {row.map(({ label, span = 1 }) => (
              <button
                key={label + i}
                data-label={label}
                style={{ flex: span }}
                className={`py-3 md:py-4 text-xs font-medium transition-colors ${keyStyle(label)}`}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Keys
