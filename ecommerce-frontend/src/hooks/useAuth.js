import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const isAuthenticated = Boolean(userInfo);
  const isAdmin = userInfo?.role === 'admin';

  return { userInfo, isAuthenticated, isAdmin };
};