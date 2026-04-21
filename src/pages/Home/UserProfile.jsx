// UserProfile.js
import { useSelector } from "react-redux";
import { 
  FiMapPin, 
  FiBriefcase, 
  FiAward, 
  FiGithub, 
  FiLinkedin, 
  FiGlobe,
  FiClock,
  FiTrendingUp,
  FiMail,
  FiCheckCircle,
  FiCode,
  FiTarget,
  FiCalendar,
  FiUsers
} from "react-icons/fi";
import { FaGraduationCap, FaProjectDiagram, FaMedal } from "react-icons/fa";

export default function UserProfile() {
  const { user, loading } = useSelector((state) => state.users);

  if (loading) return <LoadingSkeleton />;
  if (!user) return <NoUserFound />;

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getLevelColor = (level) => {
    switch(level?.toLowerCase()) {
      case 'advanced': return '#dc3545';
      case 'intermediate': return '#ffc107';
      case 'beginner': return '#0dcaf0';
      default: return '#6c757d';
    }
  };

  return (
    <div className="container py-5">
      
      {/* Hero Section - No Card */}
      <div className="position-relative mb-5">
        {/* Cover Image */}
        <div 
          className="rounded-4 overflow-hidden"
          style={{ 
            height: "250px", 
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <div className="w-100 h-100" style={{
            background: "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.3
          }}></div>
        </div>

        {/* Profile Image Overlay */}
        <div className="position-absolute bottom-0 start-0 translate-middle-y ms-5">
          {user.profileImage ? (
            <img
              src={`http://localhost:5000/${user.profileImage}`}
              className="rounded-circle border border-4 border-white shadow-lg"
              width={140}
              height={140}
              style={{ objectFit: "cover" }}
              alt={user.name}
            />
          ) : (
            <div 
              className="rounded-circle border border-4 border-white shadow-lg bg-gradient-primary d-flex align-items-center justify-content-center text-white"
              style={{ width: "140px", height: "140px", fontSize: "3.5rem", fontWeight: "bold" }}
            >
              {getInitials(user.name)}
            </div>
          )}
        </div>
      </div>

      {/* Profile Info - Clean layout without card */}
      <div className="mt-4 pt-3 px-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
          <div>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <h1 className="fw-bold mb-0" style={{ color: "var(--text-primary)" }}>
                {user.name}
              </h1>
              {user.availability && (
                <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                  <FiCheckCircle className="me-1" size={12} /> Available
                </span>
              )}
            </div>
            
            {user.headline && (
              <p className="text-primary mb-2 mt-2 fs-5">
                <FiBriefcase className="me-2" /> {user.headline}
              </p>
            )}
            
            <div className="d-flex flex-wrap gap-3 text-secondary">
              {user.location && (
                <span className="d-flex align-items-center gap-1">
                  <FiMapPin size={14} /> {user.location}
                </span>
              )}
              <span className="d-flex align-items-center gap-1">
                <FiCalendar size={14} /> Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              {user.stats?.totalExchanges > 0 && (
                <span className="d-flex align-items-center gap-1 text-success">
                  <FiTrendingUp size={14} /> {user.stats.totalExchanges} skill exchanges
                </span>
              )}
            </div>
          </div>

          {/* Social Links - Pill style */}
          {user.socialLinks && Object.keys(user.socialLinks).some(key => user.socialLinks[key]) && (
            <div className="d-flex gap-2">
              {user.socialLinks.github && (
                <a href={user.socialLinks.github} target="_blank" rel="noopener noreferrer" 
                   className="text-decoration-none px-3 py-2 rounded-pill bg-dark text-white d-flex align-items-center gap-2">
                  <FiGithub size={16} /> GitHub
                </a>
              )}
              {user.socialLinks.linkedin && (
                <a href={user.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                   className="text-decoration-none px-3 py-2 rounded-pill" style={{ background: "#0077b5", color: "white" }}>
                  <FiLinkedin size={16} /> LinkedIn
                </a>
              )}
              {user.socialLinks.portfolio && (
                <a href={user.socialLinks.portfolio} target="_blank" rel="noopener noreferrer"
                   className="text-decoration-none px-3 py-2 rounded-pill btn-outline-primary">
                  <FiGlobe size={16} /> Portfolio
                </a>
              )}
            </div>
          )}
        </div>

        {/* Bio - Different background style */}
        {user.bio && (
          <div className="mt-3 p-4 rounded-4" style={{ background: "linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)", borderLeft: "4px solid #667eea" }}>
            <p className="mb-0 fs-5" style={{ color: "var(--text-secondary)" }}>
              "{user.bio}"
            </p>
          </div>
        )}
      </div>

      {/* Stats Row - Simple badges */}
      <div className="row g-3 mt-4 px-3">
        <div className="col-md-4">
          <div className="d-flex align-items-center gap-3 p-3 rounded-3" style={{ background: "var(--hover-bg)" }}>
            <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
              <FiCode size={24} className="text-primary" />
            </div>
            <div>
              <div className="fs-2 fw-bold">{user.skillsOffered?.length || 0}</div>
              <div className="text-secondary">Skills to Offer</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="d-flex align-items-center gap-3 p-3 rounded-3" style={{ background: "var(--hover-bg)" }}>
            <div className="bg-success bg-opacity-10 p-3 rounded-circle">
              <FiTarget size={24} className="text-success" />
            </div>
            <div>
              <div className="fs-2 fw-bold">{user.skillsWanted?.length || 0}</div>
              <div className="text-secondary">Skills to Learn</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="d-flex align-items-center gap-3 p-3 rounded-3" style={{ background: "var(--hover-bg)" }}>
            <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
              <FaProjectDiagram size={24} className="text-warning" />
            </div>
            <div>
              <div className="fs-2 fw-bold">{user.projects?.length || 0}</div>
              <div className="text-secondary">Projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section - Using pills instead of cards */}
      <div className="mt-5 px-3">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="border-bottom pb-2 mb-3">
              <h4 className="fw-bold mb-0">
                <FiCode className="me-2 text-success" /> Skills Offered
              </h4>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {user.skillsOffered?.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-2 rounded-pill d-inline-flex align-items-center gap-2"
                  style={{ 
                    background: `${getLevelColor(skill.level)}15`,
                    color: getLevelColor(skill.level),
                    border: `1px solid ${getLevelColor(skill.level)}30`
                  }}
                >
                  <strong>{skill.name}</strong>
                  <span className="small">{skill.level}</span>
                </span>
              ))}
              {(!user.skillsOffered || user.skillsOffered.length === 0) && (
                <p className="text-secondary">No skills added yet</p>
              )}
            </div>
          </div>

          <div className="col-md-6">
            <div className="border-bottom pb-2 mb-3">
              <h4 className="fw-bold mb-0">
                <FiTarget className="me-2 text-primary" /> Skills Wanted
              </h4>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {user.skillsWanted?.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-2 rounded-pill"
                  style={{ 
                    background: "#0d6efd15",
                    color: "#0d6efd",
                    border: "1px solid #0d6efd30"
                  }}
                >
                  {typeof skill === "string" ? skill : skill.name}
                </span>
              ))}
              {(!user.skillsWanted || user.skillsWanted.length === 0) && (
                <p className="text-secondary">No skills wanted yet</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Experience & Education - Side by side lists */}
      <div className="row g-4 mt-2 px-3">
        {user.experience && user.experience.length > 0 && (
          <div className="col-md-6">
            <div className="border-bottom pb-2 mb-3">
              <h4 className="fw-bold mb-0">
                <FiBriefcase className="me-2 text-info" /> Work Experience
              </h4>
            </div>
            <div className="timeline">
              {user.experience.map((exp, idx) => (
                <div key={idx} className="mb-4 position-relative ps-3" style={{ borderLeft: "2px solid #0dcaf0" }}>
                  <div className="fw-bold fs-5">{exp.title}</div>
                  <div className="text-primary mb-1">{exp.company}</div>
                  <div className="text-secondary small mb-2">{exp.years}</div>
                  {exp.description && (
                    <p className="text-secondary mb-0">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {user.education && user.education.length > 0 && (
          <div className="col-md-6">
            <div className="border-bottom pb-2 mb-3">
              <h4 className="fw-bold mb-0">
                <FaGraduationCap className="me-2 text-warning" /> Education
              </h4>
            </div>
            <div className="timeline">
              {user.education.map((edu, idx) => (
                <div key={idx} className="mb-4 position-relative ps-3" style={{ borderLeft: "2px solid #ffc107" }}>
                  <div className="fw-bold fs-5">{edu.degree}</div>
                  <div className="text-primary mb-1">{edu.college}</div>
                  <div className="text-secondary small">Class of {edu.year}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certifications - Grid with icons */}
      {user.certifications && user.certifications.length > 0 && (
        <div className="mt-4 px-3">
          <div className="border-bottom pb-2 mb-3">
            <h4 className="fw-bold mb-0">
              <FaMedal className="me-2 text-danger" /> Certifications
            </h4>
          </div>
          <div className="row g-3">
            {user.certifications.map((cert, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <div className="p-3 rounded-3 d-flex align-items-start gap-3" style={{ background: "var(--hover-bg)" }}>
                  <FiAward size={30} className="text-danger" />
                  <div>
                    <div className="fw-bold">{cert.name}</div>
                    <div className="text-primary small">{cert.issuer}</div>
                    <div className="text-secondary small">{cert.year}</div>
                    {cert.credentialUrl && (
                      <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" 
                         className="small text-decoration-none mt-1 d-inline-block">
                        Verify →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects - Clean grid without cards */}
      {user.projects && user.projects.length > 0 && (
        <div className="mt-4 px-3">
          <div className="border-bottom pb-2 mb-3">
            <h4 className="fw-bold mb-0">
              <FaProjectDiagram className="me-2 text-success" /> Featured Projects
            </h4>
          </div>
          <div className="row g-3">
            {user.projects.map((project, idx) => (
              <div key={idx} className="col-md-6">
                <div className="p-4 rounded-3" style={{ background: "var(--hover-bg)" }}>
                  <h5 className="fw-bold mb-2">{project.title}</h5>
                  <p className="text-secondary mb-3">{project.description}</p>
                  {project.techStack && (
                    <div className="mb-3">
                      {project.techStack.map((tech, tidx) => (
                        <span key={tidx} className="badge bg-secondary bg-opacity-10 text-secondary me-2 px-2 py-1">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="d-flex gap-2">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" 
                         className="btn btn-sm btn-outline-dark">
                        <FiGithub size={14} /> Code
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer"
                         className="btn btn-sm btn-outline-primary">
                        <FiGlobe size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Loading Skeleton
function LoadingSkeleton() {
  return (
    <div className="container py-5">
      <div className="placeholder-glow">
        <div className="rounded-4 bg-secondary" style={{ height: "250px" }}></div>
        <div className="mt-4">
          <div className="placeholder col-4" style={{ height: "40px" }}></div>
          <div className="placeholder col-6 mt-2" style={{ height: "20px" }}></div>
          <div className="placeholder col-8 mt-2" style={{ height: "80px" }}></div>
        </div>
      </div>
    </div>
  );
}

// No User Found
function NoUserFound() {
  return (
    <div className="container py-5 text-center">
      <div className="p-5">
        <FiUsers size={64} className="text-secondary mb-3" />
        <h3>No user found</h3>
        <p className="text-secondary">The profile you're looking for doesn't exist.</p>
      </div>
    </div>
  );
}