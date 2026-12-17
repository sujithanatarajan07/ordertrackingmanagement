import { useState, useEffect } from "react";
import axios from "axios";
import { Box, Stepper, Step, StepLabel } from "@mui/material";

const STEPS = ["Confirmed", "Shipped", "Out of Delivery", "Delivered"];

export default function Test() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/").then((res) => setOrders(res.data));
  }, []);

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.some((c) => c.orderID === item.orderID);
      return exists
        ? prev.map((c) => (c.orderID === item.orderID ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((c) => c.orderID !== id));

  const filteredOrders = orders.filter((item) =>
    String(item.orderID || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "blue" }}>Order Tracking</h2>
        <div style={{ background: "#2563eb", color: "#fff", padding: 10 }}>
          Cart Items: {cart.reduce((sum, item) => sum + item.qty, 0)}
        </div>
      </div>

      {cart.length > 0 && (
        <Box sx={{ bgcolor: "#7a6087", p: 2, mb: 3, borderRadius: 2, color: "#fff" }}>
          <h3>Your Cart</h3>
          {cart.map((c) => (
            <div key={c.orderID} style={{ display: "flex", gap: 10, padding: 8 }}>
              <span>
                <strong>{c.productName || `Order #${c.orderID}`}</strong> (Qty: {c.qty})
              </span>
              <button onClick={() => removeFromCart(c.orderID)} style={{ background: "red", color: "#fff" }}>
                Remove
              </button>
            </div>
          ))}
        </Box>
      )}

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter Order ID"
        style={{ padding: 12, width: 300, marginBottom: 20 }}
      />

      {filteredOrders.map((item, idx) => (
        <Box key={item.orderID || idx} sx={{ mb: 3 }}>
          <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
            <h3>Order ID: {item.orderID}</h3>
            <button onClick={() => addToCart(item)} style={{ background: "#16a34a", color: "#fff", padding: 10, borderRadius: 6 }}>
              Add to Cart
            </button>
          </div>

          <p>Location: {item.orderLoc} | Payment: {item.orderPay} | Contact: {item.orderContact}</p>
          <p>Status: <strong>{item.orderPosition}</strong></p>

          <Box sx={{ bgcolor: "gold", p: 3, mt: 2, borderRadius: 2 }}>
            <h4>Tracking Progress</h4>
            <Stepper
              activeStep={STEPS.findIndex((s) => s.toLowerCase() === item.orderPosition?.toLowerCase())}
              alternativeLabel
            >
              {STEPS.map((label) => (
                <Step key={label}><StepLabel>{label}</StepLabel></Step>
              ))}
            </Stepper>
          </Box>
        </Box>
      ))}
    </div>
  );
}



/*import { useState, useEffect } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
function Test() {
  const [orders,setOrders] = useState([]);
  const [search,setSearch] = useState("");
  const [cart,setCart] = useState([]);
useEffect(() => {
    axios.get("http://localhost:5000/")
      .then((res) => {setOrders(res.data);})
  }, []);
  const CartItem = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.orderID === product.orderID);
      if (existingItem) {
        return prevCart.map((item) =>
          item.orderID === product.orderID
            ? { ...item, qty: item.qty + 1 }
            : item
        ); }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };
  const handle = (orderID) => {
    setCart((prevCart) => prevCart.filter((item) => item.orderID !== orderID));
  };
 const filteredValue = orders.filter((item) =>
    String(item.orderID || "").toLowerCase()
      .includes(search.toLowerCase())
  );
  const steps = ["Confirmed",
    "Shipped",
    "Out of Delivery",
    "Delivered"];
  return (
    <div style={{ minHeight: "100vh", padding: "30px", backgroundColor:"white" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "blue" }}>Order Tracking</h2>
        <div style={{ backgroundColor: "#2563eb", color: "white", padding:"10px"}}>
          Cart Items: {cart.reduce((total, item) => total + item.qty, 0)}
        </div></div>
        {cart.length > 0 && (<Box sx={{ backgroundColor:"#7a6087",padding: 2,marginBottom:3,borderRadius: 2}}>
        <h3>Your Cart</h3>{cart.map((cItem) => (
            <div
              key={cItem.orderID}
              style={{display: "flex",alignItems:"center",padding:"8px"}}>
              <span>
                <strong>{cItem.productName ||`Order #${cItem.orderID}`}</strong> (Qty: {cItem.qty})
              </span>
              <button onClick={() => handle(cItem.orderID)}
                style={{backgroundColor:"red",color: "white",padding:"5px",}}>Remove</button> </div>
          ))}</Box> )}
      <input value={search} onChange={(e) => setSearch(e.target.value)}placeholder="Enter Order ID "
    style={{padding:"12px",width: "300px"}}/>
{filteredValue.map((item, index) => (
        <Box key={item.orderID || index}sx={{ backgroundColor:"white"}}>
          <div style={{display: "flex" }}>
            <h3>Order ID: {item.orderID}</h3>
            <button onClick={() =>CartItem(item)}
            style={{backgroundColor: "#16a34a",color:"white",padding:"10px",borderRadius: "6px"}}>Add to Cart</button>
          </div>
          <p>Location: {item.orderLoc}</p>
          <p>Payment Method: {item.orderPay}</p>
          <p>Contact: {item.orderContact}</p>
          <p> Status: <strong>{item.orderPosition}</strong></p>
          <Box
            sx={{ backgroundColor:"gold",padding: 3,marginTop: 2, borderRadius: 2,}}>
            <h4>Tracking Progress</h4>
            <Stepper activeStep={steps.findIndex((s) => s.toLowerCase() === (item.orderPosition || "").toLowerCase() )}alternativeLab>
              {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step> ))}
            </Stepper>
          </Box></Box> ))}
    </div>
  )}
export default Test;
*/