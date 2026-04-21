// // Updated pages/Auth/Login.js
// import { useState, useEffect } from "react";
// import { FiMail, FiLock, FiEye, FiEyeOff, FiLogIn } from "react-icons/fi";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { clearError, loginUser } from "../../features/auth/authSlice";

// export default function Login() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
  
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     rememberMe: false,
//   });
//   const [errors, setErrors] = useState({});

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate("/home");
//     }
//   }, [isAuthenticated, navigate]);

//   // Clear error when component unmounts
//   useEffect(() => {
//     return () => {
//       dispatch(clearError());
//     };
//   }, [dispatch]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors({ ...errors, [name]: "" });
//     }
//     if (error) {
//       dispatch(clearError());
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Email is invalid";
//     }
//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     }
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const newErrors = validateForm();
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     dispatch(loginUser(formData));
//   };

//   return (
//     <div className="container d-flex align-items-center justify-content-center min-vh-100 py-5">
//       <div className="row w-100 justify-content-center">
//         <div className="col-md-6 col-lg-5 col-xl-4">
//           <div className="card-custom p-4 p-md-5">
//             {/* Logo */}
//             <div className="text-center mb-4">
//               <h1 className="display-6 fw-bold text-primary mb-2">SkillExchange</h1>
//               <p className="text-secondary">Welcome back! Please login to your account</p>
//             </div>

//             {/* Error Message */}
//             {error && (
//               <div className="alert alert-danger d-flex align-items-center gap-2 mb-3">
//                 <FiMail />
//                 <span>{typeof error === 'string' ? error : error.message || "Invalid email or password"}</span>
//               </div>
//             )}

//             {/* Login Form */}
//             <form onSubmit={handleSubmit}>
//               {/* Email Field */}
//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label fw-semibold">
//                   Email Address
//                 </label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-transparent">
//                     <FiMail className="text-secondary" />
//                   </span>
//                   <input
//                     type="email"
//                     className={`form-control ${errors.email ? "is-invalid" : ""}`}
//                     id="email"
//                     name="email"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                 </div>
//                 {errors.email && (
//                   <div className="invalid-feedback d-block">{errors.email}</div>
//                 )}
//               </div>

//               {/* Password Field */}
//               <div className="mb-3">
//                 <label htmlFor="password" className="form-label fw-semibold">
//                   Password
//                 </label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-transparent">
//                     <FiLock className="text-secondary" />
//                   </span>
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     className={`form-control ${errors.password ? "is-invalid" : ""}`}
//                     id="password"
//                     name="password"
//                     placeholder="Enter your password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     className="btn btn-outline-secondary"
//                     onClick={() => setShowPassword(!showPassword)}
//                     disabled={loading}
//                   >
//                     {showPassword ? <FiEyeOff /> : <FiEye />}
//                   </button>
//                 </div>
//                 {errors.password && (
//                   <div className="invalid-feedback d-block">{errors.password}</div>
//                 )}
//               </div>

//               {/* Remember Me & Forgot Password */}
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <div className="form-check">
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     id="rememberMe"
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                   <label className="form-check-label" htmlFor="rememberMe">
//                     Remember me
//                   </label>
//                 </div>
//                 <Link to="/forgot-password" className="text-primary text-decoration-none">
//                   Forgot Password?
//                 </Link>
//               </div>

//               {/* Login Button */}
//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 py-2 mb-3"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <span className="spinner-border spinner-border-sm me-2" role="status" />
//                     Logging in...
//                   </>
//                 ) : (
//                   <>
//                     <FiLogIn className="me-2" /> Login
//                   </>
//                 )}
//               </button>

