import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import {
  Container,
  TodoList,
  Input,
  Button,
  ListItem,
  Trash,
  Check,
} from "./styles";

function App() {
  const [list, setList] = useState([]);
  const [task, setTask] = useState("");

  function inputMudou(event) {
    setTask(event.target.value);
  }

  function clicouNoBotao() {

    if(task.trim()) {
          setList([...list, { id: uuidv4(), task : task.toUpperCase(), finished: false }]);
          setTask("");
    }

  }

  function finalizarTarefa(id) {
    const newList = list.map((item) =>
      item.id === id ? { ...item, finished: !item.finished } : item
    );

    setList(newList);
  }

  function deletarTarefa(id) {
    const newList = list.filter((item) => item.id !== id);

    setList(newList);
  }

  return (
    <Container>
      <TodoList>
        <Input
          value={task}
          onChange={inputMudou}
          placeholder="O que tenho para fazer..."
          onKeyDown={(e) => e.key === "Enter" && clicouNoBotao()}
        />
        <Button onClick={clicouNoBotao}>Adicionar</Button>

        <ul>
          {list.length > 0 ? (
            list.map((item) => (
              <ListItem $isFinished={item.finished} key={item.id}>
                <Check onClick={() => finalizarTarefa(item.id)} />
                <li>{item.task}</li>
                <Trash onClick={() => deletarTarefa(item.id)} />
              </ListItem>
            ))
          ) : (
            <h3>Não há itens na lista!</h3>
          )}
        </ul>
      </TodoList>
    </Container>
  );
}

export default App;
