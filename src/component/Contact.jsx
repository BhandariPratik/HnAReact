import React, { useState } from "react";

const Contact = () => {

  const [form,setForm] = useState({
    name:"",
    email:"",
    message:""
  })

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault()
    alert("Message Sent")
  }

  return (
    <section className="contact">

      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          onChange={handleChange}
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
};

export default Contact;