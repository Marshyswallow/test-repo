import React from 'react'
import { FaBeer } from "react-icons/fa";

function Iconcomponent() {
  const style = {
    fontSize: "30px",
    color: "gold",
    padding:"10px",
  };

  return (
    <div style={style}>
      <FaBeer /> Iconcomponent
    </div>
  );
}

export default Iconcomponent;
