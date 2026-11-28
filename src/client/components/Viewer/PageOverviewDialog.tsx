import { developmentThumbnail } from '../../utils/developmentThumbnail'
import { Button, Dialog, Flex, Grid } from '@radix-ui/themes'
import { useViewer } from './context'

export default function PageOverviewDialog() {
  const { images, page, reader, overview, setOverview, goTo } = useViewer()
  return (
    <Dialog.Root open={overview} onOpenChange={setOverview}>
      <Dialog.Trigger><Button variant="soft" color="gray">Pages</Button></Dialog.Trigger>
      <Dialog.Content maxWidth="40rem" container={reader.current}>
        <Flex align="center" justify="between" mb="3">
          <Dialog.Title mb="0">Pages</Dialog.Title>
          <Dialog.Close><Button variant="soft" color="gray">Close</Button></Dialog.Close>
        </Flex>
        <Grid columns="repeat(auto-fill, minmax(4.5rem, 1fr))" gap="2">
          {images.map((image, index) => {
            const number = index + 1
            const selected = page === number
            return (
              <Dialog.Close key={number}>
                <Button variant={selected ? 'solid' : 'soft'} color="gray" style={{ height: 'auto' }}
                  aria-label={`Go to page ${number}`} aria-current={selected ? 'page' : undefined}
                  onClick={() => goTo(number)}>
                  <Flex direction="column" align="center" gap="1" py="1" width="100%">
                    <img loading="lazy" src={developmentThumbnail ?? image.thumbnailUrl ?? image.url} alt=""
                      style={{ width: '100%', height: '5rem', objectFit: 'contain' }} />
                    {number}
                  </Flex>
                </Button>
              </Dialog.Close>
            )
          })}
        </Grid>
      </Dialog.Content>
    </Dialog.Root>
  )
}
