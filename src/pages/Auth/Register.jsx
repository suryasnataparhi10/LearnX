// // Updated pages/Auth/Register.js
// import { useState, useEffect } from "react";
// import { 
//   FiUser, FiMail, FiLock, FiEye, FiEyeOff, 
//   FiUserPlus, FiCheckCircle, FiAlertCircle 
// } from "react-icons/fi";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { clearError, clearSuccess, registerUser } from "../../features/auth/authSlice";

// export default function Register() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { loading, error, success, isAuthenticated } = useSelector((state) => state.auth);
  
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     agreeTerms: false,
//   });
//   const [errors, setErrors] = useState({});

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate("/");
//     }
//   }, [isAuthenticated, navigate]);

//   // Handle successful registration
//   useEffect(() => {
//     if (success) {
//       setTimeout(() => {
//         navigate("/login");
//         dispatch(clearSuccess());
//       }, 1500);
//     }
//   }, [success, navigate, dispatch]);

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
    
//     if (!formData.name) {
//       newErrors.name = "Name is required";
//     } else if (formData.name.length < 3) {
//       newErrors.name = "Name must be at least 3 characters";
//     }
    
//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Email is invalid";
//     }
    
//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }
    
//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = "Please confirm your password";
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//     }
    
//     if (!formData.agreeTerms) {
//       newErrors.agreeTerms = "You must agree to the terms and conditions";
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

//     // Dispatch register action (confirmPassword will be removed in the slice)
//     dispatch(registerUser(formData));
//   };

//   // Password strength indicator
//   const getPasswordStrength = () => {
//     const password = formData.password;
//     if (!password) return 0;
//     let strength = 0;
//     if (password.length >= 6) strength++;
//     if (password.length >= 8) strength++;
//     if (/(?=.*[A-Z])/.test(password)) strength++;
//     if (/(?=.*[0-9])/.test(password)) strength++;
//     if (/(?=.*[!@#$%^&*])/.test(password)) strength++;
//     return strength;
//   };

//   const strength = getPasswordStrength();
//   const strengthText = ["Weak", "Fair", "Good", "Strong", "Very Strong"];
//   const strengthColor = ["danger", "warning", "info", "primary", "success"];

//   return (
//     <div className="container d-flex align-items-center justify-content-center min-vh-100 py-5">
//       <div className="row w-100 justify-content-center">
//         <div className="col-md-8 col-lg-6 col-xl-5">
//           <div className="card-custom p-4 p-md-5">
//             {/* Logo */}
//             <div className="text-center mb-4">
//               <h1 className="display-6 fw-bold text-primary mb-2">SkillExchange</h1>
//               <p className="text-secondary">Create your account to start exchanging skills</p>
//             </div>

//             {/* Success Message */}
//             {success && (
//               <div className="alert alert-success d-flex align-items-center gap-2 mb-3">
//                 <FiCheckCircle />
//                 <span>Registration successful! Redirecting to login...</span>
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="alert alert-danger d-flex align-items-center gap-2 mb-3">
//                 <FiAlertCircle />
//                 <span>{typeof error === 'string' ? error : error.message || "Registration failed. Please try again."}</span>
//               </div>
//             )}

//             {/* Register Form */}
//             <form onSubmit={handleSubmit}>
//               {/* Name Field */}
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label fw-semibold">
//                   Full Name
//                 </label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-transparent">
//                     <FiUser className="text-secondary" />
//                   </span>
//                   <input
//                     type="text"
//                     className={`form-control ${errors.name ? "is-invalid" : ""}`}
//                     id="name"
//                     name="name"
//                     placeholder="Enter your full name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                 </div>
//                 {errors.name && (
//                   <div className="invalid-feedback d-block">{errors.name}</div>
//                 )}
//               </div>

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
//                     placeholder="Create a password"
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
                
