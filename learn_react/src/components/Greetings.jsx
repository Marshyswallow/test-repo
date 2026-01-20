import React from 'react'

function Greetings(props) {
  return props.timeofday === 'morning'
    ? <h1>Good Morning!</h1>
    : <h1>Good Afternoon!</h1>;
}


export default Greetings