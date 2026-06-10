import { Container,Autocomplete, TextField, IconButton } from '@mui/material';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DeleteIcon  from "@mui/icons-material/Delete";
import AlarmIcon  from "@mui/icons-material/Alarm";
import {deleteuser}   from './Slice/Reduxslice';


export default function User() {
 
   const users= useSelector((state)=>state.userinfo.users);
    console.log(users);

    const dispatch=useDispatch();
    const deleteuserinfo=(index)=>
      dispatch(deleteuser(index))
  
  return (
    <div>
       <Autocomplete options={users || []} getOptionLabel={(option)=>option.name} 
    sx={{ width:"250px", mb:2, padding: 5}}
    renderInput={(params)=> (<TextField {...params} label="Search user" />)}/>
      {users?.map((user,index)=>
      {
        return(
        <div key={index} style={{
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    margin: "15px 0",
   
  }}>
   
    <Container sx={{bgcolor:"yellow", p:2, borderRadius:2}}>
          <h2>name:{user.name}</h2>
          <h2>age:{user.age}</h2>
          <h2>email:{user.email}</h2>
          <h2>contact:{user.contact}</h2>
          <IconButton color="error" aria-label="delete"
          onClick={()=>deleteuserinfo(index)}
          >
            <DeleteIcon/>
            </IconButton>
            <IconButton aria-label="add an alaram">
              <AlarmIcon/>
          </IconButton>
    </Container>
        </div>
        )
      })
      }
    

    </div>
  )
}
