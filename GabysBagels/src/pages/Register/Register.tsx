import LayoutWrapper from "../../componentes/Layout/layoutWrapper";
import Login from "./Section/Login";

const Register = () => {
  return (
    <LayoutWrapper>
      <div className="flex items-center justify-center min-h-[70vh] px-4 py-12">
        <Login />
      </div>
    </LayoutWrapper>
  );
};

export default Register;
