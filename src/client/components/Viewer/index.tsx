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
  const { reader, webtoon } = useViewer()

  return (
    <Grid asChild height="100dvh" rows="auto minmax(0, 1fr) auto" style={{ background: 'var(--gray-1)' }}>
      <main ref={reader}>
        <ViewerHeader />
        {webtoon ? <WebtoonTrack /> : <PageTrack />}
        <PageControls>
          <PageOverviewDialog />
        </PageControls>
      </main>
    </Grid>
  )
}
