import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup({ setIsAuthenticated }) {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();

  // Step 1: Generate OTP
  const sendOtp = () => {
    if (fullName && username && mobile && email && password) {
      const newOtp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
      setGeneratedOtp(newOtp);
      setOtpSent(true);
      alert(`Your OTP is: ${newOtp} (Simulated)`); // In real app, send via SMS/Email
    } else {
      alert("Please fill all fields before requesting OTP.");
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (parseInt(otp) === generatedOtp) {
      const newUser = {
        fullName,
        username,
        mobile,
        email,
        password,
      };

      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(newUser));

      setIsAuthenticated(true);
      navigate("/dashboard");
    } else {
      alert("Invalid OTP, please try again.");
    }
  };

  return (
    <div className="container">
      <h2>Sign Up</h2>

      {/* User details form */}
      <form onSubmit={handleVerifyOtp}>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
          pattern="[0-9]{10}"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* OTP Section */}
        {!otpSent ? (
          <button type="button" onClick={sendOtp}>
            Send OTP
          </button>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button type="submit">Verify & Sign Up</button>
          </>
        )}
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
