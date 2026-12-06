import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import store from "./store/store.js";
import Home from "./components/pages/Home.jsx";
import AllPost from "./components/pages/AllPost.jsx";
import AddPost from "./components/pages/Addpost.jsx";
import EditPost from "./components/pages/EditPost.jsx";
import Post from "./components/pages/post.jsx";
import { AuthLayout, Login, Signup } from "./components/indecs";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "login",
        element: <AuthLayout authentication={false}><Login /></AuthLayout>,
      },
      {
        path: "signup",
        element: <AuthLayout authentication={false}><Signup /></AuthLayout>,
      },
      {
        path: "all-posts",
        element: <AuthLayout><AllPost /></AuthLayout>,
      },
      {
        path: "add-post",
        element: <AuthLayout><AddPost /></AuthLayout>,
      },
      {
        path: "edit-post/:slug",
        element: <AuthLayout><EditPost /></AuthLayout>,
      },
      { path: "post/:slug", element: <Post /> },
      { path: "*", element: <Home /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
