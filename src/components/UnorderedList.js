import React from 'react'

function UnorderedList(props) {
  return (
    <div>
      <ul >
        <li style={{fontSize:40, color:"red"}}>{props.item1}</li>
         <li>{props.item2}</li>
          <li>Item3</li>
           <li>Item4</li>
      </ul>
    </div>
  )
}

export default UnorderedList
