import React from 'react'
import './User.css'
function User() {
   
  return (
   <>
  <div class="container" >
    
     <img className='img' src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="" />
      
      <h2 className='name'>Sahal</h2>
       <h3 className='names'>React developer</h3>
       <p className='description'>passionate about building user-<br></br>friendly web applications and<br></br> learning new technologies.</p>
       <button className='button' style={{color:'blue',backgroundColor:'white'}}>Profile</button>
  </div>
   </>

  )
}

export default User