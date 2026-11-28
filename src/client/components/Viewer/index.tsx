import './index.css'
import { Grid } from '@radix-ui/themes'
import type { ViewerProps } from './types'
import { ViewerProvider, useViewer } from './context'
import ViewerHeader from './ViewerHeader'
import PageTrack from './PageTrack'
import WebtoonTrack from './WebtoonTrack'
import PageControls from './PageControls'
import PageOverviewDialog from './PageOverviewDialog'

export default function Viewer(props: ViewerProps) {
  return (
    <ViewerProvider {...props}>
      <ViewerContent />
    </ViewerProvider>
  )
}

function ViewerContent() {
  const { reader, webtoon, controlsVisible, controlHandlers, page, images } = useViewer()

  return (
    <Grid asChild height="100dvh" rows="minmax(0, 1fr)" style={{ background: 'var(--gray-1)' }}>
      <main ref={reader} className="reader" data-controls-visible={controlsVisible} {...controlHandlers}>
        <p className="reader-sr-only" id="reader-controls-help">
          Tap the center of the page or press H to toggle reader controls. Move the mouse or press Tab to show them.
        </p>
        <div className="reader-controls reader-controls-header" data-reader-controls inert={!controlsVisible} aria-hidden={!controlsVisible}>
          <ViewerHeader />
        </div>
        {webtoon ? <WebtoonTrack /> : <PageTrack />}
        <div className="reader-controls reader-controls-footer" data-reader-controls inert={!controlsVisible} aria-hidden={!controlsVisible}>
          <PageControls>
            <PageOverviewDialog />
          </PageControls>
        </div>
        <span className="reader-sr-only" role="status">{page === null ? 'Loading pages' : `Page ${page} of ${images.length}`}</span>
      </main>
    </Grid>
  )
}
