import styled from "styled-components";

const Nav = {
  container: styled.nav({
    backgroundColor: '#3e542a',
    display: 'flex',
    justifyContent: 'space-between',
    padding: '16px 24px'
  }),
  a: styled.a({
    padding: '4px 12px',
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 600,
    borderStyle: 'solid',
    borderWidth: '0px 1px',
    borderColor: 'white',
    '&:hover': {
      backgroundColor: 'olive',
      borderColor: 'olive',
    },
    '&.selected': {
      color: '#92bd55',
      borderColor: '#92bd55'
    }
  })
};

export {
  Nav
}