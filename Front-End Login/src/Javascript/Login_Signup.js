import React, { useEffect, useRef } from 'react';
import Login from '../Components/Login';
import Register from '../Components/Register';
import Togle from '../Pages/Togle';
import '../Styles/SignUp.css';

function Login_Signup() {
  const containerRef = useRef(null);
  const registerBtnRef = useRef(null);
  const loginBtnRef = useRef(null);

  useEffect(() => {
    const handleRegister = () => {
      if (containerRef.current) {
        containerRef.current.classList.add('active');
      }
    };

    const handleLogin = () => {
      if (containerRef.current) {
        containerRef.current.classList.remove('active');
      }
    };

    const registerBtn = registerBtnRef.current;
    const loginBtn = loginBtnRef.current;

    registerBtn?.addEventListener('click', handleRegister);
    loginBtn?.addEventListener('click', handleLogin);

    return () => {
      registerBtn?.removeEventListener('click', handleRegister);
      loginBtn?.removeEventListener('click', handleLogin);
    };
  }, []);

  return (
    <div className="container" ref={containerRef}>
      <Login />
      <Register />
      <Togle registerBtnRef={registerBtnRef} loginBtnRef={loginBtnRef} />
    </div>
  );
}

export default Login_Signup;
