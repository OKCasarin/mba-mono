import styled from "styled-components";

const HomeStyled = {
  container: styled.div({
    height: '100%',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  }),
  cards: styled.div({
    display: 'flex',
    gap: '24px',
    justifyContent: 'center',
  }),
  iconLink: styled.a({
    width: '100%',
    textAlign: 'center',
    color: 'white',
  }),
}

export default HomeStyled;