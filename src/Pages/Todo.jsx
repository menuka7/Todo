import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoProvider";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

function Todo() {
  const [todo, setTodo] = useState("");

  const { state, dispatch } = useContext(TodoContext);

 const Navigate= useNavigate()

  console.log(state);

  const addTodo = () => {
    console.log(todo);

    dispatch({
      type: "add",
      payload: {
        id: uuidv4(),
        title: todo,
      },
    });

    setTodo("");
  };
  return (
    <div className="parent  mt-10 space-y-4  border-2 w-[800px] m-auto p-5 ">
      <div className="space-x-3">
        <label htmlFor="">
          Task:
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
            addTodo();
          }}
          className="bg-orange-600 p-3 rounded-2xl text-white"
        >
          Add Task
        </button>
      </div>

      <div className="task_parent  space-y-4  ">
        {state.todoItem?.length > 0 ? (
          <>
            {state.todoItem?.map((item) => {
              return (
                <div
                  key={item.id}
                  className="border-2  rounded-2xl  flex  p-4  justify-between   items-center "
                >
                  <h1 className="font-serif text-2xl"> {item.title} </h1>
                  <div className="space-x-3">
                    <button 

                    onClick={()=>{
                      dispatch({
                        type:"remove",
                        payload:{
                          id:item.id
                        }
                      })
                    }}
                    
                    
                    className="bg-orange-600 p-2 text-white  rounded-2xl">
                      Delete
                    </button>
                    <button

                    onClick={()=>{
                      Navigate("/editTodo",{state:item})
                    }}
                    
                    
                    className="bg-orange-600 p-2 text-white  rounded-2xl">
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <div>
            <h1> there no todo to show! </h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default Todo;
