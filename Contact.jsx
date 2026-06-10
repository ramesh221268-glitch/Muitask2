import React from 'react'
import  { Autocomplete, Container, FilledInput, TextField, Typography } from "@mui/material"
import { red } from '@mui/material/colors'

export default function Contact() {
      const contacts=[
      {label : "ramesh"},
      {label : "rajesh"},
      {label : "mahesh"},
      {label : "gouthm"},
      {label : "rakesh"}];
  return (

    <Container sx={{bgcolor:"tomato",
      ":hover":{bgcolor:"pink"}, color:"blue"}}>
    <Typography variant="h1" component="h5" >
   
      Contact
    </Typography>
     <Autocomplete options={contacts} sx={{width:"250px"}}
    renderInput={(params)=>
      <TextField{...params} label="contact"/>
    }/>
  
    </Container>
  )
}
