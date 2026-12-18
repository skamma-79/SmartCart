import { Navigate, Outlet, useParams } from "react-router-dom";
import serviceConfig from "../../config/serviceConfig";

function ServiceGuard() {
  const { service } = useParams();

  if (!Object.hasOwn(serviceConfig, service)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ServiceGuard;