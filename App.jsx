//simple hello world prg
/*function App(){
  return(
    <div>
      <h1>Hello world</h1>
    </div>
  );
}
export default App;*/


//using variables
/*function App(){
  const name=["madhu","dharu"];
  return(
    <div>
      <p>Hello {name}</p>
    </div>
  );
}
export default App;*/


//counter
/*import  {useState} from "react";
function App(){
  const[count,setCount]=useState(0);
  return(
    <div>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count+1)}>+</button>
      <button onClick={()=> setCount(count-1)}>_</button>
    </div>
  );
}
export default App;*/

//show or hide text
/*import {useState} from 'react';
function App(){
  const[show,setShow]=useState(true);
  return(
    <div>
      <button onClick={()=> setShow(!show)}>touch</button>
      {(show)&&<h1>HElllo world</h1>}
    </div>
  );
}
export default App;*/

//instant change when you give input
/*import {useState} from 'react';
function App(){
  const[name,setName]=useState("");
  return(
    <div>
      <input     //input -> jsx element
        value={name}
        onChange={(e)=> setName(e.target.value)}
      />
      <h1>you Typed : {name}</h1>
    </div>
  );
}
export default App;*/

//length of string
/*import {useState} from "react";
function App(){
  const[text,setText]=useState(0);
  return(
    <div>
    <textarea onChange={(e) => setText(e.target.value)}/>       //textarea -> jsx element
    <h1>{text.length}</h1>
    </div>
  );
}
export default App;*/

//simple calculator
/*import {useState} from "react";
function App(){
  const[a,setA]=useState(0);
  const[b,setB]=useState(0);
  return(
    <div>
    <input type="number" onChange={(e) => setA(+e.target.value)}/>
    <input type="number" onChange={(e) => setB(+e.target.value)}/>
    <p>Add : {a + b}</p>
    </div>
  );
}
export default App;*/

//appending the given input
/*import {useState} from "react";
function App(){
  const[a,setA]=useState(0);
  const[b,setB]=useState(0);
  return(
    <div>
      <input type="number" onChange={(e)=>setA(e.target.value)}/>
      <input type="number" onChange={(e)=>setB(e.target.value)}/>
      <p>append :{a+b}</p>
    </div>
  );
}
export default App;*/


//dark and light mode
/*import {useState} from "react";
function App(){
  const[dark,setDark]=useState(false);    //dark=false
  return(
    <div style={{
      backgroundColor : dark? "black" : "white",  //bg-color = white
      color : dark? "white" : "black",            //text-color = black
      padding : "200px",
      height : "1000px"
    }}>
      <p>Dark mode or light mode</p>
      <button onClick={()=>setDark(!dark)}>Toggle concept</button>   
    </div>                      //dark=true
  );
}
export default App;*/

//toggle between login and signup
/*import {useState} from "react";
function App(){
  const[login,setLogin]=useState(false);
  return(
    <div>
      <h1>{login? "Signup" : "Login"}</h1>
      <button onClick={()=>setLogin(!login)}>
        {login? "click to Login" : "click to signup"}
      </button>
    </div>
  );
}
export default App;*/

//simple signup page
/*import {useState} from "react";
function App(){
  const[name,setName]=useState("");
  const[pw,setPw]=useState("");
  const[msg,setMsg]=useState("");
  const Signup= () =>{
    if(name===""||pw===""){
      setMsg("Fill the fields");
    }else{
      setMsg("Login successful");
    }
  };
  return(
    <div>
      <input
        type="text"
        placeholder="enter name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        />
      <br />  
      <input
        type="password"
        placeholder="enter strong password"
        value={pw}
        onChange={(e)=>setPw(e.target.value)}
      />
      <br />
      <button onClick={Signup}>Signup</button>
      <h2>{msg}</h2>
    </div>
  );
}
export default App;*/

