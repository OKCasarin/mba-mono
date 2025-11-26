import HomeStyled from "./Home.styles";
import { useTranslationContext } from "../../services/translation/provider/TranslationProvider";
import { Languages } from "../../services/translation/translationService.types";
import { Box } from "../../components/box/Box";
import { Card } from "../../components/card/Card";
import { Dvr, GitHub, LinkedIn, LocalFlorist, Share } from "@mui/icons-material";

const BACKGROUND_URL = 'home-background.jpg';

export function Home() {

  return (
    <HomeStyled.container style={{ backgroundImage: `url(${BACKGROUND_URL})`}}>
      <Box>
        {
          <div>
            <h3>Sobre o projeto</h3>
            <p>Este é um trabalho com fins acadêmicos e não lucrativos. O objetivo do projeto é a comparação de performance entre arquitetura monolítica e distribuída no desenvolvimento web front-end.</p>
            <p>Foram desenvolvidos duas aplicações idênticas, uma em uma base de código única provida por apenas uma máquina, enquanto a outra apresenta bases de código menores providas por máquinas isoladas.  Você pode acessar as duas aplicações nos cards abaixo:</p>
            <HomeStyled.cards>
              <Card title="Monolito">
                <HomeStyled.iconLink href="/test1">
                  <Dvr fontSize="large"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="Distribuído">
                <HomeStyled.iconLink href="/test2">
                  <Share fontSize="large"/>
                </HomeStyled.iconLink>
              </Card>
            </HomeStyled.cards>
            <p>Todo o código fonte das duas aplicações estará disponível diretamente no GitHub do autor.</p>
          </div>
        }
      </Box>
      <Box>
        {
          <div>
            <h3>Sobre o autor</h3>
            <p>Olá, me chamo Otávio Korosi Casarin e trabalho com desenvolvimento de software desde 2022. Sou graduado em bacharel de Engenharia de Computação pela Universidade Federal de Itajubá. Atualmente, trabalho como desenvolvedor de software full-stack na Bees Brasil, braço tecnológico da Ambev, e curso o MBA de Engenharia de Software pela USP Esalq.</p>
            <HomeStyled.cards>
              <Card title="GitHub">
                <HomeStyled.iconLink href="/github">
                  <GitHub fontSize="large"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="Linkedin">
                <HomeStyled.iconLink href="/linkedin">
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
            <p>Foram utilizados dados fornecidos pelo projeto OpenDataBio, um repositório de dados de biodiversidade e ecologia. Você pode saber mais através do site direto do projeto: </p>
            <HomeStyled.cards>
              <Card title="OpenDataBio">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <LocalFlorist fontSize="large"/>
                </HomeStyled.iconLink>
              </Card>
            </HomeStyled.cards>
            <p>Todas as imagens e pacotes utilizados no projeto são de acesso gratuito. Veja a seguir os principais pacotes utilizados:</p>
            <HomeStyled.cards>
              <Card title="React">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <img src="react-icon.png" width="35px" height="35px"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="MUI Material">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <img src="mui-icon.png" width="35px" height="35px"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="Zustand">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <img src="zustand-icon.svg" width="35px" height="35px"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="Styled-components">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <img src="styled-components-icon.svg" width="35px" height="35px"/>
                </HomeStyled.iconLink>
              </Card>
              <Card title="i18Next">
                <HomeStyled.iconLink href="https://opendb.inpa.gov.br/">
                  <img src="i18next-icon.svg" width="35px" height="35px"/>
                </HomeStyled.iconLink>
              </Card>
            </HomeStyled.cards>
          </div>
        }
      </Box>
    </HomeStyled.container>
  );
}