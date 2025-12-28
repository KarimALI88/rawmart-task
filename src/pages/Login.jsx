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
import axios from "@/axios"

const Login = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!values.email?.trim()) nextErrors.email = "Email is required";
    if (!values.password?.trim()) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const simulateLogin = () => {
    const delay = 500 + Math.floor(Math.random() * 500);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const shouldFail = Math.random() < 0.1;
        if (shouldFail) reject(new Error("Invalid credentials (mock error)."));
        else resolve(true);
      }, delay);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await simulateLogin();
      localStorage.setItem("token", "mock-token");
      await Swal.fire({
        icon: "success",
        title: "Logged in",
        text: "You can now access your tasks.",
      });
      navigate("/view-tasks");
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Login failed",
        text: err?.message || "Could not login.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitApi = async (e) => {
    e?.preventDefault?.();
    if (!validate()) return;
    try {
      const response = await axios.post("/login", {
        email: values.email,
        password: values.password,
      })
      if (response.data) {
        console.log("logged in successfully");
        toast.success("logged in successfully")
        localStorage.setItem("token", response.data.token)
      }
    } catch (error) {
      console.error("error in login", error)
      toast.error("there ise error in login")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-md px-4 py-10">
        <Card>
          <CardBody className="space-y-6">
            <div>
              <Typography variant="h4" color="blue-gray">
                Login
              </Typography>
              <Typography variant="small" className="text-gray-600">
                Mock login (no backend).
              </Typography>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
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
                {loading ? "Logging in..." : "Login"}
              </Button>
              <Button
                type="button"
                variant="text"
                fullWidth
                onClick={() => navigate("/registeration")}
                disabled={loading}
              >
                Don't have an account? Register
              </Button>
              <Button
                type="button"
                variant="text"
                fullWidth
                onClick={() => navigate("/")}
                disabled={loading}
              >
                Back to Home
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default Login;