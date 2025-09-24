import axios from 'axios';
import React, { useState } from 'react'

const AddForm = () => {
    const [userForm ,setUserForm]=useState({
        name:"",
        email:"",
        company:""
    })
    const postUser=async(data)=>{
        const userData = {...data,"id":Date.now()}
        try {
            const response =  await axios.post(URL,{
                id:"id",
                "name":userData.name,"email":userData.email,"company":userData.company
            })
        } catch (error) {
            
        }
    }
    const onChangeInput=(e)=>{
      const {name,value}=e.target
      setUserForm(...{[name]:value})
    }

  const onHandleSubmit=(e)=>{
    e.preventDefault();
    postUser(userForm)
  }

 



  return (
    <form className="user-form" onSubmit={onHandleSubmit}>
      <h2>Add New User</h2>
      <input
        type="text"
        placeholder="Full Name"
        name='name'
        value={userForm.name}
        onChange={()=>onChangeInput}
        required
      />
      <input
        type="email"
        placeholder="Email"
        name='email'
        value={userForm.email}
        onChange={()=>onChangeInput}
        required
      />
      <input
        type="text"
        placeholder="Company"
        name='company'
        value={userForm.company}
        onChange={()=>onChangeInput}
        required
      />
      <button type="submit">Add User</button>
    </form>
  );
};


export default AddForm