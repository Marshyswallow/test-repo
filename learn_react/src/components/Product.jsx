import React from 'react'

function Product(props) {
  return (
    <div>
      <h2>Product name: {props.name}</h2>
      <h2>Price: {props.price}</h2>
    </div>
  )
}

export default Product