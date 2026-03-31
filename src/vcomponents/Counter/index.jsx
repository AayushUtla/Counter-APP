import "./index.css";
import {useState} from 'react';

const Counter = ()=>{
    const [count, setcount]=useState(0);
 const[name,setName]=useState("Ram")

    const onIncrement = () => {
        setcount(prev => prev+1)
    };

    const onDecrement = () => {
        setcount(prev => prev-1)
    };
    const changename = () => {
        setcount("Rahul")
    }

    return(
        <div className="container">
        <h1 className="heading">Counter</h1>
        <p classname="count">{count}</p>
        <button className="button" onClick={onIncrement}>Increase</button>
        <button className="button" onClick={onDecrement}>Decrease</button>
        <button className="button" onClick={changename}>changeName</button>
        </div>
        
    );
};
export default Counter;