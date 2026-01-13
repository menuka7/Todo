import { createContext, useEffect, useReducer } from "react";
export const TodoContext = createContext();

const getData = () => {
  let res = localStorage.getItem("todo");
  return res ? JSON.parse(res) : [];
};

const initialState = {
  todoItem: getData(),
};
const todoReducer = (state, action) => {
  switch (action.type) {
    case "add": {
      // console.log(action);
      // todo
      // 1. get the data from user
      // 2. find that data exist or not
      // 3.if exist then do nothings
      // 4.is not exist then data to the todoItem
      const isExist = state.todoItem.find((item) => {
        return item.id == action.payload.id;
      });
      if (isExist) {
        return state;
      } else {
        let newTodo = [...state.todoItem, action.payload];
        return {
          todoItem: newTodo,
        };
      }
    }
    case "remove": {
      // todo for remove
      // get Id of that todo
      // then filter out that todo

      let newTodo = state.todoItem.filter((item) => {
        return item.id !== action.payload.id;
      });
      return {
        todoItem: newTodo,
      };
    }
    case "update": {
      // first get and update data
      //  then find that id in the todo , then update that id title

      const newTodo = state.todoItem.map((item) => {
        return item.id == action.payload.id
          ? { ...item, title: action.payload.title }
          : item;
      });

      return {
        todoItem: newTodo,
      };
    }
    case "default": {
      return state;
    }
  }
};
export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(state.todoItem));
  });

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};
