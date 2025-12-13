import React, { useState } from 'react'

export const Additem = ({ onAdd }) => {
    const [newItem, setNewItem] = useState('');

    function handleSubmit(e){
        e.preventDefault();
        if(!newItem) return;
        if(typeof onAdd === 'function') onAdd(newItem);
        setNewItem('');
    }

    return (
        <form className='additem' onSubmit={handleSubmit}>
            <input
            type='text'
            className='add-inp'
            autoFocus
            placeholder='Add item here'
            value={newItem}
            onChange={(e)=> setNewItem(e.target.value)}
            required
            />
            <button type='submit' className='addbut' title='Add Item'>Add Item</button>
        </form>
    )
}


