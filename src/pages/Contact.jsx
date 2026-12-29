
import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Aimpon Silai,

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Subject: ${form.subject}
Message: ${form.message}
`;

    window.open(
      `https://wa.me/YOUR_WHATSAPP_NUMBER?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Contact Us</h1>
        <p className="text-muted">
          Connect with Aimpon Silai for orders and enquiries.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-5">
          <div className="p-4 h-100 rounded shadow-sm bg-dark text-white">
            <h3 className="text-warning mb-4">Get In Touch</h3>

            <p> <strong>Business:</strong> Aimpon Silai</p>
            <p> <strong>Email:</strong> your-email@example.com</p>
            <p> <strong>Phone:</strong> +91 XXXXX XXXXX</p>
            <p> <strong>Location:</strong> Madurai, Tamil Nadu</p>

            <hr />

            <h5 className="text-warning">
              Traditional Craft, Timeless Beauty
            </h5>

            <p>
              Explore our handcrafted Panchaloha and brass sculptures.
            </p>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card border-0 shadow-sm p-4">
            <h3 className="fw-bold mb-4">Send Us a Message</h3>

            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                className="form-control mb-3"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                className="form-control mb-3"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <textarea
                className="form-control mb-3"
                name="message"
                rows="5"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button className="btn btn-dark w-100 py-2">
                Send Message via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
