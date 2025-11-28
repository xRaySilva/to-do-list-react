import styled from "styled-components";

import { FaRegTrashCan, FaCheck } from "react-icons/fa6";


export const Container = styled.div`

    min-height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 50px;

`
export const TodoList = styled.div`
  
  background-color: white;
  padding: 30px 20px;
  border-radius: 10px;

  ul{
    padding: 0;
    margin-top: 40px;
  }

  h3{
    text-align: center;
  }
  
`;

export const Input = styled.input`

  border: 2px solid gray;
  border-radius: 5px;
  height: 30px;
  margin-right: 20px;
  width: 340px;
  padding-left: 10px;

`;

export const Button = styled.button`

  border: 2px solid transparent;
  border-radius: 5px;
  color: white;
  height: 34px;
  background-color: purple;
  font-size: 17px;
  font-weight: bold;
  width: 150px;
  cursor: pointer;

  &:hover{
    opacity: 0.8;
  }

  &:active{
    background-color: green;
  }

`;

export const ListItem = styled.div`

  border-radius: 5px;
  box-shadow: 1px 4px 10px rgba(0, 0, 0, 0.2);
  height: 60px;
  background: ${props => props.$isFinished ? 'greenyellow' : '#e4e4e4'};
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 0 10px;
  width: 500px;

  li{
    list-style: none;
  }
`;

export const Trash = styled(FaRegTrashCan)`

  cursor: pointer;

  &:hover{
    color: red;
  }
`;

export const Check = styled(FaCheck)`
  cursor: pointer;

  &:hover {
    color: blue;
  }
`;



