"use client";
import React, { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <h1 className="text-center">Contact Us</h1>
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <h3>Contact Information</h3>
          <ul className="list-unstyled">
            <li>
              <i className="fa fa-envelope"></i> jeetcreation14@gmail.com
            </li>
            <li>
              <i className="fa fa-phone-square"></i> +91 79860-23274
            </li>
            <li>
              <i className="fa fa-pinterest-square"></i> Lollins@pinterest
            </li>
            <li>
              <i className="fa fa-facebook-square"></i>{' '}
              <a href="https://www.facebook.com/DiljeetSingh/">
                facebook.com/lollins/
              </a>
            </li>
          </ul>
        </div>
        <div className="col-md-6">
          <h3>Send us a message</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
