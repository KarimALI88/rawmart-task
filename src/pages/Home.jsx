import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardBody, Typography } from "@material-tailwind/react";
import Swal from "sweetalert2";

const Home = () => {
  const navigate = useNavigate();
  const [hasToken, setHasToken] = useState(Boolean(localStorage.getItem("token")));

  useEffect(() => {
    const onStorage = () => setHasToken(Boolean(localStorage.getItem("token")));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem("token");
    setHasToken(false);
    await Swal.fire({
      icon: "success",
      title: "Logged out",
      text: "You have been logged out successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Card>
          <CardBody className="space-y-5">
            <div>
              <Typography variant="h3" color="blue-gray">
                Todo List
              </Typography>
              <Typography variant="small" className="text-gray-600">
                Frontend-only demo using mock data.
              </Typography>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button color="blue" onClick={() => navigate("/view-tasks")}
                className="w-full sm:w-auto">
                View Tasks
              </Button>
              {!hasToken ? (
                <Button
                  variant="outlined"
                  color="blue"
                  onClick={() => navigate("/login")}
                  className="w-full sm:w-auto"
                >
                  Login
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  color="red"
                  onClick={handleLogout}
                  className="w-full sm:w-auto"
                >
                  Logout
                </Button>
              )}
            </div>

            <Typography variant="small" className="text-gray-500">
              Note: Access to "View Tasks" is protected; login sets a mock token in localStorage.
            </Typography>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default Home;