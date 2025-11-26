import styled from "styled-components";

const PathButtonStyled = {
  container: styled.a({
    padding: '4px 12px',
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 600,
    width: '100px',
    textAlign: 'center',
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
}

export default PathButtonStyled;