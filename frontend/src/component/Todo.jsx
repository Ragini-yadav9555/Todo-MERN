import { Trash, SquarePen } from "lucide-react";
import { useState } from "react";
import styles from "../component/Todo.module.css";
function Todo() {
  const [inpVal, setInpVal] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleOnChange(e) {
    setInpVal(e.target.value);
  }

  function handleOnSubmit(e) {
    e.preventDefault();

    if (inpVal.trim() === "") {
      alert("Empty Task not be added!!!");
      return;
    }
    setTasks([...tasks, inpVal]);
    setInpVal("");
  }

  function handleUpdateTask(index) {
    // const { id } = req.body;
  }

  function handleDeleteTask(index) {
    setTasks(tasks.filter((_, curr) => curr !== index));
  }
  return (
    <>
      <div className={styles.outer}>
        <div className={styles.header}>
          <h1 className={styles.heading}>Task Manager</h1>
          <p className={styles.para}>
            Organize, update, and track your daily tasks
          </p>
        </div>
        <div className={styles.tasks}>
          <form action="" onSubmit={handleOnSubmit}>
            <input
              className={styles.inp}
              type="text"
              placeholder="Enter Your Task..."
              name="task"
              value={inpVal}
              onChange={handleOnChange}
            />
            <button className={styles.addTask} type="submit">
              <span className={styles.add}>+</span>Add
            </button>
          </form>
        </div>
        <div className={styles.allTask}>
          <ul>
            {tasks.map((task, index) => {
              return (
                <li key={index}>
                  {task}{" "}
                  <button
                    className={styles.updateBtn}
                    // onClick={handleUpdateTask}
                  >
                    <SquarePen className={styles.edit} />
                    Edit
                  </button>{" "}
                  <button
                    className={styles.deleteBtn}
                    onClick={handleDeleteTask}
                  >
                    {" "}
                    <Trash className={styles.trash} />
                    Delete
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Todo;
