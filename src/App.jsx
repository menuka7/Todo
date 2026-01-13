import React from "react";
import { Route, Routes } from "react-router-dom";
import Todo from "./pages/Todo";
import EditTodo from "./pages/EditTodo";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Todo />} />
        <Route path="/editTodo" element={<EditTodo />} />
      </Routes>
    </div>
  );
}

export default App;