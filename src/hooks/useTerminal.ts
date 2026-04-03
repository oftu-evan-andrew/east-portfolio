import { useCallback, useReducer, useRef } from 'react';
import { buildHomeOutput, executeCommand, KNOWN_COMMANDS } from '../data/commands';
import type { HistoryEntry, OutputLine, PageKey, TerminalState } from '../types';

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'SET_INPUT'; value: string }
  | { type: 'SUBMIT_COMMAND'; entry: HistoryEntry; newPage?: PageKey }
  | { type: 'CLEAR' }
  | { type: 'HISTORY_UP' }
  | { type: 'HISTORY_DOWN' }
  | { type: 'SET_TYPING'; value: boolean }
  | { type: 'SET_SUGGESTION'; value: string }
  | { type: 'INJECT_OUTPUT'; lines: OutputLine[] }

// ─── Initial state ────────────────────────────────────────────────────────────

function makeId() { return `entry-${Date.now()}-${Math.random()}` }

const homeOutput = buildHomeOutput()

const initialState: TerminalState = {
  history: [{
    id: makeId(),
    command: '',
    output: homeOutput,
    timestamp: new Date(),
  }],
  inputValue: '',
  currentPage: 'home',
  isTyping: false,
  commandHistory: [],
  historyIndex: -1,
  suggestion: '',
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: TerminalState, action: Action): TerminalState {
  switch (action.type) {
    case 'SET_INPUT': {
      const v = action.value
      const match = KNOWN_COMMANDS.find(c => c.startsWith(v) && c !== v)
      return {
        ...state,
        inputValue: v,
        historyIndex: -1,
        suggestion: v && match ? match.slice(v.length) : '',
      }
    }

    case 'SUBMIT_COMMAND': {
      const cleared = action.entry.output.length === 0 && !action.newPage
      const newHist = cleared
        ? []
        : [...state.history, action.entry]
      const cmdHist = action.entry.command
        ? [action.entry.command, ...state.commandHistory].slice(0, 100)
        : state.commandHistory

      return {
        ...state,
        history: newHist,
        inputValue: '',
        suggestion: '',
        historyIndex: -1,
        commandHistory: cmdHist,
        currentPage: action.newPage ?? state.currentPage,
      }
    }

    case 'CLEAR':
      return { ...state, history: [], inputValue: '', suggestion: '' }

    case 'HISTORY_UP': {
      const nextIdx = Math.min(state.historyIndex + 1, state.commandHistory.length - 1)
      return {
        ...state,
        historyIndex: nextIdx,
        inputValue: state.commandHistory[nextIdx] ?? state.inputValue,
        suggestion: '',
      }
    }

    case 'HISTORY_DOWN': {
      const nextIdx = Math.max(state.historyIndex - 1, -1)
      return {
        ...state,
        historyIndex: nextIdx,
        inputValue: nextIdx === -1 ? '' : (state.commandHistory[nextIdx] ?? ''),
        suggestion: '',
      }
    }

    case 'SET_TYPING':
      return { ...state, isTyping: action.value }

    case 'SET_SUGGESTION':
      return { ...state, suggestion: action.value }

    case 'INJECT_OUTPUT':
      return {
        ...state,
        history: [...state.history, {
          id: makeId(),
          command: '',
          output: action.lines,
          timestamp: new Date(),
        }],
      }

    default:
      return state
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTerminal() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const inputRef = useRef<HTMLInputElement>(null)

  const focusInput = useCallback(() => {
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 0)
  }, [])

  const setInput = useCallback((value: string) => {
    dispatch({ type: 'SET_INPUT', value })
  }, [])

  const submitCommand = useCallback((raw: string) => {
    const result = executeCommand(raw)

    if (result.shouldClear) {
      dispatch({ type: 'CLEAR' })
      return
    }

    const entry: HistoryEntry = {
      id: makeId(),
      command: raw.trim(),
      output: result.output,
      timestamp: new Date(),
    }

    dispatch({ type: 'SUBMIT_COMMAND', entry, newPage: result.newPage })
    focusInput()
  }, [focusInput])

  /** Called by NavBar clicks — animates the command being typed then submits */
  const simulateCommand = useCallback((cmd: string) => {
    let i = 0
    dispatch({ type: 'SET_INPUT', value: '' })
    dispatch({ type: 'SET_TYPING', value: true })
    focusInput()

    const interval = setInterval(() => {
      i++
      dispatch({ type: 'SET_INPUT', value: cmd.slice(0, i) })
      if (i >= cmd.length) {
        clearInterval(interval)
        setTimeout(() => {
          dispatch({ type: 'SET_TYPING', value: false })
          submitCommand(cmd)
        }, 300)
      }
    }, 60)
  }, [focusInput, submitCommand])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (state.isTyping) { e.preventDefault(); return }

    switch (e.key) {
      case 'Enter':
        submitCommand(state.inputValue)
        break
      case 'ArrowUp':
        e.preventDefault()
        dispatch({ type: 'HISTORY_UP' })
        break
      case 'ArrowDown':
        e.preventDefault()
        dispatch({ type: 'HISTORY_DOWN' })
        break
      case 'Tab':
        e.preventDefault()
        if (state.suggestion) {
          dispatch({ type: 'SET_INPUT', value: state.inputValue + state.suggestion })
        }
        break
    }
  }, [state.isTyping, state.inputValue, state.suggestion, submitCommand])

  return {
    state,
    inputRef,
    setInput,
    submitCommand,
    simulateCommand,
    handleKeyDown,
    focusInput,
  }
}