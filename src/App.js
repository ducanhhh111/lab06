import React, { useState, useRef } from "react";

function App() {
 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

 
  const emailRef = useRef();


  const [tasks, setTasks] = useState(["Học React", "Viết báo cáo", "Làm demo"]);


  const handleClick = (msg) => {
    alert("Bạn vừa click: " + msg);
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      setIsLoggedIn(true);
    } else {
      alert("Vui lòng nhập đầy đủ Username và Password!");
    }
  };

  
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    alert("Email bạn nhập: " + emailRef.current.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Demo ReactJS - Event, Form, Conditional Render, List & Key</h1>

      {/* 1. Xử lý sự kiện */}
      <section>
        <h2>1. Xử lý sự kiện</h2>
        <button onClick={() => handleClick("Nút đã được nhấn")}>
          Click me
        </button>
      </section>

      {/* 2. Controlled Form */}
      <section>
        <h2>2. Controlled Form (Login)</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </section>

      {/* 3. Uncontrolled Form */}
      <section>
        <h2>3. Uncontrolled Form (Email)</h2>
        <form onSubmit={handleEmailSubmit}>
          <input type="email" placeholder="Nhập email" ref={emailRef} />
          <button type="submit">Submit</button>
        </form>
      </section>

      {/* 4. Render có điều kiện */}
      <section>
        <h2>4. Render có điều kiện</h2>
        {isLoggedIn ? (
          <h3>Xin chào {username}, bạn đã đăng nhập thành công!</h3>
        ) : (
          <h3>Bạn chưa đăng nhập</h3>
        )}
      </section>

      {/* 5. List và Key */}
      <section>
        <h2>5. List & Key</h2>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
