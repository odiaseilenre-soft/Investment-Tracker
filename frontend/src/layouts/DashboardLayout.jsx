import { Outlet } from 'react-router-dom';
import AsideBar from '../components/AsideBar';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      <AsideBar />

      <main className="ml-24 md:ml-64 min-h-screen">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;