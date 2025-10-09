"use client"

import { useState } from "react";
import "./App.css";

function App() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\+\d{10,15}$/.test(phone)) {
      alert("Enter a valid phone number with country code (e.g., +911234567890)");
      return;
    }

    if (message.trim() === "") {
      alert("Message cannot be empty!");
      return;
    }

    if (!time) {
      alert("Please select a time!");
      return;
    }

    const now = new Date();
    const [hour, minute] = time.split(":").map(Number);
    const scheduled = new Date();
    scheduled.setHours(hour, minute, 0);

    if (scheduled <= now) {
      alert("Please select a future time!");
      return;
    }

    const data = { phone, message, time };

    try {
      const response = await fetch("http://localhost:5000/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Server response:", result);
      alert(result.message);

      setPhone("");
      setMessage("");
      setTime("");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to schedule message");
    }
  };

  return (
    <div className="container">
      <h1>WhatsApp Text Scheduler</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Phone number (+countrycode)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit">Schedule</button>
      </form>
    </div>
  );
}

export default App;
