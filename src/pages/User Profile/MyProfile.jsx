import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyProfile, toggleMyActive, updateMyProfile } from "../../features/auth/userSlice";
import ProfileUpdateForm from "./ProfileUpdateForm";
import Cropper from "react-easy-crop";
import {getCroppedImg} from "../../utils/helpers"; // We'll create this utility

const getAvailabilityColor = (status) => {
  switch (status) {
    case "Available": return "bg-success";
    case "Busy": return "bg-warning";
    case "Weekends Only": return "bg-info";
    case "Not Available": return "bg-secondary";
    default: return "bg-primary";
  }
};

export default function MyProfile() {
  const dispatch = useDispatch();
  const { myProfile, loading } = useSelector((state) => state.users);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  
  // Crop states
  const [showCropModal, setShowCropModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isCropping, setIsCropping] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    headline: "",
    location: "",
    availability: "Available",
    skillsOffered: [],
    skillsWanted: [],
    education: [],
    experience: [],
    projects: [],
    certifications: [],
    socialLinks: {
      github: "",
      linkedin: "",
      portfolio: ""
    },
    profileImage: null,
  });

  useEffect(() => {
    dispatch(fetchMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (myProfile) {
      setFormData({
        name: myProfile.name || "",
        bio: myProfile.bio || "",
        headline: myProfile.headline || "",
        location: myProfile.location || "",
        availability: myProfile.availability || "Available",
        skillsOffered: myProfile.skillsOffered || [],
        skillsWanted: myProfile.skillsWanted || [],
        education: myProfile.education || [],
        experience: myProfile.experience || [],
        projects: myProfile.projects || [],
        certifications: myProfile.certifications || [],
        socialLinks: myProfile.socialLinks || {
          github: "",
          linkedin: "",
          portfolio: ""
        },
        profileImage: null,
      });
    }
  }, [myProfile]);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setSelectedImage(reader.result);
      setShowCropModal(true);
    };
  };

  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleCropSave = async () => {
    try {
      setIsCropping(true);
      const croppedImage = await getCroppedImg(selectedImage, croppedAreaPixels);
      
      // Convert base64 to file
      const file = dataURLtoFile(croppedImage, 'profile-image.jpg');
      
      // Upload the cropped image
      const data = new FormData();
      data.append("profileImage", file);
      
      await dispatch(updateMyProfile(data)).unwrap();
      setToastMessage("Profile picture updated successfully!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      
      // Close crop modal
      setShowCropModal(false);
      setSelectedImage(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      
      // Refresh profile data
      dispatch(fetchMyProfile());
    } catch (error) {
      console.error("Error cropping image:", error);
      setToastMessage("Failed to update profile picture. Please try again.");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } finally {
      setIsCropping(false);
    }
  };

  // Helper function to convert dataURL to File
  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const handleUpdateSubmit = async (updatedFormData) => {
    const data = new FormData();
    
    Object.keys(updatedFormData).forEach(key => {
      if (key === 'profileImage' && updatedFormData.profileImage) {
        data.append("profileImage", updatedFormData.profileImage);
      } else if (key === 'skillsOffered' || key === 'skillsWanted' || 
                 key === 'education' || key === 'experience' || 
                 key === 'projects' || key === 'certifications' || 
                 key === 'socialLinks') {
        data.append(key, JSON.stringify(updatedFormData[key]));
      } else if (key !== 'profileImage') {
        data.append(key, updatedFormData[key]);
      }
    });

    try {
      await dispatch(updateMyProfile(data)).unwrap();
      setToastMessage("Profile updated successfully!");
      setShowToast(true);
      setShowModal(false);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      setToastMessage("Failed to update profile. Please try again.");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const getSkillLevelColor = (level) => {
    switch(level?.toLowerCase()) {
      case 'beginner': return 'bg-info';
      case 'intermediate': return 'bg-warning';
      case 'advanced': return 'bg-danger';
      default: return 'bg-primary';
    }
  };

  if (loading) return (
    <div className="container py-5 text-center">
      <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 text-muted">Loading your profile...</p>
    </div>
  );
  
  if (!myProfile) return (
    <div className="container py-5 text-center">
      <div className="alert alert-info shadow-sm">No profile data available</div>
    </div>
  );
const handleToggleActive = () => {
  dispatch(toggleMyActive());
};
  return (
    <div className="container py-4 py-md-5">
      {/* Toast Notification */}
      {showToast && (
        <div className="position-fixed top-0 start-50 translate-middle-x mt-3 z-3" style={{ minWidth: "300px" }}>
          <div className={`alert alert-${toastMessage.includes("success") ? "success" : "danger"} alert-dismissible fade show shadow-lg border-0`} role="alert">
            <i className={`bi bi-${toastMessage.includes("success") ? "check-circle-fill" : "exclamation-triangle-fill"} me-2`}></i>
            {toastMessage}
            <button type="button" className="btn-close" onClick={() => setShowToast(false)}></button>
          </div>
        </div>
      )}

      {/* Crop Modal */}
      {showCropModal && selectedImage && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Crop Profile Picture</h5>
                <button type="button" className="btn-close" onClick={() => {
                  setShowCropModal(false);
                  setSelectedImage(null);
                }}></button>
              </div>
              <div className="modal-body" style={{ height: "60vh", position: "relative" }}>
                <Cropper
                  image={selectedImage}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                  cropShape="round"
                  showGrid={false}
                />
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => {
                    setShowCropModal(false);
                    setSelectedImage(null);
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  onClick={handleCropSave}
                  disabled={isCropping}
                >
                  {isCropping ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Saving...
                    </>
                  ) : (
                    'Save & Upload'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      <ProfileUpdateForm
        formData={formData}
        onSubmit={handleUpdateSubmit}
        onCancel={() => setShowModal(false)}
        show={showModal}
      />

      <div className="row g-4">
        {/* Sidebar - Profile Summary */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden position-absolute">
            <div className="card-body p-4 text-center">
              {/* Profile Image */}
              <div className="position-relative d-inline-block mb-3">
                <div className="position-relative mb-3 profile-avatar-wrapper">
                  <img
                    src={
                      myProfile.profileImage
                        ? `http://localhost:5000/${myProfile.profileImage.replace(/\\/g, "/")}`
                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(myProfile.name)}&background=667eea&color=fff&size=140`
                    }
                    className="rounded-circle border border-4 border-white shadow-lg"
                    width={140}
                    height={140}
                    style={{ objectFit: "cover" }}
                    alt={myProfile.name}
                  />

                  {/* Hover Overlay */}
                  <div className="avatar-overlay">
                    <label className="text-white text-center cursor-pointer" style={{ cursor: "pointer" }}>
                      <i className="bi bi-camera-fill fs-4"></i>
                      <div style={{ fontSize: "12px" }}>Change</div>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleFileSelect}
                      />
                    </label>
                  </div>
                </div>
                <p className={`badge mt-2 ${getAvailabilityColor(myProfile.availability)}`}>
                  {myProfile.availability}
                </p>
                <div className="mt-2">
  <button
    onClick={handleToggleActive}
    className={`btn btn-sm w-100 ${
      myProfile.isActive ? "btn-success" : "btn-secondary"
    }`}
  >
    {myProfile.isActive ? (
      <>
        <i className="bi bi-toggle-on me-1"></i> Active
      </>
    ) : (
      <>
        <i className="bi bi-toggle-off me-1"></i> Inactive
      </>
    )}
  </button>
</div>
              </div>

              {/* User Info */}
              <h3 className="mb-1 fw-bold">{myProfile.name}</h3>
              <p className="text-primary mb-2">{myProfile.headline || "No headline added"}</p>
              {myProfile.location && (
                <p className="text-muted small mb-3">
                  <i className="bi bi-geo-alt-fill me-1"></i> {myProfile.location}
                </p>
              )}
              
              {/* Stats */}
              <div className="row g-2 mb-4">
                <div className="col-6">
                  <div className="bg-light rounded-3 p-2">
                    <h5 className="mb-0 fw-bold">{myProfile.completedExchanges || 0}</h5>
                    <small className="text-muted">Exchanges</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="bg-light rounded-3 p-2">
                    <h5 className="mb-0 fw-bold">
                      {myProfile.stats?.rating || 0}
                      <small className="text-warning">★</small>
                    </h5>
                    <small className="text-muted">Rating</small>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              {(myProfile.socialLinks?.github || myProfile.socialLinks?.linkedin || myProfile.socialLinks?.portfolio) && (
                <div className="d-flex justify-content-center gap-2 mb-4">
                  {myProfile.socialLinks.github && (
                    <a href={myProfile.socialLinks.github} target="_blank" rel="noopener noreferrer" 
                       className="btn btn-outline-secondary btn-sm rounded-circle">
                      <i className="bi bi-github"></i>
                    </a>
                  )}
                  {myProfile.socialLinks.linkedin && (
                    <a href={myProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                       className="btn btn-outline-primary btn-sm rounded-circle">
                      <i className="bi bi-linkedin"></i>
                    </a>
                  )}
                  {myProfile.socialLinks.portfolio && (
                    <a href={myProfile.socialLinks.portfolio} target="_blank" rel="noopener noreferrer"
                       className="btn btn-outline-info btn-sm rounded-circle">
                      <i className="bi bi-briefcase-fill"></i>
                    </a>
                  )}
                </div>
              )}

              {/* Email */}
              <div className="mb-3">
                <small className="text-muted">
                  <i className="bi bi-envelope me-1"></i> {myProfile.email}
                </small>
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={() => setShowModal(true)}
              >
                <i className="bi bi-pencil-square me-2"></i>
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-lg-8">
          {/* Tab Navigation */}
          <ul className="nav nav-tabs mb-4 border-0 gap-2">
            {['overview', 'skills', 'experience', 'projects', 'education'].map((tab) => (
              <li key={tab} className="nav-item" role="presentation">
                <button
                  className={`nav-link rounded-pill px-4 ${activeTab === tab ? 'active bg-primary text-white' : 'text-dark bg-light'}`}
                  onClick={() => setActiveTab(tab)}
                  style={{ transition: 'all 0.3s ease' }}
                >
                  <i className={`bi bi-${getTabIcon(tab)} me-2`}></i>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          {/* Tab Content */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <>
                  {myProfile.bio && (
                    <div className="mb-4">
                      <h5 className="fw-semibold mb-3">
                        <i className="bi bi-person-lines-fill me-2 text-primary"></i>
                        About Me
                      </h5>
                      <div className="p-4 bg-light rounded-4">
                        <p className="mb-0 lead">{myProfile.bio}</p>
                      </div>
                    </div>
                  )}

                  {/* Quick Stats */}
                  <div className="row g-3 mb-4">
                    <div className="col-md-4">
                      <div className="rounded-4 p-3 text-white" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                        <i className="bi bi-trophy-fill fs-2"></i>
                        <h6 className="mt-2 mb-0">Skills Offered</h6>
                        <h3 className="mb-0">{myProfile.skillsOffered?.length || 0}</h3>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="rounded-4 p-3 text-white" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                        <i className="bi bi-bookmark-star-fill fs-2"></i>
                        <h6 className="mt-2 mb-0">Skills Wanted</h6>
                        <h3 className="mb-0">{myProfile.skillsWanted?.length || 0}</h3>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="rounded-4 p-3 text-white" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                        <i className="bi bi-award-fill fs-2"></i>
                        <h6 className="mt-2 mb-0">Certifications</h6>
                        <h3 className="mb-0">{myProfile.certifications?.length || 0}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Certifications */}
                  {myProfile.certifications?.length > 0 && (
                    <div className="mb-4">
                      <h5 className="fw-semibold mb-3">
                        <i className="bi bi-patch-check-fill me-2 text-success"></i>
                        Certifications
                      </h5>
                      <div className="row g-3">
                        {myProfile.certifications.map((cert, idx) => (
                          <div key={idx} className="col-md-6">
                            <div className="border rounded-3 p-3 hover-shadow transition">
                              <h6 className="mb-1 fw-bold">{cert.name}</h6>
                              <small className="text-muted d-block">{cert.issuer} • {cert.year}</small>
                              {cert.credentialUrl && (
                                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="small">
                                  View Credential →
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Skills Tab */}
              {activeTab === 'skills' && (
                <>
                  <div className="mb-5">
                    <h5 className="fw-semibold mb-3">
                      <span className="badge bg-primary me-2">🎯</span>
                      Skills Offered
                    </h5>
                    {myProfile.skillsOffered?.length > 0 ? (
                      <div className="d-flex flex-wrap gap-2">
                        {myProfile.skillsOffered.map((skill, i) => (
                          <span key={i} className={`badge ${getSkillLevelColor(skill.level)} px-3 py-2 rounded-pill shadow-sm`}>
                            {skill.name} 
                            {skill.level && <span className="ms-1 opacity-75">({skill.level})</span>}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted text-center py-4 bg-light rounded-4">No skills added yet</p>
                    )}
                  </div>

                  <div>
                    <h5 className="fw-semibold mb-3">
                      <span className="badge bg-success me-2">🎓</span>
                      Skills Wanted
                    </h5>
                    {myProfile.skillsWanted?.length > 0 ? (
                      <div className="d-flex flex-wrap gap-2">
                        {myProfile.skillsWanted.map((skill, i) => (
                          <span key={i} className="badge bg-success px-3 py-2 rounded-pill shadow-sm">
                            {typeof skill === "string" ? skill : skill.name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted text-center py-4 bg-light rounded-4">No skills added yet</p>
                    )}
                  </div>
                </>
              )}

              {/* Experience Tab */}
              {activeTab === 'experience' && (
                <>
                  {myProfile.experience?.length > 0 ? (
                    <div className="timeline">
                      {myProfile.experience.map((exp, idx) => (
                        <div key={idx} className="mb-4 pb-3 border-bottom">
                          <h5 className="fw-bold mb-1">{exp.title}</h5>
                          <p className="text-primary mb-2">
                            <i className="bi bi-building me-1"></i> {exp.company}
                            <span className="text-muted ms-2">
                              <i className="bi bi-calendar me-1"></i> {exp.years} years
                            </span>
                          </p>
                          <p className="mb-0 text-muted">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted text-center py-4 bg-light rounded-4">No experience added yet</p>
                  )}
                </>
              )}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <>
                  {myProfile.projects?.length > 0 ? (
                    <div className="row g-3">
                      {myProfile.projects.map((project, idx) => (
                        <div key={idx} className="col-12">
                          <div className="card border-0 bg-light rounded-4 overflow-hidden">
                            <div className="card-body">
                              <h5 className="fw-bold mb-2">{project.title}</h5>
                              <p className="text-muted small mb-3">{project.description}</p>
                              {project.techStack?.length > 0 && (
                                <div className="mb-3">
                                  {project.techStack.map((tech, i) => (
                                    <span key={i} className="badge bg-secondary me-1 px-2 py-1">{tech}</span>
                                  ))}
                                </div>
                              )}
                              <div className="d-flex gap-2">
                                {project.github && (
                                  <a href={project.github} target="_blank" className="btn btn-sm btn-dark">
                                    <i className="bi bi-github me-1"></i> GitHub
                                  </a>
                                )}
                                {project.live && (
                                  <a href={project.live} target="_blank" className="btn btn-sm btn-primary">
                                    <i className="bi bi-box-arrow-up-right me-1"></i> Live Demo
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted text-center py-4 bg-light rounded-4">No projects added yet</p>
                  )}
                </>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <>
                  {myProfile.education?.length > 0 ? (
                    <div className="timeline">
                      {myProfile.education.map((edu, idx) => (
                        <div key={idx} className="mb-4 pb-3 border-bottom">
                          <h5 className="fw-bold mb-1">{edu.degree}</h5>
                          <p className="text-primary mb-2">{edu.college}</p>
                          <p className="text-muted small mb-0">
                            <i className="bi bi-calendar me-1"></i> {edu.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted text-center py-4 bg-light rounded-4">No education added yet</p>
                  )}
                </>
              )}

            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hover-shadow {
          transition: all 0.3s ease;
        }
        .hover-shadow:hover {
          transform: translateY(-3px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
        .transition {
          transition: all 0.3s ease;
        }
        .nav-link.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          border: none;
        }
        .nav-link:not(.active):hover {
          transform: translateY(-2px);
          background: #e9ecef;
        }
        .profile-avatar-wrapper {
          position: relative;
          cursor: pointer;
        }
        .avatar-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: 0.25s ease;
          cursor: pointer;
        }
        .profile-avatar-wrapper:hover .avatar-overlay {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}

// Helper function for tab icons
function getTabIcon(tab) {
  const icons = {
    overview: 'person-circle',
    skills: 'code-square',
    experience: 'briefcase-fill',
    projects: 'folder-fill',
    education: 'book-fill'
  };
  return icons[tab] || 'circle';
}