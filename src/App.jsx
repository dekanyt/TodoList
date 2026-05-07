import { useState } from 'react'
import './App.css'

function App() {

 let [todolist , settodolist] = useState([]);

 

  let saveToDoList = (event)=>{
    let toname = event.target.toname.value;
    if(!todolist.includes(toname)){
    let finaltodolist = [...todolist ,toname];
    settodolist(finaltodolist);
    }
    else{
      alert('alreay exists');
    }
   event.preventDefault();

  }

  let todo = todolist .map((item, index) =>{
    return(
        <Todolistitems  value = {item} key={index} indexnumber={index} todolist ={todolist} settodolist={settodolist}  />
    )
  })

  return (
    <>
      <h1>todo list</h1>
     <form onSubmit={saveToDoList}>
      <input type="text" name='toname' /><button>save</button>
     </form>
     
       <div className="list">
         
       <ul>
       {todo}
       </ul>

       </div>

    </>
  )
}

export default App


function Todolistitems({value,indexnumber,todolist,settodolist}){
 
  let [status, setstatus] =useState(false);

  let deleterow = () =>{
    let finaldata = todolist.filter((v,i)=>i!=indexnumber)
    settodolist(finaldata);
  }
  let checkstatus =()=>{
    setstatus(!status);
  }
  return(
      <li className={(status) ? 'completetodo' : ''} onClick={checkstatus}>{indexnumber+1}  {value }<span onClick={deleterow}>&times;</span></li>
  )
}