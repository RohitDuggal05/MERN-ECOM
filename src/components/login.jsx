import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        fetch('https://dummyjson.com/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({

                username: username,
                password: password,
                expiresInMins: 30,
            }),
        })
            .then(res => res.json())
            .then((resp) => {
                console.log("resp=>", resp)
                if (resp.accessToken) {


                    localStorage.setItem("token", resp.accessToken);
                    toast.success("login success")
                    navigate("/home")



                    //REdirection -> navigation -> Private routes (Dashboard, home)
                    // console.log(resp);
                }
                else {
                    alert("Invalid Credentials");
                }
            })

            .catch((err) => {
                alert("login failed", err.message)
            });

    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ width: "350px", borderRadius: "15px" }}>
                <h3 className="text-center mb-4">🛍️ Ecom Login</h3>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">username</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mb-3">
                        Login
                    </button>

                    <div className="text-center">
                        <small className="text-muted">
                            Don’t have an account? <a href="/signup">Sign up</a>
                        </small>
                    </div>
                    <ToastContainer
                        position="top-right"
                        autoClose={3000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="colored"
                    />
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
