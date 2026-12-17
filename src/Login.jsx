import{useState,useEffect} from "react"
import axios from "axios"
    const Login =()=>  {
        const[fun,setFun]=useState({
            name:"",
            email:"",
            phone:"",
            department:"",
            password:"",

        });
        const handleChange = (e) => {
    setFun({...fun,[e.target.name]: e.target.value });};
        useEffect(()=>{
            axios.get('http://localhost:5000/Test')
        })
  return (
   <form style={{backgroundcolor:"white"}}>
        <input type="text" name="name" placeholder="Student Name" value={fun.name} onChange={handleChange}required/><br/><br/>
        <input type="email" name="email" placeholder="Email" value={fun.email} onChange={handleChange} required/><br/><br/>
        <input type="tel" name="phone"  placeholder="Phone Number"value={fun.phone}onChange={handleChange} required/><br/><br/>
        <input type="text" name="department" placeholder="Department" value={fun.department} onChange={handleChange}required/><br/><br/>
        <input type="password" name="password"placeholder="password"value={fun.password} onChange={handleChange} required /><br/><br/>
        <button type="submit">Login</button>
      </form>
  )
}

export default Login