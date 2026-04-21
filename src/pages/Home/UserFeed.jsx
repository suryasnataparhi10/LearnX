// pages/Home/UserFeed.js
import { useEffect, useState } from "react";
import { FiSend, FiEye, FiStar, FiTrendingUp, FiBriefcase, FiCode, FiAward } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchMyProfile, fetchUserById, fetchUsers } from "../../features/auth/userSlice";
import { sendUserRequest } from "../../features/auth/requestSlice";

export default function UserFeed() {
const dispatch = useDispatch();
const navigate = useNavigate();

const { users, loading } = useSelector((state) => state.users);
const { myProfile: currentUser } = useSelector((state) => state.users);
const [showModal, setShowModal] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);

const [formData, setFormData] = useState({
  type: "exchange",
  offeredSkill: "",
  requestedSkill: "",
  message: "",
});

useEffect(() => {
  dispatch(fetchUsers());
  dispatch(fetchMyProfile());
}, [dispatch]);

  const [hoveredCard, setHoveredCard] = useState(null);
const handleSendRequest = (user, type = "exchange") => {

  console.log("CLICKED", user, type);
  let data = {
    receiverId: user._id,
    type,
  };

  if (type === "exchange") {
    data.offeredSkill = user.skillsOffered?.[0]?.name || "";
    data.requestedSkill = user.skillsWanted?.[0] || "";
  }

  if (type === "learn") {
    data.requestedSkill = user.skillsOffered?.[0]?.name || "";
  }

  if (type === "teach") {
    data.offeredSkill = user.skillsWanted?.[0] || "";
  }

  if (type === "collab") {
    data.message = "Let's collaborate!";
  }

  dispatch(sendUserRequest(data));
};

