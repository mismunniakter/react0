import React, {useRef} from 'react';
import './App.css'

const App = () => {
    let textChange = useRef("world");


    let changeHandler = () => {
      console.log(textChange.current.innerText="Hello👋");
      
    }
    let secondChangeHandler = () => {
      
       console.log(textChange.current.innerText="World😊");
      
    }


  return (
    <div class="button">
      <h1 ref={textChange } >Hello☺️</h1>
      <button onClick={ changeHandler} >hellow</button>
      <button onClick ={secondChangeHandler} >world</button>
    </div>
  );
};

export default App;
