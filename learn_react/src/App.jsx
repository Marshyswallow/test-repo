import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Todo from "./components/Todo";
import Profile from "./components/Profile";
import ShoppingList from "./components/ShoppingList";

function App() {
  
  // const [count, setCount] = useState(0);

  // const increment=()=>setCount(count+1)
  // const decrement=()=>setCount(count-1)
// const [friend,setFriends]=useState(["harry","nobi","senju"])
// const [movies,setMovies]=useState([
//   {id:1 , title:'spider_man',ratings:3},
//   {id:2, title:'mad-max',ratings:8}
// ])

// function handleClick(){
//   setMovies(movies.map(m=>(m.id===1?{...movies,title:'john wick'}:m)))
// }

// const addNewf=()=>setFriends([...friend,"ankit"])
  return (
    <>

   <ShoppingList/>
    
    </> 
  );
};

export default App;
