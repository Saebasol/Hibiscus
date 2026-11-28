import {
  createContext,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { ImageSize } from './ReaderPage'
import type { ReadingDirection, ViewerProps } from './types'
import { usePageNavigation } from './usePageNavigation'
import { useReaderControls } from './useReaderControls'

type ViewerContextValue = ViewerProps & ReturnType<typeof usePageNavigation> & ReturnType<typeof useReaderControls> & {
  reader: RefObject<HTMLElement | null>
  direction: ReadingDirection
  webtoon: boolean
  imageSize: ImageSize
  overview: boolean
  setControlsMenuOpen: Dispatch<SetStateAction<boolean>>
  setOverview: Dispatch<SetStateAction<boolean>>
  setImageSize: Dispatch<SetStateAction<ImageSize>>
  toggleWebtoon: () => void
  toggleDirection: () => void
  toggleZoom: () => void
}

const ViewerContext = createContext<ViewerContextValue | null>(null)

export function ViewerProvider({ images, mangaId, title, children }: ViewerProps & { children: ReactNode }) {
  const reader = useRef<HTMLElement>(null)
  const [direction, setDirection] = useState<ReadingDirection>('rtl')
  const [webtoon, setWebtoon] = useState(false)
  const [imageSize, setImageSize] = useState<ImageSize>('page')
  const [overview, setOverview] = useState(false)
  const [controlsMenuOpen, setControlsMenuOpen] = useState(false)
  const controls = useReaderControls(reader, overview || controlsMenuOpen)
  const readingDirection = webtoon ? 'ltr' : direction
  const navigation = usePageNavigation(mangaId, images.length, readingDirection, overview, webtoon)

  useLayoutEffect(() => {
    try { setWebtoon(localStorage.getItem('hibiscus.readingMode') === 'webtoon') } catch { /* Storage is optional. */ }
  }, [])

  function toggleWebtoon() {
    setWebtoon(!webtoon)
    try { localStorage.setItem('hibiscus.readingMode', webtoon ? 'horizontal' : 'webtoon') } catch { /* Storage is optional. */ }
  }

  return (
    <ViewerContext.Provider value={{
      images,
      mangaId,
      title,
      reader,
      direction,
      webtoon,
      imageSize,
      overview,
      setOverview,
      setControlsMenuOpen,
      ...controls,
      toggleWebtoon,
      toggleDirection: () => setDirection(dir => dir === 'rtl' ? 'ltr' : 'rtl'),
      toggleZoom: () => setImageSize(size => size === 'zoom' ? 'page' : 'zoom'),
      setImageSize,
      ...navigation,
    }}>
      {children}
    </ViewerContext.Provider>
  )
}

export function useViewer() {
  const context = useContext(ViewerContext)
  if (!context) throw new Error('Viewer context must be used within ViewerProvider')
  return context
}
