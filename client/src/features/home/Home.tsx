import HomeStyled from "./Home.styles";
import { useTranslationContext } from "../../providers/translation/provider/TranslationProvider";
import { Languages } from "../../providers/translation/service/translationService.types";
import { Box } from "../../components/box/Box";
import { Card } from "../../components/card/Card";
import { Dvr, GitHub, LinkedIn, LocalFlorist, Share } from "@mui/icons-material";
import { useHomeLabels } from "./hooks/homeLabels";
import { Background } from "../../components/background/Background";

export function Home() {
  const {
    projectTitle,
    projectP1,
    projectP2,
    projectP3,
    projectMonolith,
    projectDistributed,
    authorTitle,
    authorP1,
    detailsP1,
    detailsP2,
  } = useHomeLabels();

  return (
    <Background>
      <HomeStyled.container>
        <Box>
          {
            <div>
              <h3>{projectTitle}</h3>
              <p>{projectP1}</p>
              <p>{projectP2}</p>
              <HomeStyled.cards>
                <Card title={projectMonolith}>
                  <HomeStyled.iconLink href="/test1">
                    <Dvr fontSize="large"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title={projectDistributed}>
                  <HomeStyled.iconLink href="/test2">
                    <Share fontSize="large"/>
                  </HomeStyled.iconLink>
                </Card>
              </HomeStyled.cards>
              <p>{projectP3}</p>
            </div>
          }
        </Box>
        <Box>
          {
            <div>
              <h3>{authorTitle}</h3>
              <p>{authorP1}</p>
              <HomeStyled.cards>
                <Card title="GitHub">
                  <HomeStyled.iconLink href="https://github.com/OKCasarin">
                    <GitHub fontSize="large"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title="Linkedin">
                  <HomeStyled.iconLink href="https://www.linkedin.com/in/okcasarin/">
                    <LinkedIn fontSize="large"/>
                  </HomeStyled.iconLink>
                </Card>
              </HomeStyled.cards>
            </div>
          }
        </Box>
        <Box>
          {
            <div>
              <p>{detailsP1}</p>
              <HomeStyled.cards>
                <Card title="OpenDataBio">
                  <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                    <LocalFlorist fontSize="large"/>
                  </HomeStyled.iconLink>
                </Card>
              </HomeStyled.cards>
              <p>{detailsP2}</p>
              <HomeStyled.cards>
                <Card title="React">
                  <HomeStyled.iconLink href="https://react.dev">
                    <img src="react-icon.png" width="35px" height="35px"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title="MUI Material">
                  <HomeStyled.iconLink href="https://mui.com">
                    <img src="mui-icon.png" width="35px" height="35px"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title="Zustand">
                  <HomeStyled.iconLink href="https://zustand-demo.pmnd.rs">
                    <img src="zustand-icon.svg" width="35px" height="35px"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title="Styled-components">
                  <HomeStyled.iconLink href="https://styled-components.com">
                    <img src="styled-components-icon.svg" width="35px" height="35px"/>
                  </HomeStyled.iconLink>
                </Card>
                <Card title="i18Next">
                  <HomeStyled.iconLink href="https://www.i18next.com">
                    <img src="i18next-icon.svg" width="35px" height="35px"/>
                  </HomeStyled.iconLink>
                </Card>
              </HomeStyled.cards>
            </div>
          }
        </Box>
      </HomeStyled.container>
    </Background>
  );
}