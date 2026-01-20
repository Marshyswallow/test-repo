import React from 'react'

function Eventhandle() {
 function moveHandle(){
  alert("mouse move event fired")
 }
  const handleClick = () => {
    console.log(Math.round(Math.random() * 10));
  };

  return (
    <p onMouseMove={moveHandle}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora alias ipsam molestiae at et, cumque quibusdam ratione hic unde quas.
    </p>
  )
}

export default Eventhandle;
