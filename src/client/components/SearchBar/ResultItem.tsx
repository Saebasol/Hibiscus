import { Card, Flex, Text } from "@radix-ui/themes"

const SearchResultItem = ({ id, title, artist }: {
  id: number;
  title: string;
  artist: string;
}) => {
  return (
    <Card asChild size="2" style={{ width: "93%" }}>
      <a href={`/viewer/${id}`}>
        <Flex direction="column" width="100%">
          <Text size="2" weight="bold">{title}</Text>
          <Text size="2">{artist}</Text>
        </Flex>
      </a>
    </Card>
  )
}

export default SearchResultItem
