import { Badge, Flex, Text } from "@radix-ui/themes";
import { filterSearchUrl } from "../../utils/catalog";


const InfoCharacter = ({ character }: { character: string[] }) => {
  if (!(character.length === 0))
    return (
      <Flex direction="column" gap="1">
        <Text size="2" weight="medium">
          Characters
        </Text>
        <Flex gap="1" wrap="wrap" style={{ overflowY: "auto" }}>
          {
            character.map((c, index) => (
              <a key={index} href={filterSearchUrl("character:", c)} style={{ textDecoration: "none" }}>
                <Badge
                  size="1"
                  variant="soft"
                  color="gray"
                  style={{ cursor: "pointer" }}
                >
                  {c}
                </Badge>
              </a>
            ))
          }
        </Flex>
      </Flex>
    )
}
export default InfoCharacter;



