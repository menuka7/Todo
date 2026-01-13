import React, { useContext, useState } from "react";
import { TodoContext } from "../context/TodoProvider";
import { useLocation, useNavigate } from "react-router-dom";

function EditTodo() {
  const { state } = useLocation();
  console.log(state);
  const Navigate = useNavigate();

  const [todo, setTodo] = useState(state.title);
  const { dispatch } = useContext(TodoContext);

  return (
    <div>
      <div className="space-x-3  w-96 m-auto mt-10 ">
        <label htmlFor="">
          Edit Task:
          <br />
          <input
            onChange={(e) => {
              setTodo(e.target.value);
            }}
            value={todo}
            className="border  w-[80%] p-3 rounded-2xl"
            type="text"
            placeholder="Enter todo......"
          />
        </label>

        <button
          onClick={() => {
            dispatch({
              type: "update",
              payload: {
                id: state.id,
                title: todo,
              },
            });

            Navigate("/");
          }}
          className="bg-orange-600 p-3 rounded-2xl text-white"
        >
          Update Task
        </button>
      </div>
    </div>
  );
}

export default EditTodo;