//               {/* Register Link */}
//               <div className="text-center">
//                 <p className="text-secondary mb-0">
//                   Don't have an account?{" "}
//                   <Link to="/register" className="text-primary text-decoration-none fw-semibold">
//                     Create Account
//                   </Link>
//                 </p>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// Updated pages/Auth/Login.js
import { useState, useEffect, useRef } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiLogIn } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearError, loginUser } from "../../features/auth/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
  
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const canvasRef = useRef(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate]);

  // Clear error when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Particle animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let smokeParticles = [];
    let magicParticles = [];

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Create particles
    class Particle {
      constructor(x, y, size, speedX, speedY, color, opacity) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color;
        this.opacity = opacity;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        
        if (this.x > canvas.width + 100) this.x = -100;
        if (this.x < -100) this.x = canvas.width + 100;
        if (this.y > canvas.height + 100) this.y = -100;
        if (this.y < -100) this.y = canvas.height + 100;
        
        this.opacity += (Math.random() - 0.5) * 0.01;
        this.opacity = Math.min(0.6, Math.max(0.1, this.opacity));
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    class SmokeParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 30 + 10;
        this.speedY = -Math.random() * 0.5 - 0.3;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.life = 1;
        this.decay = 0.003 + Math.random() * 0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size += 0.3;
        this.life -= this.decay;
        this.opacity = this.life * 0.3;
        return this.life > 0;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.opacity;
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, `rgba(52, 152, 219, ${this.life * 0.3})`);
        gradient.addColorStop(1, `rgba(41, 128, 185, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class MagicParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.color = `hsl(${Math.random() * 60 + 200}, 100%, 60%)`;
        this.life = 1;
        this.decay = 0.01 + Math.random() * 0.02;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.opacity = this.life * 0.8;
        return this.life > 0;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < 80; i++) {
      particles.push(new Particle(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 3 + 1,
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.3,
        `rgba(52, 152, 219, ${Math.random() * 0.3 + 0.1})`,
        Math.random() * 0.5 + 0.2
      ));
    }

    let lastSmokeTime = 0;
    let lastMagicTime = 0;

    const animate = (timestamp) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (timestamp - lastSmokeTime > 300) {
        for (let i = 0; i < 3; i++) {
          smokeParticles.push(new SmokeParticle(
            Math.random() * canvas.width,
            canvas.height + 50
          ));
        }
        lastSmokeTime = timestamp;
      }
      
      if (timestamp - lastMagicTime > 200) {
        for (let i = 0; i < 5; i++) {
          magicParticles.push(new MagicParticle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          ));
        }
        lastMagicTime = timestamp;
      }
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      smokeParticles = smokeParticles.filter(smoke => smoke.update());
      smokeParticles.forEach(smoke => smoke.draw());
      
      magicParticles = magicParticles.filter(magic => magic.update());
      magicParticles.forEach(magic => magic.draw());
      
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    if (error) {
      dispatch(clearError());
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    dispatch(loginUser(formData));
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{
      background: "linear-gradient(135deg, #ffffff 0%, #2a5298 50%, #6e7480 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Animated background elements */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "5%",
        width: "300px",
        height: "300px",
        background: "rgba(52, 152, 219, 0.15)",
        borderRadius: "50%",
        filter: "blur(60px)",
        animation: "float 20s infinite"
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%",
        right: "5%",
        width: "400px",
        height: "400px",
        background: "rgba(41, 128, 185, 0.1)",
        borderRadius: "50%",
        filter: "blur(80px)",
        animation: "float 25s infinite reverse"
      }} />
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: "500px",
        height: "500px",
        background: "rgba(52, 152, 219, 0.08)",
        borderRadius: "50%",
        filter: "blur(100px)",
        transform: "translate(-50%, -50%)"
      }} />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(30px, 30px) rotate(180deg); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.4);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(52, 152, 219, 0);
          }
        }
        @keyframes successBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>

      <div className="row w-100 justify-content-center" style={{ position: "relative", zIndex: 2 }}>
        <div className="col-md-6 col-lg-5 col-xl-4">
          <div className="card-custom p-4 p-md-5" style={{
            borderRadius: "24px",
            background: "white",
            animation: "slideIn 0.5s ease-out",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)"
          }}>
            {/* Logo */}
            <div className="text-center mb-4">
              <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{
                width: "70px",
                height: "70px",
                background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                borderRadius: "50%",
                boxShadow: "0 10px 25px rgba(52, 152, 219, 0.3)",
                animation: "pulse 2s infinite"
              }}>
                <FiLogIn size={32} style={{ color: "white" }} />
              </div>
              <h1 className="display-6 fw-bold mb-2" style={{ 
                background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                SkillExchange
              </h1>
              <p className="text-secondary" style={{ color: "#7f8c8d" }}>
                Welcome back! Please login to your account
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert border-0 mb-4 d-flex align-items-center gap-2" style={{
                borderRadius: "12px",
                background: "#fde8e8",
                color: "#e74c3c",
                borderLeft: "4px solid #e74c3c"
              }}>
                <FiMail />
                <span>{typeof error === 'string' ? error : error.message || "Invalid email or password"}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold" style={{ color: "#34495e", fontWeight: "600" }}>
                  Email Address
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent" style={{ borderRight: "none" }}>
                    <FiMail className="text-secondary" style={{ color: "#bdc3c7" }} />
                  </span>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                    style={{
                      borderLeft: "none",
                      borderRadius: "12px",
                      borderTopLeftRadius: 0,
                      borderBottomLeftRadius: 0,
                      padding: "12px 16px",
                      backgroundColor: "#f8f9fa",
                      transition: "all 0.2s"
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "#3498db";
                      e.currentTarget.style.backgroundColor = "white";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(52, 152, 219, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "#e0e6ed";
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                {errors.email && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Password Field */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-semibold" style={{ color: "#34495e", fontWeight: "600" }}>
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent" style={{ borderRight: "none" }}>
                    <FiLock className="text-secondary" style={{ color: "#bdc3c7" }} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={loading}
                    style={{
                      borderLeft: "none",
                      borderRight: "none",
                      borderRadius: 0,
                      padding: "12px 16px",
                      backgroundColor: "#f8f9fa",
                      transition: "all 0.2s"
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "#3498db";
                      e.currentTarget.style.backgroundColor = "white";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(52, 152, 219, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "#e0e6ed";
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    style={{
                      borderRadius: "12px",
                      borderTopLeftRadius: 0,
                      borderBottomLeftRadius: 0,
                      backgroundColor: "#f8f9fa",
                      borderColor: "#e0e6ed",
                      color: "#bdc3c7",
                      transition: "all 0.2s"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#3498db";
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.color = "#bdc3c7";
                    }}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="rememberMe"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    disabled={loading}
                    style={{ cursor: "pointer" }}
                  />
                  <label className="form-check-label" htmlFor="rememberMe" style={{ color: "#5a6c7e" }}>
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="text-decoration-none" style={{ color: "#3498db", fontWeight: "500" }}>
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="btn w-100 py-2 mb-3 border-0"
                disabled={loading}
                style={{
                  background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                  color: "white",
                  padding: "12px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  opacity: loading ? "0.7" : "1",
                  cursor: loading ? "not-allowed" : "pointer"
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 10px 20px rgba(52, 152, 219, 0.3)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Logging in...
                  </>
                ) : (
                  <>
                    <FiLogIn className="me-2" /> Login
                  </>
                )}
              </button>

              {/* Register Link */}
              <div className="text-center">
                <p className="mb-0" style={{ color: "#95a5a6" }}>
                  Don't have an account?{" "}
                  <Link to="/register" className="text-decoration-none fw-semibold" style={{ color: "#3498db" }}>
                    Create Account
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}