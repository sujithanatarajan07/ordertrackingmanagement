import {useState} from "react";
import axios from "axios";
import './Register.css'
import {Button} from "@mui/material";
function Register() {
  const [student, setStudent] = useState();

  const handleChange = (e) => {
    setStudent({...student,[e.target.name]: e.target.value });};
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/Test",
        student
      );

      alert(response.data.message);

      setStudent({
        name: "",
        email: "",
        phone: "",
        department: "",
        password: ""
      });
    } catch (error) {
      alert("Registration Failed!");
      console.log(error);
    }
  };

  return (
    <div className="register-container">
      <h2>Student Registration</h2><br/>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Student Name" value={student.name} onChange={handleChange}required/><br/><br/>
        <input type="email" name="email" placeholder="Email" value={student.email} onChange={handleChange} required/><br/><br/>
        <input type="tel" name="phone"  placeholder="Phone Number"value={student.phone}onChange={handleChange} required/><br/><br/>
        <input type="text" name="department" placeholder="Department" value={student.department} onChange={handleChange}required/><br/><br/>
        <input type="password" name="password"placeholder="password"value={student.password} onChange={handleChange} required /><br/><br/>
        <button type="submit">Register</button>
      </form>
    </div>

  );
}
export default Register;