import React from 'react'//Hooks, Stateless App
import Title from "../components/Title"
import UnorderedList from '../components/UnorderedList';


function About() {
    return (
    <div>
     <Title name="Node JS Guide" ContactNumber={"9786767656"} CollegeName={"SBSSU,Gurdaspur"} RollNumber={"22303261"} Fees={"38000"}/>
     <UnorderedList item1="Mango" item2="Apple"/>
     <Title name="General"/>
     </div>
    );
}

export default About

// Manufacturing Firm - Screens

//Title
//UL - Unordered List
//Card

//Reusability - Props