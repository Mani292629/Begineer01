import { useState, FormEvent } from "react";
import ConceptBadge from "../components/common/ConceptBadge";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Contact = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSent(true);
      setSubject("");
      setMessage("");
      setTimeout(() => setIsSent(false), 3000);
    }, 500);
  };

  return (
    <div className="page-layout">
      <div className="container">
        <header className="page-header">
          <div className="flex justify-center mb-md">
            <div className="concept-badge-group">
              <ConceptBadge concept="form" label="Form Handling" />
              <ConceptBadge concept="state" label="State Management" />
            </div>
          </div>
          <h1 className="page-title">Get in Touch</h1>
          <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            A demonstration of advanced form handling, validation, and real-time state updates.
          </p>
        </header>

        <section className="section">
          <div className="card">
            {isSent && (
              <div className="toast mb-md">
                <span>✓</span> Message sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="form">
              <Input
                label="Subject"
                placeholder="What is this about?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />

              <div className="input-group">
                <label className="input-label">Message</label>
                <textarea
                  className="input-field"
                  rows={5}
                  placeholder="Your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  style={{ resize: "vertical" }}
                ></textarea>
              </div>

              <div className="form-actions">
                <Button
                  label="Send Message"
                  type="submit"
                  variant="success"
                  disabled={!subject || !message}
                />
              </div>
            </form>
          </div>
        </section>

        <section className="section">
          <h2 className="section__title">Contact Information</h2>
          <p className="mt-sm">
            For real inquiries, please reach out via our official support channels.
            This page serves as a demonstration of form validation and state-based feedback.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Contact;
