import { Box } from '@radix-ui/themes'
import ReaderPage from './ReaderPage'
import { useViewer } from './context'

export default function WebtoonTrack() {
  const { track, images, syncScroll } = useViewer()
  return (
    <Box ref={track} data-reader-track position="relative" overflowY="auto" role="region" aria-label="Comic pages" aria-describedby="reader-controls-help" tabIndex={0}
      onScroll={event => syncScroll(event.currentTarget)}>
      {images.map((image, i) => (
        <Box key={i} width="100%" maxWidth={{ initial: '100%', md: '50rem' }} mx="auto"
          minHeight={i === images.length - 1 ? '100%' : undefined}>
          <ReaderPage image={image} number={i + 1} size="webtoon" />
        </Box>
      ))}
    </Box>
  )
}
