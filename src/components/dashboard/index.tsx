import Sidebar from "../sidebar/index";
import { Outlet } from "react-router-dom";


export function DashboardLayout() {
  return (
    <div className="ironcore-app-shell">
      <Sidebar />
      <Outlet />
    </div>
  );
}