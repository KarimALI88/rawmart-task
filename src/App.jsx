import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import routes from "@/routes/routes";
import { useTranslation } from "react-i18next";

function App() {
  const { i18n } = useTranslation();

  return (
    <div>
      <ToastContainer />
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
    </div>
  );
}

export default App;
