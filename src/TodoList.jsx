import React, { useState } from 'react'

function TodoList() {
    const [task,setTask]=useState('');
    const [todos,setTodos]=useState([]);
    const [index,setIndex]=useState(null);

const addTask=()=>{
    if(task.trim()){
        setTodos([...todos,task]);
        setTask('');
    }
}

const deleteHandler=(ind)=>{
    let updatedTodos=todos.filter((ele,index)=>{
        if(index!=ind) return ele;
    })
    setTodos(updatedTodos);
}

const editHandler=(index)=>{
    setIndex(index);
    setTask(todos[index]);
}

const updateHandler=()=>{
    let update=todos.map((ele,ind)=>ind==index?task:ele)
    setTodos(update);
    setIndex(null);
    setTask('');
}
  return (
    <>
       <nav className="navbar bg-dark d-flex justify-content-around">
         <div className="brand">
            <h3 className='text-danger ms-5'><i>ToDoList</i></h3>
         </div>
         <div className='d-flex '>
            <input style={{width:'400px'}} type="text" value={task} onChange={(e)=>setTask(e.target.value)} className='form-control' placeholder='Enter Your Task' />
            {
                index==null
                ?
                <button className="btn btn-primary" onClick={addTask}>Add</button>
                :
                <button className="btn btn-warning" onClick={updateHandler}>update</button>
            }
         </div>
       </nav>
       {
          todos.map((e,i)=>{
            return(
                <div key={i} className="container bg-success p-2 mt-5 d-flex justify-content-between rounded-1">
                    <div>
                        <h3>{e}</h3>
                    </div>
                    <div>
                        <button className="btn btn-warning" onClick={()=>editHandler(i)}>Edit</button>&nbsp;&nbsp;
                        <button className="btn btn-danger" onClick={()=>deleteHandler(i)}>Delete</button>
                    </div>
                </div>
            )
          })
       }
    </>
  )
}

export default TodoList