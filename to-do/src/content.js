import React from 'react'
import { RiDeleteBin4Fill } from "react-icons/ri";

const Content = ({ tasks = [], handleChange, deleteTask }) => {
    return (
        <div className='content'>
            <h2>Here is Your daily tasks</h2>
            <h2>My tasks</h2>
            <ul className='tasks'>
                {tasks.map((task) => (
                    <li className={`task ${task.checked ? 'completed': 'not-completed'}`} key={task.id}>
                        <input type='checkbox' checked={task.checked} onChange={() => handleChange(task.id)} />
                        <label>{task.item}</label>
                        <RiDeleteBin4Fill className='delete' tabIndex="0" onClick={() => deleteTask(task.id)} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Content
