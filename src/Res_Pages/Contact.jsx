import React, { useState } from "react";
import Profile1 from "./Profile1";

export default function Contact() {

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      message: ""
    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    const { name, value } =
      e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {

      setError(
        "All fields are required"
      );

      return;
    }

    if (
      !formData.email.includes("@")
    ) {

      setError(
        "Enter valid email"
      );

      return;
    }

    setError("");

    alert(
      "Message Sent Successfully"
    );

    setFormData({
      name: "",
      email: "",
      message: ""
    });

  };

  return (

    <div className="page">

      <h1>
        Contact Us
      </h1>

      {
        error &&
        <p className="error">
          {error}
        </p>
      }

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Enter Message"
          value={formData.message}
          onChange={handleChange}
        />

        <Profile1/>

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}

