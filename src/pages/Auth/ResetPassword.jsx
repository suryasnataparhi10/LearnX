import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetPasswordThunk } from "../../features/auth/authSlice";
import { useParams, useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff, CheckCircle, AlertCircle, ArrowLeft, Shield } from "lucide-react";

export default function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useParams();

  const { loading, success, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState({
    newPassword: false,
    confirmPassword: false,
  });

  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    message: "",
    color: "",
  });

  const validatePassword = (password) => {
    let score = 0;
    let message = "";
    let color = "";

    if (password.length >= 8) score++;
    if (password.match(/[a-z]/)) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[^a-zA-Z0-9]/)) score++;

    if (score <= 2) {
      message = "Weak password";
      color = "#e74c3c";
    } else if (score <= 4) {
      message = "Medium password";
      color = "#f39c12";
    } else {
      message = "Strong password";
      color = "#27ae60";
    }

    return { score, message, color };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "newPassword") {
      setPasswordStrength(validatePassword(value));
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  const getPasswordError = () => {
    if (!touched.newPassword) return "";
    if (!form.newPassword) return "Password is required";
    if (form.newPassword.length < 8) return "Password must be at least 8 characters";
    return "";
  };

  const getConfirmPasswordError = () => {
    if (!touched.confirmPassword) return "";
    if (!form.confirmPassword) return "Please confirm your password";
    if (form.newPassword !== form.confirmPassword) return "Passwords do not match";
    return "";
  };

  const isFormValid = () => {
    return (
      form.newPassword &&
      form.confirmPassword &&
      form.newPassword.length >= 8 &&
      form.newPassword === form.confirmPassword &&
      !loading
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      newPassword: true,
      confirmPassword: true,
    });

    if (form.newPassword !== form.confirmPassword) {
      return;
    }

    if (form.newPassword.length < 8) {
      return;
    }

    const res = await dispatch(
      resetPasswordThunk({
        token,
        newPassword: form.newPassword,
      })
    );

    if (res.meta.requestStatus === "fulfilled") {
      setTimeout(() => navigate("/login"), 2000);
    }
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

      <div className="container py-5" style={{ maxWidth: "500px" }}>
        <div className="card border-0 shadow-lg" style={{
          borderRadius: "24px",
          background: "white",
          animation: "slideIn 0.5s ease-out",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)"
        }}>
          <div className="card-body p-5">
            {/* Back button */}
            <button
              onClick={() => navigate("/forgot-password")}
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
              Back to Forgot Password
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
                <Lock size={32} style={{ color: "white" }} />
              </div>
              <h3 className="mb-2" style={{ fontWeight: "700", color: "#2c3e50" }}>
                Create New Password
              </h3>
              <p className="text-muted" style={{ fontSize: "0.9rem", color: "#7f8c8d" }}>
                Please enter your new password below
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="alert border-0 mb-4" style={{
                borderRadius: "12px",
                background: "#d5f4e6",
                color: "#27ae60",
                animation: "successBounce 0.5s ease-out",
                borderLeft: "4px solid #27ae60"
              }}>
                <div className="d-flex align-items-center">
                  <CheckCircle size={18} className="me-2" />
                  <span>Password reset successful! 🎉 Redirecting to login...</span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="alert border-0 mb-4" style={{
                borderRadius: "12px",
                background: "#fde8e8",
                color: "#e74c3c",
                animation: "shake 0.3s ease-in-out",
                borderLeft: "4px solid #e74c3c"
              }}>
                <div className="d-flex align-items-center">
                  <AlertCircle size={18} className="me-2" />
                  <span>{error.message || "Invalid or expired reset link. Please request a new one."}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* New Password Input */}
              <div className="mb-4">
                <label className="form-label fw-semibold mb-2" style={{ color: "#34495e", fontSize: "0.9rem", fontWeight: "600" }}>
                  New Password
                </label>
                <div className="position-relative">
                  <Lock size={20} style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: getPasswordError() ? "#e74c3c" : "#bdc3c7",
                    transition: "color 0.2s",
                    zIndex: 2
                  }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="newPassword"
                    className="form-control"
                    placeholder="Enter new password"
                    value={form.newPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur("newPassword")}
                    style={{
                      padding: "12px 48px 12px 48px",
                      borderRadius: "12px",
                      border: `2px solid ${getPasswordError() ? '#e74c3c' : (form.newPassword && !getPasswordError() ? '#27ae60' : '#e0e6ed')}`,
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
                      handleBlur("newPassword");
                      e.currentTarget.style.borderColor = getPasswordError() ? '#e74c3c' : (form.newPassword && !getPasswordError() ? '#27ae60' : '#e0e6ed');
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#95a5a6",
                      cursor: "pointer",
                      padding: "0",
                      zIndex: 2
                    }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {form.newPassword && !getPasswordError() && (
                  <div className="mt-2">
                    <div style={{
                      height: "4px",
                      background: "#ecf0f1",
                      borderRadius: "2px",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${(passwordStrength.score / 5) * 100}%`,
                        height: "100%",
                        background: passwordStrength.color,
                        transition: "width 0.3s ease"
                      }} />
                    </div>
                    <div className="mt-1 d-flex justify-content-between">
                      <small style={{ color: passwordStrength.color }}>
                        {passwordStrength.message}
                      </small>
                      <small style={{ color: "#95a5a6" }}>
                        {passwordStrength.score}/5 strength
                      </small>
                    </div>
                  </div>
                )}

                {getPasswordError() && (
                  <div className="mt-2 d-flex align-items-center" style={{
                    color: "#e74c3c",
                    fontSize: "0.8rem",
                    animation: "shake 0.3s ease-in-out"
                  }}>
                    <AlertCircle size={14} className="me-1" />
                    <span>{getPasswordError()}</span>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="mb-4">
                <label className="form-label fw-semibold mb-2" style={{ color: "#34495e", fontSize: "0.9rem", fontWeight: "600" }}>
                  Confirm Password
                </label>
                <div className="position-relative">
                  <Shield size={20} style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: getConfirmPasswordError() ? "#e74c3c" : "#bdc3c7",
                    transition: "color 0.2s",
                    zIndex: 2
                  }} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className="form-control"
                    placeholder="Confirm your new password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur("confirmPassword")}
                    style={{
                      padding: "12px 48px 12px 48px",
                      borderRadius: "12px",
                      border: `2px solid ${getConfirmPasswordError() ? '#e74c3c' : (form.confirmPassword && form.newPassword === form.confirmPassword && !getConfirmPasswordError() ? '#27ae60' : '#e0e6ed')}`,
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
                      handleBlur("confirmPassword");
                      e.currentTarget.style.borderColor = getConfirmPasswordError() ? '#e74c3c' : (form.confirmPassword && form.newPassword === form.confirmPassword && !getConfirmPasswordError() ? '#27ae60' : '#e0e6ed');
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#95a5a6",
                      cursor: "pointer",
                      padding: "0",
                      zIndex: 2
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                {getConfirmPasswordError() && (
                  <div className="mt-2 d-flex align-items-center" style={{
                    color: "#e74c3c",
                    fontSize: "0.8rem",
                    animation: "shake 0.3s ease-in-out"
                  }}>
                    <AlertCircle size={14} className="me-1" />
                    <span>{getConfirmPasswordError()}</span>
                  </div>
                )}

                {/* Match indicator */}
                {form.confirmPassword && !getConfirmPasswordError() && form.newPassword === form.confirmPassword && (
                  <div className="mt-2 d-flex align-items-center" style={{
                    color: "#27ae60",
                    fontSize: "0.8rem"
                  }}>
                    <CheckCircle size={14} className="me-1" />
                    <span>Passwords match!</span>
                  </div>
                )}
              </div>

              {/* Password Requirements */}
              <div className="mb-4 p-3" style={{
                backgroundColor: "#f0f7ff",
                borderRadius: "10px",
                border: "1px solid #d6e9ff"
              }}>
                <small style={{ color: "#5a6c7e", fontWeight: "600" }}>Password requirements:</small>
                <div className="mt-2" style={{ fontSize: "0.75rem" }}>
                  <div className="d-flex align-items-center mb-1">
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: form.newPassword.length >= 8 ? "#27ae60" : "#bdc3c7",
                      marginRight: "8px"
                    }} />
                    <span style={{ color: "#5a6c7e" }}>At least 8 characters</span>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: /[A-Z]/.test(form.newPassword) ? "#27ae60" : "#bdc3c7",
                      marginRight: "8px"
                    }} />
                    <span style={{ color: "#5a6c7e" }}>At least one uppercase letter</span>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: /[0-9]/.test(form.newPassword) ? "#27ae60" : "#bdc3c7",
                      marginRight: "8px"
                    }} />
                    <span style={{ color: "#5a6c7e" }}>At least one number</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: /[^a-zA-Z0-9]/.test(form.newPassword) ? "#27ae60" : "#bdc3c7",
                      marginRight: "8px"
                    }} />
                    <span style={{ color: "#5a6c7e" }}>At least one special character</span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn w-100 border-0 mb-3"
                disabled={!isFormValid()}
                style={{
                  background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                  color: "white",
                  padding: "12px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  opacity: isFormValid() ? "1" : "0.6",
                  cursor: isFormValid() ? "pointer" : "not-allowed",
                  position: "relative",
                  overflow: "hidden"
                }}
                onMouseEnter={(e) => {
                  if (isFormValid()) {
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
                    Resetting Password...
                  </>
                ) : (
                  <>
                    <Lock size={18} className="me-2" style={{ marginBottom: "3px" }} />
                    Reset Password
                  </>
                )}
              </button>

              {/* Security Note */}
              <div className="text-center mt-3">
                <p className="mb-0">
                  <small style={{ color: "#95a5a6" }}>
                    🔒 This password will be encrypted and stored securely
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