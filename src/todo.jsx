import { useState } from "react";
import {v4 as uuidv4} from "uuid";

export default function Todo(){
    let [todo,settodo]= useState([{task:"eat",id:uuidv4()}])
    let [newtodo,setnewtodo]=useState("")

     const newval = () => {
        settodo((prevtodos)=>{
            return [...prevtodos,{task:newtodo,id:uuidv4()}]
        });
        setnewtodo("");
  };


    let update=(e)=>{
        setnewtodo(e.target.value)
    }

    let deletetodo=(id)=>{
        settodo((prevtodos)=>{
            return prevtodos.filter((todo)=>todo.id!=id)
        })
    }

    let uppercase=()=>{
        settodo((prevtodos)=>(
            prevtodos.map((todo)=>{
                return{
                    ...todo,
                    task:todo.task.toUpperCase()
                }
            })
        ))
        }
    

    return(
        <div>
            <textarea placeholder="add your task" value={newtodo} rows={1} onChange={update}></textarea>
            <br/>
            <button onClick={newval}>Add task</button>
            <br></br>
            <br></br>
            <p>Todays Todo task</p>
            <ul style={{ listStylePosition: "inside", paddingLeft: "0" }}>
                {
                    todo.map((todo)=>(
                        <li key={todo.id}>
                            <span style={{ fontWeight: "bold", color: "blue" }}>
                                {todo.task}
                            </span>
                            &nbsp;
                            <button onClick={()=>deletetodo(todo.id)}>delete</button>
                        </li>
                    ))
                }
                <br></br>
                <button onClick={uppercase}>uppercase All</button>
            </ul>
        </div>
    )
}