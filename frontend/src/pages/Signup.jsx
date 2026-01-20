import React from "react";
import { useState } from "react";
const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
  });
 const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);

    if (Number(formData.age < 18)) {
      alert("You must be at least 18 years old to sign up.");
      return;
    }
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    alert("Signup successful!");
    setFormData({
      username: "",
      email: "",
      phone: "",
      age: "",  
      gender: "",
      password: "",
    });

      try {
  const response = await fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error("Server Error:", errText);
    return;
  }

  const data = await response.json();
  console.log("Server Response:", data);
} catch (err) {
  console.error("Network Error:", err);
}
  };
const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    
    });  
  };
  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>Signup</h2>

        <input type="text" name="username" placeholder="Username" required  value={formData.username} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" required value={formData.email} onChange={handleChange} />
        <input type="tel" name="phone" placeholder="Phone Number" required  value={formData.phone} onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" required  value={formData.age} onChange={handleChange} />  

           <select name="gender" value={formData.gender} required onChange={handleChange}>
  <option value="" disabled>Select Gender</option>
  <option value="M">Male</option>
  <option value="F">Female</option>
  <option value="other">Prefer Not to Say</option>
</select>


        <input type="password" name="password" placeholder="Password" required  value={formData.password} onChange={handleChange} />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