const handleSubmitRequest = () => {
  const data = {
    receiverId: selectedUser._id,
    ...formData,
  };

  dispatch(sendUserRequest(data));

  setShowModal(false);
};
const handleViewProfile = async (userId) => {
  await dispatch(fetchUserById(userId));

  navigate(`/user/${userId}`);
};

  return (
    <div className="container mx-auto py-3">
      {/* Header Section with Stats */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h2 className="display-6 fw-bold mb-2" style={{ 
              background: "linear-gradient(135deg, var(--text-primary) 0%, var(--primary) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Skill Exchange Network
            </h2>
            <p className="text-secondary mb-0" style={{ fontSize: "1.1rem" }}>
              Connect with top talent and grow your skills
            </p>
          </div>
          <button className="btn btn-primary px-4 py-2 rounded-pill shadow-sm">
            <FiTrendingUp className="me-2" />
            View All
          </button>
        </div>
      </div>

      {/* Users Grid */}
      <div className="row g-4">
        {users.map((user) => (
          <div key={user._id} className="col-lg-3 col-md-6 col-sm-12">
            <div 
              className="card-custom h-100 p-0 overflow-hidden position-relative"
              onMouseEnter={() => setHoveredCard(user._id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: hoveredCard === user._id ? "translateY(-4px)" : "translateY(0)",
              }}
            >
              {/* Online Status Badge */}
              {/* <div className="position-absolute top-0 end-0 m-3" style={{ zIndex: 1 }}>
                <div className={`badge ${user.online ? 'bg-success' : 'bg-secondary'} rounded-pill px-2 py-1`}>
                  <span className="small" style={{ fontSize: "0.7rem" }}>
                    {user.online ? "● Online" : "○ Offline"}
                  </span>
                </div>
              </div> */}

              {/* Verified Badge */}
              {user.verified && (
                <div className="position-absolute top-0 start-0 m-3" style={{ zIndex: 1 }}>
                  <div className="badge bg-primary bg-opacity-90 rounded-pill px-2 py-1">
                    <FiAward size={12} className="me-1" />
                    <span className="small">Verified</span>
                  </div>
                </div>
              )}

              {/* Card Content */}
              <div className="p-4">
                {/* Avatar Section */}
                <div className="text-center mb-3 position-relative">
                  <div className="position-relative d-inline-block">
                    <img
                      src={
  user.profileImage
    ? `http://localhost:5000/${user.profileImage}`
    : `https://ui-avatars.com/api/?name=${user.name}`
}
                      alt={user.name}
                      className="rounded-circle border border-3 border-white shadow"
                      style={{ 
                        width: "100px", 
                        height: "100px", 
                        objectFit: "cover",
                        transition: "transform 0.3s ease"
                      }}
                    />
                    <div className="position-absolute bottom-0 end-0 bg-white rounded-circle p-1 shadow-sm">
                      <FiBriefcase size={16} className="text-primary" />
                    </div>
                  </div>
                  
                  <h5 className="fw-bold mt-3 mb-1">{user.name}</h5>
                  <p className="text-secondary small mb-2">{user.role}</p>
                  
                  {/* Rating & Exchanges */}
                  <div className="d-flex justify-content-center gap-3 mb-3">
                    <div className="d-flex align-items-center gap-1">
                      <FiStar className="text-warning" size={14} fill="currentColor" />
                      <span className="fw-semibold small">
  {user.stats?.rating || 0}
</span>

                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <FiTrendingUp className="text-success" size={14} />
                      <span className="fw-semibold small">
  {user.stats?.totalExchanges || 0} exchanges
</span>
                    </div>
                  </div>
                </div>

                {/* Skills Sections */}
                <div className="mb-3">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <FiCode size={14} className="text-success" />
                    <small className="text-secondary fw-semibold">Skills to Offer</small>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {user.skillsOffered.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="badge px-3 py-2 rounded-pill"
                        style={{
                          background: "linear-gradient(135deg, rgba(25, 135, 84, 0.1) 0%, rgba(25, 135, 84, 0.05) 100%)",
                          color: "#198754",
                          fontWeight: "500",
                          fontSize: "0.75rem"
                        }}
                      >
                        {skill.name} ({skill.level})
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <FiTrendingUp size={14} className="text-info" />
                    <small className="text-secondary fw-semibold">Looking to Learn</small>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {user.skillsWanted.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="badge px-3 py-2 rounded-pill"
                        style={{
                          background: "linear-gradient(135deg, rgba(13, 110, 253, 0.1) 0%, rgba(13, 110, 253, 0.05) 100%)",
                          color: "#0D6EFD",
                          fontWeight: "500",
                          fontSize: "0.75rem"
                        }}
                      >
                        {typeof skill === "string" ? skill : skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-flex gap-2">
                  <button
                    onClick={() => handleViewProfile(user._id)}
                    className="btn btn-outline-secondary rounded-pill flex-grow-1 d-flex align-items-center justify-content-center gap-2 py-2"
                    style={{ transition: "all 0.2s ease" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <FiEye size={16} /> View
                  </button>
<div className="dropdown w-100">
<button
  className="btn btn-primary rounded-pill flex-grow-1 d-flex align-items-center justify-content-center gap-2"
  onClick={() => {
    setSelectedUser(user);
    setFormData({
      type: "exchange",
      offeredSkill: "",
      requestedSkill: "",
      message: "",
    });
    setShowModal(true);
  }}
>
  <FiSend size={16} /> Request
</button>

  <ul className="dropdown-menu w-100">
    <li>
      <button className="dropdown-item" onClick={() => {
  setSelectedUser(user);
  setShowModal(true);
}}>
        🔁 Exchange Skills
      </button>
    </li>
    <li>
      <button className="dropdown-item" onClick={() => handleSendRequest(user, "learn")}>
        📚 Learn from User
      </button>
    </li>
    <li>
      <button className="dropdown-item" onClick={() => handleSendRequest(user, "teach")}>
        🎯 Offer Help
      </button>
    </li>
    <li>
      <button className="dropdown-item" onClick={() => handleSendRequest(user, "collab")}>
        🤝 Collaborate
      </button>
    </li>
  </ul>
</div>
                </div>
              </div>

              {/* Hover Gradient Overlay */}
              {hoveredCard === user._id && (
                <div 
                  className="position-absolute bottom-0 start-0 w-100"
                  style={{
                    height: "4px",
                    background: "linear-gradient(90deg, #0D6EFD, #198754, #FFC107)",
                    transition: "all 0.3s ease"
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action Section */}
      <div className="mt-5 pt-3">
        <div className="card-custom p-4 text-center" style={{
          background: "linear-gradient(135deg, rgba(13, 110, 253, 0.05) 0%, rgba(25, 135, 84, 0.05) 100%)"
        }}>
          <h4 className="fw-bold mb-2">Ready to Start Your Skill Exchange Journey?</h4>
          <p className="text-secondary mb-3">Join thousands of professionals who are growing together</p>
          <button className="btn btn-primary px-4 py-2 rounded-pill">
            Create Your Profile Now →
          </button>
        </div>
      </div>

      <style jsx>{`
        .card-custom {
          background: var(--card-bg);
          border-radius: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .card-custom:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .col-lg-3 {
          animation: fadeInUp 0.6s ease-out forwards;
          animation-delay: calc(var(--order) * 0.1s);
        }
      `}</style>
      {showModal && (
  <div className="modal fade show d-block" tabIndex="-1">
    <div className="modal-dialog">
      <div className="modal-content">
        
        <div className="modal-header">
          <h5 className="modal-title">Send Request to {selectedUser?.name}</h5>
          <button className="btn-close" onClick={() => setShowModal(false)} />
        </div>

        <div className="modal-body">

          {/* Type */}
          <select
            className="form-select mb-3"
            value={formData.type}
            onChange={(e) =>
              setFormData({ ...formData, type: e.target.value })
            }
          >
            <option value="exchange">🔁 Exchange</option>
            <option value="learn">📚 Learn</option>
            <option value="teach">🎯 Teach</option>
            <option value="collab">🤝 Collaborate</option>
          </select>

<select
  className="form-select mb-2"
  value={formData.offeredSkill}
  onChange={(e) =>
    setFormData({ ...formData, offeredSkill: e.target.value })
  }
>
  <option value="">(Optional) Offer skill</option>

  {currentUser?.skillsOffered?.map((s, i) => (
    <option key={i} value={s.name}>
      {s.name}
    </option>
  ))}
</select>

<select
  className="form-select mb-2"
  value={formData.requestedSkill}
  onChange={(e) =>
    setFormData({ ...formData, requestedSkill: e.target.value })
  }
>
  <option value="">Select skill to learn</option>
  {selectedUser?.skillsOffered?.map((s, i) => (
    <option key={i} value={s.name}>
      {s.name}
    </option>
  ))}
</select>

          {/* Message */}
          <textarea
            className="form-control"
            placeholder="Message (optional)"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmitRequest}>
            Send Request
          </button>
        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
}