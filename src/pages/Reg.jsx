import React, { useState } from "react";
import { Button, Container, Form, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Reg() {
  const navigate = useNavigate();

  const [formdata, SetForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handle = (e) => {
    SetForm({ ...formdata, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newError = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formdata.username) {
      newError.username = "Username is required";
    }

    if (!formdata.email) {
      newError.email = "Email is required";
    } else if (!emailRegex.test(formdata.email)) {
      newError.email = "Invalid email address";
    }

    if (!formdata.password) {
      newError.password = "Password is required";
    } else if (formdata.password.length < 6) {
      newError.password = "Password must be at least 6 characters";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);

    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      SetForm({ username: "", email: "", password: "" });
      navigate("/suc");
    }, 2000);
  };

  return (
    <Container
      className="border p-5 rounded-3 shadow"
      style={{ maxWidth: "400px", marginTop: "40px" }}
    >
      <Form onSubmit={handleSubmit}>
        <h3 className="mb-4 py-2" style={{ color: "blue" }}>
          Registration Form
        </h3>

        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control
            name="username"
            value={formdata.username}
            onChange={handle}
            isInvalid={!!error.username}
          />
          <Form.Control.Feedback type="invalid">
            {error.username}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            name="email"
            value={formdata.email}
            onChange={handle}
            isInvalid={!!error.email}
          />
          <Form.Control.Feedback type="invalid">
            {error.email}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            name="password"
            type="password"
            value={formdata.password}
            onChange={handle}
            isInvalid={!!error.password}
          />
          <Form.Control.Feedback type="invalid">
            {error.password}
          </Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : "Submit"}
        </Button>
      </Form>
    </Container>
  );
}

export default Reg;
