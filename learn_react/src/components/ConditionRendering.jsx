import React from 'react'

const validPassword=()=><h1>Valid password</h1>
const invalidPassword=()=><h1>Invalid password</h1>



  function Password(isValid){
      if(isValid){
        return <validPassword/>
      }
      return <invalidPassword/>
  }


export default ConditionRendering