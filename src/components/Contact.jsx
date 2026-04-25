import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxuKs6ZeP7hDKHofP4l-8NGGlI0zYUIEhwH5P2aSwjx9WVkj1X69P-kP3HhC2Dril7--g/exec";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setSuccess(false);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      setSuccess(true);

      setFormData({
        name: "",
        phone: "",
        course: "",
        message: ""
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.log("Form submit error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div>
        <p className="sectionTag">Contact Us</p>
        <h2>Free Demo Lecture Available</h2>
        <p><b>Branches:</b> Colaba | Charni Road</p>
        <p>
          <b>Address:</b> 1B, Goverdhan Bhavan, 3rd Pasta Lane,
          Opp. Bharat Gas, Colaba Market, Mumbai-05
        </p>
        <p><b>Call:</b> 7498678737 / 8452965550</p>
        <p><b>Website:</b> www.orion-academy.com</p>
        <p><b>Instagram:</b> @orionacademy16</p>
        <p><b>Email id:</b> orionacademy1042016@gmail.com</p>
      </div>

      <form className="contactForm" onSubmit={handleSubmit}>
        {success && (
          <p className="successMsg">Enquiry Submitted Successfully ✅</p>
        )}

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Your Phone"
          required
          pattern="[0-9]{10}"
          maxLength="10"
          value={formData.phone}
          onChange={handleChange}
        />

        <select
          name="course"
          required
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">Select Batch</option>
          <option value="School Batch">School Batch</option>
          <option value="Commerce">Commerce</option>
          <option value="Science">Science</option>
          <option value="VCR / Regular Batch">VCR / Regular Batch</option>
        </select>

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Send Message"}
        </button>
      </form>

      <a
        className="whatsapp"
        href="https://wa.me/917498678737"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </section>
  );
}

export default Contact;