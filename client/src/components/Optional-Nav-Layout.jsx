// Author: Shayne Lachapelle
// For pages open to everyone (Contact Us): logged-in users get the usual
// navigation bar and footer, logged-out visitors get the page on its own.
import { Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import NavLayout from "./Nav-Layout.jsx";

export default function OptionalNavLayout() {
  const { user } = useAuth();
  return user ? <NavLayout /> : <Outlet />;
}
