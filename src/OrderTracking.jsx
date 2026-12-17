import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Stepper, Step, StepLabel } from "@mui/material";
function OrderTracking() {
  const [order, setOrder] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios.get("http://localhost:5000/")
    .then((res) => {
    setOrder(res.data);
  });}, []);
  const steps = [
        "Confirmed",
        "Shipped",
        "In Transit",
        "Delivered"
    ];
  const filteredValue = order.filter((item) =>item.orderID.toString().includes(search));
  return (
        <div style={{ minHeight: "100vh",padding: "30px"}}>
           <h2>Order Tracking</h2>
           {/* Search */}
            <input value={search}onChange={(e) => setSearch(e.target.value)}placeholder="Enter Order ID"
            style={{ padding: "12px",width: "300px",marginBottom: "20px" }}/>
            {/* Orders */}
          {filteredValue.map((item, index) => (
            <Box key={index}sx={{backgroundColor: "white",padding: 3, marginBottom: 3, borderRadius: 2,boxShadow: 2}} >
              <h3>Order ID: {item.orderID}</h3>
              <p>Name: {item.orderName}</p>
              <p>Product: {item.orderProductID}</p>
              <img src={item.productImage} alt="Product"
              style={{ width: "150px",height: "150px",objectFit: "cover", borderRadius: "10px", margin: "10px" }}/>
               <p>Status: {item.orderStatus}</p>
               {/* Tracking Stepper */}
                <Box sx={{backgroundColor: "#f5f8ff",padding: 3,marginTop: 2,borderRadius: 2}}>
                  <h3>Tracking Progress</h3>
                  <Stepper activeStep={ steps.findIndex((s) => s.toLowerCase() ===item.orderStatus.toLowerCase())}>
                    {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step>))}
                        </Stepper></Box></Box>))}</div>);}
export default OrderTracking;




/*import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

import {useEffect,useState} from "react"
import axios from "axios"
const OrderTracking=()=> {
    const[order,setorder]=useState([]);
    const[search,setsearch]=useState("")
    useEffect(() => {
    axios.get("http://localhost:5000/")
    .then((res)=>{setorder(res.data)})
},[])
console.log(order)
const steps = [
  'Select master blaster campaign settings',
  'Create an ad group',
  'Create an ad',
];
const posting=()=> {
    axios.post("http://localhost:5000/contact",
        {
            "name":"suji",
            "class":"12"
        }

    )
}
const filteredValue=order.filter((item)=> item.orderID.toString().includes(search))
function HorizontalLinearAlternativeLabelStepper() {
  return (
    <Box sx={{ width: '100%',mb:3,p:3,border:"1px solid",backgroundRadius:2,backgroundColour:"white" }}>
      <Stepper activeStep={1} alternativeLabel sx={{mt: 2,mb: 2,px: 2,"& .MuiStep-root":{ px: 2},
      "& .MuiStepLabel-label": {
                        fontSize: "14px",
                        fontWeight: "bold" },
                        "& .MuiStepIcon-root.Mui-active": {
                        color: "#2196f3" },
                        "& .MuiStepIcon-root.Mui-completed": {
                        color: "#22c55e"
                    }
                }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
 <button onClick={posting} />
  return (
    <>
    <input onChange={(e) => setsearch(e.target.value)}/>
    {
      filteredValue.map((i) => {
        return(
          <>
          <p>{i.orderStatus}</p>
          <HorizontalLinearAlternativeLabelStepper/>
          </>
        )
      })
    }
   </>

  )
}

export default OrderTracking*/