import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${({ theme }: any) => theme.colors.light};
    color: ${({ theme }: any) => theme.colors.text.primary};
    font-size: ${({ theme }: any) => theme.fontSize.base};
    line-height: 1.5;
  }

  a {
    color: ${({ theme }: any) => theme.colors.primary};
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }: any) => theme.colors.secondary};
    }
  }

  button {
    cursor: pointer;
    border: none;
    font-family: inherit;
  }

  input, textarea, select {
    font-family: inherit;
    font-size: inherit;
  }

  table {
    border-collapse: collapse;
    width: 100%;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: ${({ theme }: any) => theme.fontWeight.bold};
    line-height: 1.2;
  }

  h1 {
    font-size: ${({ theme }: any) => theme.fontSize['3xl']};
  }

  h2 {
    font-size: ${({ theme }: any) => theme.fontSize['2xl']};
  }

  h3 {
    font-size: ${({ theme }: any) => theme.fontSize.xl};
  }
`;
