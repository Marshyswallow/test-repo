import React from 'react';

function User({img,name,age,isMarried,hobbies}) {
  return (
    <section style={{ textAlign: 'center' }}>
      <img 
        src={img} 
        alt={name} 
        width="200" 
        style={{ borderRadius: '10px' }} 
      />
      <h1>Name: {name}</h1>
      <h2>Age: {age}</h2>
      <h3>Married: {isMarried ? "Yes" : "No"}</h3>
      <h4>Hobbies: {hobbies.join(', ')}</h4>
    </section>
  );
}

function Props() {
  return (
    <User 
      img="https://i.pinimg.com/736x/87/eb/01/87eb01d7c7761237f06cbcdbbdc10d89.jpg"
      name="Vishal"
      age={20}
      isMarried={false}
      hobbies={['coding', 'reading', 'sleeping']}
    />
  );
}

export default Props;
