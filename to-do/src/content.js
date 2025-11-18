import React, { useState } from 'react'

const Content = ()=>{
    const[tasks,setTasks] = useState(
        [
            {id:1,checked:true,item:"Read tow Books"},
            {id:2,checked:false,item:"Pratice coding"},
            {id:3,checked:false,item:"Update the git hub"}

        ]
    );
    return(
        <>
        <div className='content'>
            <h2>Here is Your daily tasks</h2>
            <h2>My tasks</h2>
            <ul className='tasks'>
                {tasks.map((task) => (
                    <li className= {`task ${task.checked ? 'completed': 'not-completed'}`} key={task.id}>
                        <input type='checkbox' checked={task.checked}>
                        </input>
                        <label>{task.item}</label>

                    </li>
                ))}

            </ul>

        </div>
        </>
    )
}

export default Content
