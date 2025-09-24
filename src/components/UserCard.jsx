import React from 'react'
import './UserCard.css'
const UserCard = ({firstName,lastName,id,email,company}) => {
    const onEdit=(id)=>{

    }
    const onDelete=()=>{
        try {
            
        } catch (error) {
            
        }
    }
  return (
    <>
          
    <div className="user-card">
     <div className='user-card-content'>
        <p><strong>ID:</strong>{id} </p>
        <p><strong>First Name:</strong> {firstName}</p>
        <p><strong>Last Name:</strong> {lastName}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Department:</strong> {company}</p>
      </div>

      <div className="user-card-actions">
        <button className="edit-btn" onClick={() => onEdit(id)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(id)}>Delete</button>
      </div>
    </div>
  
    </>
  )
}

export default UserCard   