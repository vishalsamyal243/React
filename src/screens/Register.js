// import React, { useState, useEffect } from "react";
// import "./Register.css"

// function Register() {

//     //Hooks
//     //useState()

//     const [email, setEmail] = useState(); // Hook - manage states
//      const [password, setPassword] = useState();
//      const [age, setAge] = useState(13);

//      //Form, Authentication, API Call, Operation

//     function handleRegister(event){
//         event.preventDefault();// Do not Reload the screen on calling this function
//        console.log("Hello World")
//     }

//     function increaseAge(event) {
//         event.preventDefault();
//         setAge(age + 1);
//     }

//     // console.log(email);
//     // console.log(password);

//  // useEffect - it runs on the screen render

//     useEffect(() => {
//        // setAge(13);
//        console.log("age: ", age);
//     }, [age]); // DEpendency array - We provide this with state variables , or any variables that are changing in nature , hit a re-render



// //   return (
// //     <form>
// //       <input type='email' placeholder='Enter Email'></input>
// //       <button onClick={handleRegister}>Submit</button>
// //     </form>
// //   )
// // }

// // Conditional Rendering

// // let age = 34;
// // let emailId = "Vishal2@gmail.com";

// let data = [
//     {
//         name: "Vishal",
//         email: "vishal@gmail.com",
//         rollNo: "23"
//     },
//     {
//         name: "Yuvraj",
//         email: "yuvraj@gmail.com",
//         rollNo: "24"
//     },
//     {
//         name: "Dheeraj",
//         email: "dheeraj@gmail.com",
//         rollNo: "25"
//     },
//     {
//         name: "Nikhil",
//         email: "nikhil@gmail.com",
//         rollNo: "26"
//     }
// ];

//  return (

//     // If the user is above the age of 18, then only show this form

//     <form>
//         {age > 18 /*&& emailId == "Vishal2@gmail.com"*/ ? (
//         <div>
//             <h1>{age}</h1>

//       <input className="form-input" type='email' placeholder='Enter Email' value={email} onChange={e =>setEmail(e.target.value)}></input>
//         <input className="form-input" type='password' placeholder='Enter Password' value={password} onChange={e => setPassword(e.target.value)}></input>
//       <button onClick={handleRegister}>Submit</button>
//       </div>
//          ) : ( <h1>You are not vishal,niklo!</h1>
//         )} 
//         <button onClick={increaseAge}>Increase</button>
//     </form>
//   );
// }


// export default Register



import React, { useMemo } from 'react'
import react, { useState } from "react";

const expensiveCalculation = (num) => {
    console.log("Calculation...");
    for(let i = 0; i < 1000000000; i++) {
        num += 1;
    }
    return num; // 2-4 second

    // API Call, Calculation
};

function Register() {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);
    const calculation = useMemo(() => expensiveCalculation(count), [count]);

    // Memoization - It is storing this inside a cache

    //todos - Array - map - access every single element and the use it to display a component or a screen

    const increment = () => {
        setCount((c) => c + 1);
    };

    const addTodo = () => {
        setTodos((t) => [...t, "New Todo"]);
    };

    return (
        <div>
            <div>
                <h2>My Todos</h2>
                {todos.map((todo, index) => {
                    return <p key={index}>{todo}</p>
                })}
                <button onClick={addTodo}>Add Todo</button>
            </div>
            <hr />
            <div>
                Count: {count}
                <button onClick={increment}>+</button>
                <h2>Expensive Calculation</h2>
                {calculation}
            </div>
        </div>
    )
}

export default Register
