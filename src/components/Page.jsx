import { useState } from "react";
export default function Page() {
    const [count ,setCount] = useState(0);
    const changeCount = () =>{
        // console.log("clicked");
        setCount(count+1)
    }
    return(
       <>
            <h1>Welcome to the Website</h1>
            <p>This website tells about basics of react</p>
            <p>Count: {count}</p>
            <button onClick={changeCount}>Click for count</button>
            
       </>
            
       
    )
}