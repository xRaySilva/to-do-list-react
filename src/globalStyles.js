import { createGlobalStyle } from "styled-components";

 const GlobalStyle = createGlobalStyle`
    body{
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: none;
        background: #2c2c2cff;

    }

    *{
        font-family: "Roboto", sans-serif;

    }
`;

export default GlobalStyle
