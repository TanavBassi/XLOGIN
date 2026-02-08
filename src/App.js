import React, { useState } from 'react';
import './App.css';

function App() {

   const [message, setMessage] = useState("");


const HandleSubmit =(e)=>{
  e.preventDefault();
  
  if(e.target[0].value === "user" && e.target[1].value === "password"){
  setMessage("Welcome, user!");
  }else{
    setMessage("Invalid username or password");
  }
}
  return (
   <div className='Form'>
     <h1>Login Page</h1>
    <form onSubmit={HandleSubmit}>
      <div>
         <label>Username:</label>
     <input type ="text" placeholder ='username' required />
      </div>
    <div>
       <label>Password:</label>
     <input type ="password" placeholder ='password' required />
    </div>
    
     <button type="submit">Submit</button>

       {message && <p className="message">{message}</p>}
    </form>
   </div>
  );
}

export default App;
