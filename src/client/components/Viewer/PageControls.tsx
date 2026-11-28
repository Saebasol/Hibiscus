import type { ReactNode } from 'react'
import { Flex, IconButton, Slider, Text } from '@radix-ui/themes'
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons'
import { useViewer } from './context'

export default function PageControls({ children }: { children: ReactNode }) {
  const { images, page, webtoon, direction, goTo, moveBy } = useViewer()
  const total = images.length
  const readingDirection = webtoon ? 'ltr' : direction
  return (
    <Flex asChild align="center" gap="3" px="4" py="3" style={{ background: 'var(--gray-2)' }}>
      <footer>
        <Flex align="center" gap="2" dir={readingDirection}>
          <IconButton variant="soft" color="gray" aria-label="Previous page" disabled={page === null || page === 1}
            onClick={() => moveBy(-1)}>{readingDirection === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}</IconButton>
          <Text size="2" role="status" dir="ltr">{page ?? '–'} / {total}</Text>
          <IconButton variant="soft" color="gray" aria-label="Next page" disabled={page === null || page === total}
            onClick={() => moveBy(1)}>{readingDirection === 'ltr' ? <ChevronRightIcon /> : <ChevronLeftIcon />}</IconButton>
        </Flex>
        <Slider size="1" min={1} max={Math.max(2, total)} value={[page ?? 1]} dir={readingDirection}
          role="group" aria-label="Go to page" disabled={total === 1 || page === null}
          style={{ flex: 1, minWidth: 0 }} onValueChange={([next]) => goTo(next)} />
        {children}
      </footer>
    </Flex>
  )
}
