import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PublicRoute = ({ children }) => {
  const token = useSelector((state) => state.auth.accessToken); // make sure key matches your slice
  return !token ? children : <Navigate to="/home" replace />;
};

export default PublicRoute;
