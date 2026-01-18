import "./App.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";

import RegistrationPage from "./pages/RegistrationPage";
import { ToastContainer } from "react-toastify";
import LoginPage from "./pages/LoginPage";
import "react-toastify/dist/ReactToastify.css";
import Petitioner_Dashboard from "./pages/Petitioner_Dashboard";
import Layout from "./layout/Layout";
import ProtectedLayout from "./layout/ProtectedLayout";
import Petitioner_Commitee_Dashboard from "./pages/Petitioner_Commitee_Dashboard";

function App() {
  

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<Layout />}>
          <Route path="register" element={<RegistrationPage />} />
          <Route path="/" element={<LoginPage />} />
          <Route path="login" element={<LoginPage />} />

          <Route path="protected" element={<ProtectedLayout  allowedRoles={["user"]}/>}>
            <Route path="dashboard" element={<Petitioner_Dashboard />} />
          </Route>

          <Route path="admin" element={<ProtectedLayout allowedRoles={["admin"]}  />}>
            <Route path="dashboard" element={<Petitioner_Commitee_Dashboard />} />
          </Route>


        </Route>
      </>
    )
  );

  return (
    <>
      {/* <Provider store={store}> */}
      <ToastContainer
        theme="dark"
        position="top-right"
        autoClose={3000}
        closeOnClick
        pauseOnHover={false}
      />

      <RouterProvider router={router}></RouterProvider>
      {/* </Provider> */}
    </>
  );
}

export default App;
