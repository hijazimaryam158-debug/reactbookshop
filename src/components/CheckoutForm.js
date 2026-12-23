import { useState } from "react";

function CheckoutForm(props) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");


  const [errors, setErrors] = useState({});

  function handleSubmit(event) {

    event.preventDefault();

   
    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "Please enter your name.";
    }
    if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email.";
    }
    if (address.trim() === "") {
      newErrors.address = "Please enter your address.";
    }

    setErrors(newErrors);

 
    if (Object.keys(newErrors).length === 0) {
      props.onSubmitOrder(name);
      setName("");
      setEmail("");
      setAddress("");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2>Delivery details</h2>

      <label>
        Full name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>

      <label>
        Delivery address
        <textarea
          rows="3"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
        {errors.address && (
          <span className="field-error">{errors.address}</span>
        )}
      </label>

      <button type="submit" className="btn btn-primary">
        Place order
      </button>
    </form>
  );
}

export default CheckoutForm;
