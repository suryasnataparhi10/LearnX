import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPasswordThunk } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, Send, Key, AlertCircle, CheckCircle } from "lucide-react";

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [touched, setTouched] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!regex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (touched) {
      setEmailError(validateEmail(newEmail));
    }
  };

  const handleBlur = () => {
    setTouched(true);
    setEmailError(validateEmail(email));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateEmail(email);
    setEmailError(error);
    setTouched(true);
    
    if (error) return;

    const res = await dispatch(forgotPasswordThunk(email));

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/reset-password", { state: { email } });
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{
      background: "linear-gradient(135deg, #ffffff 0%, #2a5298 50%, #6e7480 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Animated background elements - Blue theme */}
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
      `}</style>

      <div className="container py-2" style={{ maxWidth: "500px" }}>
        <div className="card border-0 shadow-lg" style={{
          borderRadius: "24px",
          background: "white",
          animation: "slideIn 0.5s ease-out",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)"
        }}>
          <div className="card-body p-5">
            {/* Back button */}
            <button
              onClick={() => navigate("/login")}
              className="btn btn-link text-decoration-none p-0 mb-4"
              style={{ color: "#3498db", fontSize: "0.9rem", fontWeight: "500", transition: "all 0.2s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateX(-3px)";
                e.currentTarget.style.color = "#2980b9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateX(0)";
                e.currentTarget.style.color = "#3498db";
              }}
            >
              <ArrowLeft size={18} className="me-1" />
              Back to Login
            </button>

            {/* Icon and Title */}
            <div className="text-center mb-4">
              <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{
                width: "70px",
                height: "70px",
                background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                borderRadius: "50%",
                boxShadow: "0 10px 25px rgba(52, 152, 219, 0.3)",
                animation: "pulse 2s infinite"
              }}>
                <Key size={32} style={{ color: "white" }} />
              </div>
              <h3 className="mb-2" style={{ fontWeight: "700", color: "#2c3e50" }}>
                Forgot Password?
              </h3>
              <p className="text-muted" style={{ fontSize: "0.9rem", color: "#7f8c8d" }}>
                Don't worry! Enter your email and we'll send you a password reset link.
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="alert border-0 mb-4" style={{
                borderRadius: "12px",
                background: "#d5f4e6",
                color: "#27ae60",
                animation: "slideIn 0.3s ease-out",
                borderLeft: "4px solid #27ae60"
              }}>
                <div className="d-flex align-items-center">
                  <CheckCircle size={18} className="me-2" />
                  <span>Reset link sent successfully! Check your email.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email Input */}
              <div className="mb-4">
                <label className="form-label fw-semibold mb-2" style={{ color: "#34495e", fontSize: "0.9rem", fontWeight: "600" }}>
                  Email Address
                </label>
                <div className="position-relative">
                  <Mail size={20} style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: emailError && touched ? "#e74c3c" : "#bdc3c7",
                    transition: "color 0.2s"
                  }} />
                  <input
                    type="email"
                    className={`form-control ${emailError && touched ? 'is-invalid' : ''}`}
                    placeholder="e.g., john@example.com"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={handleBlur}
                    style={{
                      padding: "12px 16px 12px 48px",
                      borderRadius: "12px",
                      border: `2px solid ${emailError && touched ? '#e74c3c' : '#e0e6ed'}`,
                      fontSize: "1rem",
                      transition: "all 0.2s",
                      backgroundColor: "#f8f9fa"
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "#3498db";
                      e.currentTarget.style.backgroundColor = "white";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(52, 152, 219, 0.1)";
                    }}
                    onBlur={(e) => {
                      handleBlur();
                      e.currentTarget.style.borderColor = emailError && touched ? '#e74c3c' : '#e0e6ed';
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                {emailError && touched && (
                  <div className="mt-2 d-flex align-items-center" style={{
                    color: "#e74c3c",
                    fontSize: "0.8rem",
                    animation: "shake 0.3s ease-in-out"
                  }}>
                    <AlertCircle size={14} className="me-1" />
                    <span>{emailError}</span>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn w-100 border-0 mb-3"
                disabled={loading || (touched && emailError)}
                style={{
                  background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                  color: "white",
                  padding: "12px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  opacity: loading || (touched && emailError) ? "0.7" : "1",
                  cursor: loading || (touched && emailError) ? "not-allowed" : "pointer",
                  position: "relative",
                  overflow: "hidden"
                }}
                onMouseEnter={(e) => {
                  if (!loading && !(touched && emailError)) {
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
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} className="me-2" style={{ marginBottom: "3px" }} />
                    Send Reset Link
                  </>
                )}
              </button>

              {/* Additional Info */}
              <div className="text-center mt-4">
                <div style={{
                  padding: "12px",
                  backgroundColor: "#f0f7ff",
                  borderRadius: "10px",
                  border: "1px solid #d6e9ff"
                }}>
                  <p className="mb-0" style={{ fontSize: "0.8rem", color: "#5a6c7e" }}>
                    <small>
                      ✉️ We'll send a password reset link to your email address.
                      <br />
                      The link will expire in <strong style={{ color: "#3498db" }}>10 minutes</strong> for security.
                    </small>
                  </p>
                </div>
              </div>

              {/* Help text */}
              <div className="text-center mt-3">
                <p className="mb-0">
                  <small style={{ color: "#95a5a6" }}>
                    Remember your password?{" "}
                    <a 
                      href="/login" 
                      style={{ color: "#3498db", textDecoration: "none", fontWeight: "500" }}
                      onMouseEnter={(e) => e.currentTarget.style.textDecoration = "underline"}
                      onMouseLeave={(e) => e.currentTarget.style.textDecoration = "none"}
                    >
                      Sign in
                    </a>
                  </small>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}