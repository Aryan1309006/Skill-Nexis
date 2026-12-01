import { useState } from "react";
import Button from "./Button";

// Reusable Form component with controlled inputs and basic validation
function Form({ onFormSubmit }) {
  // Store input values in React state (controlled components)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Store validation error and success feedback messages
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    // Basic validation checks
    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (trimmedName.length < 2) {
      setErrorMessage("Name must be at least 2 characters long.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    // Valid submission: show success message and notify parent if callback provided
    setSuccessMessage(
      `Thanks, ${trimmedName}! Your details (${trimmedEmail}) were submitted.`
    );

    if (onFormSubmit) {
      onFormSubmit({ name: trimmedName, email: trimmedEmail });
    }

    // Reset form inputs after valid submission
    setName("");
    setEmail("");
  };

  return (
    <form className="practice-form" onSubmit={handleSubmit} noValidate>
      <div className="field-group">
        <label htmlFor="practice-name">Name</label>
        <input
          id="practice-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="field-group">
        <label htmlFor="practice-email">Email</label>
        <input
          id="practice-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      {errorMessage && (
        <p className="status-message error-message" role="alert">
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p className="status-message success-message" role="status">
          {successMessage}
        </p>
      )}

      <Button text="Submit Form" color="blue" variant="solid" type="submit" />
    </form>
  );
}

export default Form;
