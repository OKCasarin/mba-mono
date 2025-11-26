import styled from "styled-components";

const LanguageSelectorStyled = {
  icon: styled.button({
    color: 'white',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
  }),
  container: styled.div({
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'darkgreen',
    gap: '1px',
  }),
  button: styled.button({
    color: 'white',
    backgroundColor: 'darkgray',
    border: 'none',
    cursor: 'pointer',
    padding: '12px',
  })
}

export default LanguageSelectorStyled;