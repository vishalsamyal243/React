import React from 'react'

// Code Optimization Tips

//1. Props - Objects
//props destructure

function Title({ name, ContactNumber, RollNumber, CollegeName, Fees }) {
    return (
        <div>
            {<h1 style={{ fontSize: 40 }}>{name}</h1> /*Whenever we get a name from the screen , we can pass it into the component over here! */}
            <h1 style={{ fontSize: 20 }}>{ContactNumber}</h1>
            <h1 style={{ fontSize: 20 }}>{RollNumber}</h1>
            <h1 style={{ fontSize: 20 }}>{CollegeName}</h1>
            <h1 style={{ fontSize: 20 }}>{Fees}</h1>
        </div>
    );
}


// function Title(props) {
//    return <h1 style={{fontSize: 80}}>{props.name}</h1> //Whenever we get a name from the screen , we can pass it into the component over here!
// }

export default Title
