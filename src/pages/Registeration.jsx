import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Button,
  Card,
  CardBody,
  Input,
  Typography,
} from "@material-tailwind/react";
import axios from "@/axios";

const Registeration = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!values.name?.trim()) nextErrors.name = "Name is required";
    if (!values.email?.trim()) nextErrors.email = "Email is required";
    if (!values.password?.trim()) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const simulateRegister = () => {
    const delay = 500 + Math.floor(Math.random() * 500);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const shouldFail = Math.random() < 0.1;
        if (shouldFail) reject(new Error("Registration failed (mock error)."));
        else resolve(true);
      }, delay);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await simulateRegister();
      localStorage.setItem("token", "mock-token");
      await Swal.fire({
        icon: "success",
        title: "Registered",
        text: "Your account has been created. You can now access your tasks.",
      });
      navigate("/view-tasks");
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Registration failed",
        text: err?.message || "Could not register.",
      });
    } finally {
      setLoading(false);
    }
  };

  // in case we have API
  const handleSubmitApi = async (e) => {
    e?.preventDefault?.();
    if (!validate()) return;
    try {
      const response = await axios.post("/register", {
        name: values.name,
        email: values.email,
        password: values.password,
      });
      if (response.data?.token) {
        console.log("registered successfully");
        toast.success("registered successfully");
        localStorage.setItem("token", response.data.token);
        navigate("/view-tasks");
      }
    } catch (error) {
      console.error("error in register", error);
      toast.error("there is error in register");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-md px-4 py-10">
        <Card>
          <CardBody className="space-y-6">
            <div>
              <Typography variant="h4" color="blue-gray">
                Register
              </Typography>
              <Typography variant="small" className="text-gray-600">
                Create a new account (mock).
              </Typography>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <Input
                  label="Name"
                  value={values.name}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, name: e.target.value }))
                  }
                  error={Boolean(errors.name)}
                  disabled={loading}
                />
                {errors.name ? (
                  <p className="text-sm text-red-500">{errors.name}</p>
                ) : null}
              </div>

              <div className="space-y-1">
                <Input
                  type="email"
                  label="Email"
                  value={values.email}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, email: e.target.value }))
                  }
                  error={Boolean(errors.email)}
                  disabled={loading}
                />
                {errors.email ? (
                  <p className="text-sm text-red-500">{errors.email}</p>
                ) : null}
              </div>

              <div className="space-y-1">
                <Input
                  type="password"
                  label="Password"
                  value={values.password}
                  onChange={(e) =>
                    setValues((p) => ({ ...p, password: e.target.value }))
                  }
                  error={Boolean(errors.password)}
                  disabled={loading}
                />
                {errors.password ? (
                  <p className="text-sm text-red-500">{errors.password}</p>
                ) : null}
              </div>

              <Button type="submit" color="blue" fullWidth disabled={loading}>
                {loading ? "Registering..." : "Register"}
              </Button>
              <Button
                type="button"
                variant="text"
                fullWidth
                onClick={() => navigate("/login")}
                disabled={loading}
              >
                Already have an account? Login
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default Registeration;