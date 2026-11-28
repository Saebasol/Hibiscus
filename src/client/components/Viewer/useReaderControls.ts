import { useCallback, useEffect, useRef, useState, type HTMLAttributes, type RefObject } from 'react'

const IDLE_DELAY = 2500
const CONTROLS = '[data-reader-controls]'
const INTERACTIVE = 'button, a, input, textarea, select, [role=slider], [role=combobox], [contenteditable=true]'

export function useReaderControls(reader: RefObject<HTMLElement | null>, pinned: boolean) {
  const [visible, setVisible] = useState(true)
  const visibleRef = useRef(true)
  const pinnedRef = useRef(pinned)
  const hovering = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const press = useRef<{ x: number; y: number; track: Element } | null>(null)

  const cancelHide = useCallback(() => {
    clearTimeout(timer.current)
    timer.current = undefined
  }, [])

  const focusedControls = useCallback(() => {
    const focused = document.activeElement
    return focused instanceof Element && reader.current?.contains(focused) && Boolean(focused.closest(CONTROLS))
  }, [reader])

  const setVisibility = useCallback((next: boolean) => {
    visibleRef.current = next
    setVisible(next)
  }, [])

  const scheduleHide = useCallback(() => {
    cancelHide()
    timer.current = setTimeout(() => {
      timer.current = undefined
      if (!pinnedRef.current && !hovering.current && !focusedControls()) setVisibility(false)
    }, IDLE_DELAY)
  }, [cancelHide, focusedControls, setVisibility])

  const reveal = useCallback(() => {
    setVisibility(true)
    scheduleHide()
  }, [scheduleHide, setVisibility])

  const toggle = useCallback(() => {
    if (pinnedRef.current || focusedControls()) return
    cancelHide()
    const next = !visibleRef.current
    setVisibility(next)
    if (next) scheduleHide()
  }, [cancelHide, focusedControls, scheduleHide, setVisibility])

  useEffect(() => {
    pinnedRef.current = pinned
    if (pinned) {
      cancelHide()
      setVisibility(true)
    } else scheduleHide()
    return cancelHide
  }, [pinned, cancelHide, scheduleHide, setVisibility])

  useEffect(() => {
    // Reveal before the browser chooses the next Tab stop, including from outside the reader.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target
      if (target instanceof Element && target.closest(INTERACTIVE)) {
        if (event.key === 'Tab') reveal()
        return
      }
      if (event.key.toLowerCase() === 'h' && !event.repeat && !pinnedRef.current
        && target instanceof Element && reader.current?.contains(target)) {
        event.preventDefault()
        toggle()
      } else reveal()
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      cancelHide()
    }
  }, [cancelHide, reader, reveal, toggle])

  const handlers: HTMLAttributes<HTMLElement> = {
    onPointerDownCapture(event) {
      const target = event.target
      const track = target instanceof Element ? target.closest('[data-reader-track]') : null
      press.current = event.isPrimary && event.button === 0 && track && target instanceof Element && !target.closest(INTERACTIVE)
        ? { x: event.clientX, y: event.clientY, track }
        : null
      if (!track) reveal()
    },
    onPointerMoveCapture(event) {
      const start = press.current
      if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) press.current = null
      if (event.pointerType !== 'mouse') return
      hovering.current = event.target instanceof Element && Boolean(event.target.closest(CONTROLS))
      reveal()
    },
    onPointerLeave(event) {
      // Touch pointers leave before the compatibility click; keep that tap candidate.
      if (event.pointerType !== 'mouse') return
      hovering.current = false
      press.current = null
      scheduleHide()
    },
    onPointerCancelCapture() { press.current = null },
    onScrollCapture() { press.current = null },
    onClickCapture(event) {
      const start = press.current
      press.current = null
      if (!start || !(event.target instanceof Element) || event.target.closest(INTERACTIVE)) return
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) return
      const bounds = start.track.getBoundingClientRect()
      const center = (x: number) => x >= bounds.left + bounds.width / 3 && x <= bounds.right - bounds.width / 3
      if (center(start.x) && center(event.clientX)) toggle()
    },
    onFocusCapture: reveal,
    onBlurCapture: scheduleHide,
  }

  return { controlsVisible: visible || pinned, controlHandlers: handlers }
}
