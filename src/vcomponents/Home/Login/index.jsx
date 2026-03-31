import "./index.css";
import {use, useState} from "react"

const Login = () => {

    const [isLoggedIn, setIsLoggedIn] =useState(true)

    let authButton;

    const renderAuth = ()=>{
        if(isLoggedIn===true){
            authButton = <button className="button">Logout</button>
        }
        else{
            authButton = <button className="button">Login</button>
        }
    }
    return ( <div>
        <h1>Hello</h1>
        <div>
            {isLoggedIn && <button className="button">logout</button>}
    
            {isLoggedIn && <button className="button">login</button>} 
            
        </div>
        <div>
           {authButton}
        </div>
    </div>
    );
};
export default Login;