//                 {/* Password Strength Indicator */}
//                 {formData.password && !loading && (
//                   <div className="mt-2">
//                     <div className="d-flex justify-content-between mb-1">
//                       <small className="text-secondary">Password strength:</small>
//                       <small className={`text-${strengthColor[strength - 1]}`}>
//                         {strengthText[strength - 1]}
//                       </small>
//                     </div>
//                     <div className="progress" style={{ height: "4px" }}>
//                       <div
//                         className={`progress-bar bg-${strengthColor[strength - 1]}`}
//                         style={{ width: `${(strength / 5) * 100}%` }}
//                       />
//                     </div>
//                   </div>
//                 )}
                
//                 {errors.password && (
//                   <div className="invalid-feedback d-block">{errors.password}</div>
//                 )}
//               </div>

//               {/* Confirm Password Field */}
//               <div className="mb-3">
//                 <label htmlFor="confirmPassword" className="form-label fw-semibold">
//                   Confirm Password
//                 </label>
//                 <div className="input-group">
//                   <span className="input-group-text bg-transparent">
//                     <FiLock className="text-secondary" />
//                   </span>
//                   <input
//                     type={showConfirmPassword ? "text" : "password"}
//                     className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
//                     id="confirmPassword"
//                     name="confirmPassword"
//                     placeholder="Confirm your password"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                   <button
//                     type="button"
//                     className="btn btn-outline-secondary"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     disabled={loading}
//                   >
//                     {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
//                   </button>
//                 </div>
//                 {errors.confirmPassword && (
//                   <div className="invalid-feedback d-block">{errors.confirmPassword}</div>
//                 )}
//               </div>

//               {/* Terms and Conditions */}
//               <div className="mb-4">
//                 <div className="form-check">
//                   <input
//                     type="checkbox"
//                     className={`form-check-input ${errors.agreeTerms ? "is-invalid" : ""}`}
//                     id="agreeTerms"
//                     name="agreeTerms"
//                     checked={formData.agreeTerms}
//                     onChange={handleChange}
//                     disabled={loading}
//                   />
//                   <label className="form-check-label" htmlFor="agreeTerms">
//                     I agree to the{" "}
//                     <Link to="/terms" className="text-primary text-decoration-none">
//                       Terms of Service
//                     </Link>{" "}
//                     and{" "}
//                     <Link to="/privacy" className="text-primary text-decoration-none">
//                       Privacy Policy
//                     </Link>
//                   </label>
//                 </div>
//                 {errors.agreeTerms && (
//                   <div className="invalid-feedback d-block">{errors.agreeTerms}</div>
//                 )}
//               </div>

//               {/* Register Button */}
//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 py-2 mb-3"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <span className="spinner-border spinner-border-sm me-2" role="status" />
//                     Creating Account...
//                   </>
//                 ) : (
//                   <>
//                     <FiUserPlus className="me-2" /> Create Account
//                   </>
//                 )}
//               </button>

//               {/* Login Link */}
//               <div className="text-center">
//                 <p className="text-secondary mb-0">
//                   Already have an account?{" "}
//                   <Link to="/login" className="text-primary text-decoration-none fw-semibold">
//                     Sign In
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






