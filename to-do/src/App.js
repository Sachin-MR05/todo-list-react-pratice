
import React, { useState } from 'react';
import { Additem } from './additem';
import './App.css';
import Content from './content';

import Footer from './footer';
import Header from './Header';


function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("listItems")) || []);

  function addNewItem(item) {
    const id = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    const newitem = { id, checked: false, item };
    setTasks(prev => [...prev, newitem]);
    localStorage.setItem("listItems", JSON.stringify([...tasks, newitem]));
  }

  function handleChange(id) {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, checked: !task.checked } : task));
    localStorage.setItem("listItems", JSON.stringify(tasks.map(task => task.id === id ? { ...task, checked: !task.checked } : task)));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
    localStorage.setItem("listItems", JSON.stringify(tasks.filter(task => task.id !== id)));
  }

  return (
    <div className="App">
      <Header />
      <Additem onAdd={addNewItem} />
      <Content tasks={tasks} handleChange={handleChange} deleteTask={deleteTask} />
      <Footer />

    </div>
  );
}

export default App;
