// pages/Home/ProfileStrength.js
import { FiCheckCircle, FiAlertCircle, FiAward } from "react-icons/fi";

export default function ProfileStrength() {
  const strength = 70;
  
  const getStrengthColor = () => {
    if (strength >= 80) return "success";
    if (strength >= 50) return "warning";
    return "danger";
  };

  const getStrengthMessage = () => {
    if (strength === 100) return "Your profile is fully optimized! 🚀";
    if (strength >= 80) return "Great progress! Almost there!";
    if (strength >= 50) return "Good start! Add more details to stand out.";
    return "Complete your profile to get more visibility.";
  };

  const tasks = [
    { completed: true, text: "Add profile picture" },
    { completed: true, text: "Add your skills" },
    { completed: strength >= 50, text: "Complete bio description" },
    { completed: strength >= 80, text: "Add portfolio/work samples" },
    { completed: strength === 100, text: "Verify email & phone" },
  ];

  return (
    <div className="container mx-auto card-custom p-4">
      <div className="d-flex align-items-center gap-2 mb-3">
        <FiAward size={24} className="text-primary" />
        <h3 className="fw-bold mb-0" style={{ color: "var(--text-primary)" }}>
          Profile Strength
        </h3>
      </div>

      {/* Progress Circle */}
      <div className="text-center mb-4">
        <div className="position-relative d-inline-block">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="var(--border-color)"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={`var(--${getStrengthColor()})`}
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 54 * (strength / 100)} ${2 * Math.PI * 54}`}
              strokeDashoffset={2 * Math.PI * 54 * 0.25}
              transform="rotate(-90 60 60)"
              strokeLinecap="round"
            />
          </svg>
          <div className="position-absolute top-50 start-50 translate-middle text-center">
            <div className="display-6 fw-bold" style={{ color: `var(--${getStrengthColor()})` }}>
              {strength}%
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className={`alert alert-${getStrengthColor()} bg-opacity-10 border-0 mb-3`}>
        <div className="d-flex gap-2">
          {strength === 100 ? <FiCheckCircle size={18} /> : <FiAlertCircle size={18} />}
          <small>{getStrengthMessage()}</small>
        </div>
      </div>

      {/* Progress Bar Alternative */}
      <div className="mb-3">
        <div className="d-flex justify-content-between mb-1">
          <small className="text-secondary">Completion</small>
          <small className={`text-${getStrengthColor()} fw-bold`}>{strength}%</small>
        </div>
        <div className="progress" style={{ height: "8px" }}>
          <div
            className={`progress-bar bg-${getStrengthColor()}`}
            style={{ width: `${strength}%` }}
            role="progressbar"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="mt-3">
        <small className="text-secondary d-block mb-2">Recommended actions:</small>
        {tasks.map((task, idx) => (
          <div key={idx} className="d-flex align-items-center gap-2 mb-2">
            {task.completed ? (
              <FiCheckCircle size={14} className="text-success" />
            ) : (
              <div className="border rounded-circle" style={{ width: "14px", height: "14px" }} />
            )}
            <small className={task.completed ? "text-secondary" : "text-primary"}>
              {task.text}
            </small>
          </div>
        ))}
      </div>

      <button className="btn btn-primary w-100 mt-3">
        Complete Your Profile
      </button>
    </div>
  );
}