/** Checks the contact form and opens the email app. No message is stored. */

function setError(id, message) {
  const node = document.getElementById(id);
  const fieldId = id.replace("error-", "contact-");
  const field = document.getElementById(fieldId);
  if (node) node.textContent = message;
  if (field) {
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }
}

export function initContact(config) {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const emailTo = String((config && config.email) || "").trim();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const honeypot = document.getElementById("contact-company");
    if (honeypot && honeypot.value.trim()) return;

    const name = document.getElementById("contact-name");
    const email = document.getElementById("contact-email");
    const message = document.getElementById("contact-message");
    const status = document.getElementById("contact-status");
    const nameValue = name ? name.value.trim() : "";
    const emailValue = email ? email.value.trim() : "";
    const messageValue = message ? message.value.trim() : "";

    const nameError = nameValue.length < 2 || nameValue.length > 60
      ? "Enter your name (2 to 60 characters)."
      : "";
    const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
      ? ""
      : "Enter a valid email like name@example.com.";
    const messageError = messageValue.length < 10 || messageValue.length > 1000
      ? "Write a message between 10 and 1000 characters."
      : "";

    setError("error-name", nameError);
    setError("error-email", emailError);
    setError("error-message", messageError);

    const firstInvalid = [
      [nameError, name],
      [emailError, email],
      [messageError, message]
    ].find(([error]) => error);
    if (firstInvalid && firstInvalid[1]) {
      firstInvalid[1].focus();
      if (status) status.textContent = "";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTo)) return;
    const body = `Name: ${nameValue}\nEmail: ${emailValue}\n\n${messageValue}`;
    const mailto = `mailto:${emailTo}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (status) {
      status.textContent = `Opening your email app. If nothing happens, write to ${emailTo}.`;
    }
  });
}
