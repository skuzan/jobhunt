import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SharedLayout from '../pages/SharedLayout';
import Dashboard from '../pages/Dashboard';
import AllJobs from '../pages/AllJobs';
import AddJob from '../pages/AddJob';
import Error from '../pages/Error';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="all-jobs" element={<AllJobs />} />
          <Route path="add-job" element={<AddJob />} />
          <Route path="edit-job/:id" element={<AddJob />} />
        </Route>
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