// Updated pages/Auth/Register.js
import { useState, useEffect, useRef } from "react";
import { 
  FiUser, FiMail, FiLock, FiEye, FiEyeOff, 
  FiUserPlus, FiCheckCircle, FiAlertCircle 
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearError, clearSuccess, registerUser } from "../../features/auth/authSlice";

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, success, isAuthenticated } = useSelector((state) => state.auth);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const canvasRef = useRef(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  // Handle successful registration
  useEffect(() => {
    if (success) {
      setTimeout(() => {
        navigate("/login");
        dispatch(clearSuccess());
      }, 1500);
    }
  }, [success, navigate, dispatch]);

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
    
    if (!formData.name) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms and conditions";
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

    dispatch(registerUser(formData));
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*[0-9])/.test(password)) strength++;
    if (/(?=.*[!@#$%^&*])/.test(password)) strength++;
    return strength;
  };

  const strength = getPasswordStrength();
  const strengthText = ["Weak", "Fair", "Good", "Strong", "Very Strong"];
  const strengthColor = ["#e74c3c", "#f39c12", "#3498db", "#2980b9", "#27ae60"];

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
        <div className="col-md-8 col-lg-6 col-xl-5">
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
                <FiUserPlus size={32} style={{ color: "white" }} />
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
                Create your account to start exchanging skills
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="alert border-0 mb-4 d-flex align-items-center gap-2" style={{
                borderRadius: "12px",
                background: "#d5f4e6",
                color: "#27ae60",
                borderLeft: "4px solid #27ae60"
              }}>
                <FiCheckCircle />
                <span>Registration successful! Redirecting to login...</span>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="alert border-0 mb-4 d-flex align-items-center gap-2" style={{
                borderRadius: "12px",
                background: "#fde8e8",
                color: "#e74c3c",
                borderLeft: "4px solid #e74c3c",
                animation: "shake 0.3s ease-in-out"
              }}>
                <FiAlertCircle />
                <span>{typeof error === 'string' ? error : error.message || "Registration failed. Please try again."}</span>
              </div>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold" style={{ color: "#34495e", fontWeight: "600" }}>
                  Full Name
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent" style={{ borderRight: "none" }}>
                    <FiUser className="text-secondary" style={{ color: "#bdc3c7" }} />
                  </span>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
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
                {errors.name && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.name}
                  </div>
                )}
              </div>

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
                    placeholder="Create a password"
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
                
                {/* Password Strength Indicator */}
                {formData.password && !loading && (
                  <div className="mt-2">
                    <div className="d-flex justify-content-between mb-1">
                      <small style={{ color: "#5a6c7e" }}>Password strength:</small>
                      <small style={{ color: strengthColor[strength - 1], fontWeight: "600" }}>
                        {strengthText[strength - 1]}
                      </small>
                    </div>
                    <div className="progress" style={{ height: "6px", borderRadius: "3px", backgroundColor: "#ecf0f1" }}>
                      <div
                        className="progress-bar"
                        style={{ 
                          width: `${(strength / 5) * 100}%`,
                          background: strengthColor[strength - 1],
                          transition: "width 0.3s ease",
                          borderRadius: "3px"
                        }}
                      />
                    </div>
                  </div>
                )}
                
                {errors.password && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label fw-semibold" style={{ color: "#34495e", fontWeight: "600" }}>
                  Confirm Password
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent" style={{ borderRight: "none" }}>
                    <FiLock className="text-secondary" style={{ color: "#bdc3c7" }} />
                  </span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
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
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password && (
                  <div className="mt-2 d-flex align-items-center" style={{ color: "#27ae60", fontSize: "0.8rem" }}>
                    <FiCheckCircle size={14} className="me-1" />
                    <span>Passwords match!</span>
                  </div>
                )}
                {errors.confirmPassword && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.confirmPassword}
                  </div>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className={`form-check-input ${errors.agreeTerms ? "is-invalid" : ""}`}
                    id="agreeTerms"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    disabled={loading}
                    style={{ cursor: "pointer" }}
                  />
                  <label className="form-check-label" htmlFor="agreeTerms" style={{ color: "#5a6c7e" }}>
                    I agree to the{" "}
                    <Link to="/terms" className="text-decoration-none" style={{ color: "#3498db" }}>
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-decoration-none" style={{ color: "#3498db" }}>
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.agreeTerms && (
                  <div className="invalid-feedback d-block" style={{ color: "#e74c3c", fontSize: "0.8rem", marginTop: "5px" }}>
                    {errors.agreeTerms}
                  </div>
                )}
              </div>

              {/* Register Button */}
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    <FiUserPlus className="me-2" /> Create Account
                  </>
                )}
              </button>

              {/* Login Link */}
              <div className="text-center">
                <p className="mb-0" style={{ color: "#95a5a6" }}>
                  Already have an account?{" "}
                  <Link to="/login" className="text-decoration-none fw-semibold" style={{ color: "#3498db" }}>
                    Sign In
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