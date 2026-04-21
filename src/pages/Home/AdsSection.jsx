// pages/Home/AdsSection.js - Updated with three-part layout
import { FiStar, FiGift, FiExternalLink, FiTrendingUp } from "react-icons/fi";
import ProfileStrength from "./ProfileStrength"; // Import ProfileStrength

export default function AdsSection() {
  const featuredUsers = [
    { name: "Alice Williams", skill: "React Expert", exchanges: 200, rating: 4.9 },
    { name: "David Kim", skill: "UX Design Master", exchanges: 175, rating: 4.8 },
  ];

  return (
    <div className="container mx-auto my-5">
      <div className="row g-4">
        {/* LEFT SIDE: Featured Users & Stats */}
        <div className="col-12 col-lg-6">
          <div className="d-flex flex-column gap-4">
            {/* Featured Users Card */}
            <div className="card-custom p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <FiStar size={20} className="text-warning" />
                <h4 className="fw-bold mb-0" style={{ color: "var(--text-primary)" }}>
                  Featured Users
                </h4>
              </div>
              
              <div className="row g-3">
                {featuredUsers.map((user, idx) => (
                  <div key={idx} className="col-12">
                    <div className="d-flex align-items-center gap-3 p-2 rounded-3" 
                         style={{ backgroundColor: "var(--hover-bg)" }}>
                      <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white"
                           style={{ width: "40px", height: "40px", fontSize: "1rem" }}>
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-bold small">{user.name}</div>
                        <div className="text-secondary small">{user.skill}</div>
                        <div className="d-flex gap-2 mt-1">
                          <small className="text-warning">⭐ {user.rating}</small>
                          <small className="text-secondary">{user.exchanges} exchanges</small>
                        </div>
                      </div>
                      <button className="btn btn-sm btn-outline-primary rounded-circle p-1">
                        <FiExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Card */}
            <div className="card-custom p-4 text-center">
              <div className="d-flex align-items-center gap-2 justify-content-center mb-3">
                <FiTrendingUp size={20} className="text-success" />
                <h5 className="fw-bold mb-0" style={{ color: "var(--text-primary)" }}>
                  Platform Stats
                </h5>
              </div>
              <div className="row">
                <div className="col-6">
                  <div className="display-6 fw-bold text-primary">1,234+</div>
                  <small className="text-secondary">Active Users</small>
                </div>
                <div className="col-6">
                  <div className="display-6 fw-bold text-success">892+</div>
                  <small className="text-secondary">Skills Exchanged</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Profile Strength (Top) & Upgrade to Pro (Bottom) */}
        <div className="col-12 col-lg-6">
          <div className="d-flex flex-column gap-4">
            {/* Profile Strength Section */}
            <ProfileStrength />

            {/* Upgrade to Pro Card */}
            <div className="card-custom p-4 text-center border border-warning border-2">
              <div className="d-flex justify-content-center mb-2">
                <FiGift size={32} className="text-warning" />
              </div>
              <h5 className="fw-bold mb-2" style={{ color: "var(--text-primary)" }}>
                Upgrade to Pro
              </h5>
              <p className="text-secondary small mb-3">
                Get unlimited requests, priority support, and exclusive features
              </p>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-warning btn-sm flex-grow-1">
                  Learn More
                </button>
                <button className="btn btn-warning btn-sm flex-grow-1" disabled>
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}