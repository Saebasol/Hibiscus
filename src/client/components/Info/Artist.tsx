import { PersonIcon } from "@radix-ui/react-icons";
import { Flex, Text } from "@radix-ui/themes";
import { Fragment } from "react";
import { filterSearchUrl } from "../../utils/catalog";

const InfoArtist = ({ artist }: { artist: string[] }) => {
  if (!(artist.length === 0))
    return (
      <Flex align="center" gap="2">
        <PersonIcon style={{ flexShrink: 0 }} />
        <Text color="gray" size="1" weight="medium">
          {artist.map((name, index) => (
            <Fragment key={name}>
              {index > 0 && ", "}
              <a href={filterSearchUrl("artist:", name)} style={{ color: "inherit", textDecoration: "none" }}>
                {name}
              </a>
            </Fragment>
          ))}
        </Text>
      </Flex>
    )
}

export default InfoArtist;