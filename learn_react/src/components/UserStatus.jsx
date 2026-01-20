import React from 'react'

function UserStatus(props) {
  if(props.loggedIn==true && props.admin==true){
    return <h1>Welcome admin</h1>;
  }else{
    return <h1>Welcome user</h1>;
  }
}

export default UserStatus