import axios from "axios";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import "./Reg.css";

const INITIAL_FORM_DATA = {
  Rollno: "",
  name: "",
  department: "",
  location: "",
  phonenumber: "",
  Gender: "",
  whatsappnumber: "",
};

const Regpage = () => {
  const [data, setData] = useState(INITIAL_FORM_DATA);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setData(INITIAL_FORM_DATA);
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await axios.post("http://localhost:5000/det", data);
      setStatus({
        type: "success",
        message:
          res.data?.message || "Student registration submitted successfully!",
      });
      setData(INITIAL_FORM_DATA);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Could not submit registration. Make sure the backend server is running on port 5000 with a POST /det route.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="reg-page">
      <section className="reg-card">
        <header className="reg-header">
          <div className="reg-badge">Student Portal</div>
          <h1>Student Registration</h1>
          <p>Fill in your details below to complete your registration.</p>
        </header>

        <form className="reg-form" onSubmit={handleSubmit}>
          <div className="reg-grid">
            <div className="reg-field">
              <label htmlFor="Rollno">Student Roll No</label>
              <TextField
                id="Rollno"
                name="Rollno"
                label="Enter your roll number"
                value={data.Rollno}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="name">Student Name</label>
              <TextField
                id="name"
                name="name"
                label="Enter your name"
                value={data.name}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="department">Department</label>
              <TextField
                id="department"
                name="department"
                label="Enter your department"
                value={data.department}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="location">Location</label>
              <TextField
                id="location"
                name="location"
                label="Enter your location"
                value={data.location}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="phonenumber">Phone Number</label>
              <TextField
                id="phonenumber"
                name="phonenumber"
                type="tel"
                label="Enter your phone number"
                value={data.phonenumber}
                onChange={handleChange}
                inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field">
              <label htmlFor="whatsappnumber">WhatsApp Number</label>
              <TextField
                id="whatsappnumber"
                name="whatsappnumber"
                type="tel"
                label="Enter your WhatsApp number"
                value={data.whatsappnumber}
                onChange={handleChange}
                inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }}
                fullWidth
                size="small"
                required
              />
            </div>

            <div className="reg-field reg-field-full">
              <label htmlFor="Gender">Gender</label>
              <TextField
                id="Gender"
                name="Gender"
                select
                label="Select your gender"
                value={data.Gender}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </div>
          </div>

          <div className="reg-actions">
            <button
              type="button"
              className="reg-btn reg-btn-secondary"
              onClick={handleReset}
              disabled={loading}
            >
              Clear
            </button>
            <button
              type="submit"
              className="reg-btn reg-btn-primary"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Register"}
            </button>
          </div>
        </form>

        {status && (
          <div className={`reg-status ${status.type}`} role="status">
            {status.message}
          </div>
        )}
      </section>
    </main>
  );
};

export default Regpage;

/*import React from 'react'
import axios from 'axios'
import{Button} from '@mui/material'
import {useState} from 'react'
const MongoData =()=> {
    const[name,setName]=useState({Name:" ",Email:" ",phone:" ",
    Address:" ",Code:" ",schoolName:" ",BOD:""})
    const handleChange=(e)=> {
        setName({...name,[e.target.name]:e.target.value})
    }
    const addItem=() => {
        axios.post("http://localhost:5000/info",name)
       axios.post("http://localhost:5000/addemail",{ })
        axios.post("http://localhost:5000/addAddress",{  })
        axios.post("http://localhost:5000/addCode",{  })
        axios.post("http://localhost:5000/addschoolName",{  })
        axios.post("http://localhost:5000/addphone",{ })
        axios.post("http://localhost:5000/addBOD",{  })
  return (
    <>
    <div style={{backgroundColor:'whitesmoke'}}/>
    <h1>REGISTER PAGE</h1><br/><br/>
    Name: <input onChange={handleChange} name="Name" /><br/><br/>
    Email: <input onChange={handleChange} name="Email"/><br/><br/>
    Address: <input onChange={handleChange} name="Address"/><br/><br/>
    Code: <input onChange={handleChange} name="Code"/><br/><br/>
    schoolName: <input onChange={handleChange} name="schoolName"/><br/><br/>
    phone: <input onChange={handleChange} name="Phone"/><br/><br/>
    DOB: <input onChange={handleChange} name="DOB"/><br/><br/>
    <Button variant={"outlined"}onClick={addItem}>Register</Button>
    </>
  )
}

export default MongoData*/