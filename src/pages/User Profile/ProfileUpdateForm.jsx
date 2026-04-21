import { useEffect, useState } from "react";

export default function ProfileUpdateForm({ formData, onSubmit, onCancel, show }) {
  const [localFormData, setLocalFormData] = useState(formData);
  const [activeSection, setActiveSection] = useState("basic");

  useEffect(() => {
    setLocalFormData(formData);
  }, [formData]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage") {
      setLocalFormData({ ...localFormData, profileImage: files[0] });
    } else if (name === "skillsWanted") {
      setLocalFormData({
        ...localFormData,
        skillsWanted: value.split(",").map(s => s.trim())
      });
    } else {
      setLocalFormData({ ...localFormData, [name]: value });
    }
  };

  const handleAddItem = (field, template) => {
    setLocalFormData({
      ...localFormData,
      [field]: [...localFormData[field], template],
    });
  };

  const handleItemChange = (field, index, key, value) => {
    const updated = [...localFormData[field]];
    updated[index][key] = value;
    setLocalFormData({
      ...localFormData,
      [field]: updated,
    });
  };

  const handleRemoveItem = (field, index) => {
    const updated = localFormData[field].filter((_, i) => i !== index);
    setLocalFormData({
      ...localFormData,
      [field]: updated,
    });
  };

  const handleAddSkill = () => {
    setLocalFormData({
      ...localFormData,
      skillsOffered: [...localFormData.skillsOffered, { name: "", level: "Beginner" }],
    });
  };

  const handleSkillChange = (index, field, value) => {
    const updated = [...localFormData.skillsOffered];
    updated[index][field] = value;
    setLocalFormData({ ...localFormData, skillsOffered: updated });
  };

  const handleRemoveSkill = (index) => {
    const updated = localFormData.skillsOffered.filter((_, i) => i !== index);
    setLocalFormData({ ...localFormData, skillsOffered: updated });
  };

  const handleSocialChange = (platform, value) => {
    setLocalFormData({
      ...localFormData,
      socialLinks: {
        ...localFormData.socialLinks,
        [platform]: value,
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(localFormData);
  };

  const sections = [
    { id: "basic", name: "Basic Info", icon: "bi-person-badge" },
    { id: "skills", name: "Skills", icon: "bi-code-square" },
    { id: "social", name: "Social Links", icon: "bi-share" },
    { id: "education", name: "Education", icon: "bi-book" },
    { id: "experience", name: "Experience", icon: "bi-briefcase" },
    { id: "projects", name: "Projects", icon: "bi-folder" },
    { id: "certifications", name: "Certifications", icon: "bi-patch-check" },
  ];

  return (
    <div 
      className="modal fade show d-block" 
      tabIndex="-1" 
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={(e) => {
        if (e.target.className === "modal fade show d-block") onCancel();
      }}
    >
      <div className="modal-dialog modal-xl modal-dialog-scrollable">
        <div className="modal-content rounded-4 shadow-lg">
          
          {/* Modal Header */}
          <div className="modal-header bg-gradient-primary text-white border-0 rounded-top-4" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
            <div>
              <h2 className="modal-title fw-bold mb-0">
                <i className="bi bi-pencil-square me-3"></i>
                Edit Profile
              </h2>
              <p className="mb-0 mt-2 opacity-75">Update your professional information</p>
            </div>
            <button type="button" className="btn-close btn-close-white" onClick={onCancel}></button>
          </div>

          {/* Modal Body with Sidebar Navigation */}
          <div className="modal-body p-0">
            <div className="row g-0">
              {/* Left Sidebar Navigation */}
              <div className="col-md-3 bg-light border-end" style={{ minHeight: "500px" }}>
                <div className="p-3">
                  <div className="nav flex-column nav-pills gap-2">
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        className={`nav-link text-start rounded-3 ${activeSection === section.id ? 'active bg-primary text-white' : 'text-dark'}`}
                        onClick={() => setActiveSection(section.id)}
                        style={{ transition: "all 0.3s ease" }}
                      >
                        <i className={`bi ${section.icon} me-3`}></i>
                        {section.name}
                        {getSectionCount(localFormData, section.id) > 0 && (
                          <span className="badge bg-light text-dark rounded-pill ms-2">
                            {getSectionCount(localFormData, section.id)}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Content Area */}
              <div className="col-md-9">
                <div className="p-4">
                  <form onSubmit={handleSubmit}>
                    
                    {/* BASIC INFO SECTION */}
                    {activeSection === "basic" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-person-badge me-2"></i>
                          Basic Information
                        </h4>
                        
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Full Name *</label>
                            <input
                              type="text"
                              name="name"
                              className="form-control form-control-lg"
                              placeholder="Enter your full name"
                              value={localFormData.name}
                              onChange={handleChange}
                              required
                            />
                          </div>

                          <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Headline</label>
                            <input
                              type="text"
                              name="headline"
                              className="form-control form-control-lg"
                              placeholder="e.g., Senior Full Stack Developer"
                              value={localFormData.headline}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="col-12 mb-3">
                            <label className="form-label fw-semibold">Bio</label>
                            <textarea
                              name="bio"
                              className="form-control"
                              rows="4"
                              placeholder="Tell us about your professional background, achievements, and interests..."
                              value={localFormData.bio}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Location</label>
                            <input
                              type="text"
                              name="location"
                              className="form-control"
                              placeholder="City, Country"
                              value={localFormData.location}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="col-md-6 mb-4">
                            <label className="form-label fw-semibold">Profile Image</label>
                            <input
                              type="file"
                              name="profileImage"
                              className="form-control"
                              accept="image/*"
                              onChange={handleChange}
                            />
                            <small className="text-muted">Upload a professional photo (optional)</small>
                          </div>
                          <div className="mb-3">
  <label className="form-label fw-semibold">Availability</label>
  <select
    name="availability"
    className="form-select"
    value={localFormData.availability}
    onChange={handleChange}
  >
    <option>Available</option>
    <option>Busy</option>
    <option>Weekends Only</option>
    <option>Not Available</option>
  </select>
</div>
                        </div>
                      </div>
                    )}

                    {/* SKILLS SECTION */}
                    {activeSection === "skills" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-code-square me-2"></i>
                          Skills
                        </h4>

                        {/* Skills Offered */}
                        <div className="mb-4">
                          <label className="form-label fw-semibold mb-3">
                            <span className="badge bg-primary me-2">🎯</span>
                            Skills Offered
                          </label>
                          {localFormData.skillsOffered.map((skill, index) => (
                            <div key={index} className="d-flex gap-2 mb-2">
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Skill name (e.g., React, Python)"
                                value={skill.name}
                                onChange={(e) => handleSkillChange(index, "name", e.target.value)}
                              />
                              <select
                                className="form-select w-auto"
                                value={skill.level}
                                onChange={(e) => handleSkillChange(index, "level", e.target.value)}
                              >
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                                <option>Expert</option>
                              </select>
                              <button
                                type="button"
                                className="btn btn-outline-danger"
                                onClick={() => handleRemoveSkill(index)}
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm mt-2"
                            onClick={handleAddSkill}
                          >
                            <i className="bi bi-plus-lg me-1"></i> Add Skill
                          </button>
                        </div>

                        {/* Skills Wanted */}
                        <div>
                          <label className="form-label fw-semibold mb-3">
                            <span className="badge bg-success me-2">🎓</span>
                            Skills Wanted to Learn
                          </label>
                          <input
                            type="text"
                            name="skillsWanted"
                            className="form-control"
                            placeholder="e.g., DevOps, UI/UX Design, Machine Learning (comma separated)"
                            value={localFormData.skillsWanted.join(", ")}
                            onChange={handleChange}
                          />
                          <small className="text-muted">Separate multiple skills with commas</small>
                        </div>
                      </div>
                    )}

                    {/* SOCIAL LINKS SECTION */}
                    {activeSection === "social" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-share me-2"></i>
                          Social & Professional Links
                        </h4>
                        
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-github me-2"></i>GitHub
                          </label>
                          <input
                            type="url"
                            className="form-control"
                            placeholder="https://github.com/yourusername"
                            value={localFormData.socialLinks.github}
                            onChange={(e) => handleSocialChange("github", e.target.value)}
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-linkedin me-2"></i>LinkedIn
                          </label>
                          <input
                            type="url"
                            className="form-control"
                            placeholder="https://linkedin.com/in/yourusername"
                            value={localFormData.socialLinks.linkedin}
                            onChange={(e) => handleSocialChange("linkedin", e.target.value)}
                          />
                        </div>

                        <div className="mb-4">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-briefcase me-2"></i>Portfolio
                          </label>
                          <input
                            type="url"
                            className="form-control"
                            placeholder="https://yourportfolio.com"
                            value={localFormData.socialLinks.portfolio}
                            onChange={(e) => handleSocialChange("portfolio", e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    {/* EDUCATION SECTION */}
                    {activeSection === "education" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-book me-2"></i>
                          Education
                        </h4>
                        {localFormData.education.map((edu, index) => (
                          <div key={index} className="border rounded-3 p-3 mb-3 bg-light">
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Degree</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., B.Tech in Computer Science"
                                  value={edu.degree}
                                  onChange={(e) => handleItemChange("education", index, "degree", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">College/University</label>
                                <input
                                  className="form-control"
                                  placeholder="Institution name"
                                  value={edu.college}
                                  onChange={(e) => handleItemChange("education", index, "college", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Year</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., 2023"
                                  value={edu.year}
                                  onChange={(e) => handleItemChange("education", index, "year", e.target.value)}
                                />
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm mt-2"
                              onClick={() => handleRemoveItem("education", index)}
                            >
                              <i className="bi bi-trash me-1"></i> Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-outline-primary"
                          onClick={() => handleAddItem("education", { degree: "", college: "", year: "" })}
                        >
                          <i className="bi bi-plus-lg me-1"></i> Add Education
                        </button>
                      </div>
                    )}

                    {/* EXPERIENCE SECTION */}
                    {activeSection === "experience" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-briefcase me-2"></i>
                          Work Experience
                        </h4>
                        {localFormData.experience.map((exp, index) => (
                          <div key={index} className="border rounded-3 p-3 mb-3 bg-light">
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Job Title</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., Senior Software Engineer"
                                  value={exp.title}
                                  onChange={(e) => handleItemChange("experience", index, "title", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Company</label>
                                <input
                                  className="form-control"
                                  placeholder="Company name"
                                  value={exp.company}
                                  onChange={(e) => handleItemChange("experience", index, "company", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Years</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., 3"
                                  value={exp.years}
                                  onChange={(e) => handleItemChange("experience", index, "years", e.target.value)}
                                />
                              </div>
                              <div className="col-12 mb-2">
                                <label className="form-label small fw-semibold">Description</label>
                                <textarea
                                  className="form-control"
                                  rows="3"
                                  placeholder="Describe your responsibilities and achievements..."
                                  value={exp.description}
                                  onChange={(e) => handleItemChange("experience", index, "description", e.target.value)}
                                />
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm mt-2"
                              onClick={() => handleRemoveItem("experience", index)}
                            >
                              <i className="bi bi-trash me-1"></i> Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-outline-primary"
                          onClick={() => handleAddItem("experience", {
                            title: "",
                            company: "",
                            years: "",
                            description: "",
                          })}
                        >
                          <i className="bi bi-plus-lg me-1"></i> Add Experience
                        </button>
                      </div>
                    )}

                    {/* PROJECTS SECTION */}
                    {activeSection === "projects" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-folder me-2"></i>
                          Projects
                        </h4>
                        {localFormData.projects.map((proj, index) => (
                          <div key={index} className="border rounded-3 p-3 mb-3 bg-light">
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Project Title</label>
                                <input
                                  className="form-control"
                                  placeholder="Project name"
                                  value={proj.title}
                                  onChange={(e) => handleItemChange("projects", index, "title", e.target.value)}
                                />
                              </div>
                              <div className="col-12 mb-2">
                                <label className="form-label small fw-semibold">Description</label>
                                <textarea
                                  className="form-control"
                                  rows="2"
                                  placeholder="Brief description of the project"
                                  value={proj.description}
                                  onChange={(e) => handleItemChange("projects", index, "description", e.target.value)}
                                />
                              </div>
                              <div className="col-12 mb-2">
                                <label className="form-label small fw-semibold">Tech Stack</label>
                                <input
                                  className="form-control"
                                  placeholder="React, Node.js, MongoDB (comma separated)"
                                  value={proj.techStack?.join(", ")}
                                  onChange={(e) =>
                                    handleItemChange(
                                      "projects",
                                      index,
                                      "techStack",
                                      e.target.value.split(",").map((t) => t.trim())
                                    )
                                  }
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">GitHub URL</label>
                                <input
                                  className="form-control"
                                  placeholder="https://github.com/..."
                                  value={proj.github}
                                  onChange={(e) => handleItemChange("projects", index, "github", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Live Demo URL</label>
                                <input
                                  className="form-control"
                                  placeholder="https://..."
                                  value={proj.live}
                                  onChange={(e) => handleItemChange("projects", index, "live", e.target.value)}
                                />
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm mt-2"
                              onClick={() => handleRemoveItem("projects", index)}
                            >
                              <i className="bi bi-trash me-1"></i> Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-outline-primary"
                          onClick={() => handleAddItem("projects", {
                            title: "",
                            description: "",
                            techStack: [],
                            github: "",
                            live: "",
                          })}
                        >
                          <i className="bi bi-plus-lg me-1"></i> Add Project
                        </button>
                      </div>
                    )}

                    {/* CERTIFICATIONS SECTION */}
                    {activeSection === "certifications" && (
                      <div className="animate__animated animate__fadeIn">
                        <h4 className="mb-4 text-primary">
                          <i className="bi bi-patch-check me-2"></i>
                          Certifications
                        </h4>
                        {localFormData.certifications.map((cert, index) => (
                          <div key={index} className="border rounded-3 p-3 mb-3 bg-light">
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Certificate Name</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., AWS Certified Solutions Architect"
                                  value={cert.name}
                                  onChange={(e) => handleItemChange("certifications", index, "name", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Issuer</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., Amazon, Google, Microsoft"
                                  value={cert.issuer}
                                  onChange={(e) => handleItemChange("certifications", index, "issuer", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Year</label>
                                <input
                                  className="form-control"
                                  placeholder="e.g., 2024"
                                  value={cert.year}
                                  onChange={(e) => handleItemChange("certifications", index, "year", e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 mb-2">
                                <label className="form-label small fw-semibold">Credential URL</label>
                                <input
                                  className="form-control"
                                  placeholder="https://..."
                                  value={cert.credentialUrl}
                                  onChange={(e) => handleItemChange("certifications", index, "credentialUrl", e.target.value)}
                                />
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm mt-2"
                              onClick={() => handleRemoveItem("certifications", index)}
                            >
                              <i className="bi bi-trash me-1"></i> Remove
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-outline-primary"
                          onClick={() => handleAddItem("certifications", {
                            name: "",
                            issuer: "",
                            year: "",
                            credentialUrl: "",
                          })}
                        >
                          <i className="bi bi-plus-lg me-1"></i> Add Certification
                        </button>
                      </div>
                    )}

                    {/* Form Actions */}
                    <div className="d-flex gap-2 justify-content-end mt-4 pt-3 border-top">
                      <button type="button" className="btn btn-outline-secondary px-4" onClick={onCancel}>
                        <i className="bi bi-x-lg me-1"></i> Cancel
                      </button>
                      <button type="submit" className="btn btn-primary px-4">
                        <i className="bi bi-check-lg me-1"></i> Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get section counts
function getSectionCount(formData, sectionId) {
  switch(sectionId) {
    case 'education': return formData.education?.length || 0;
    case 'experience': return formData.experience?.length || 0;
    case 'projects': return formData.projects?.length || 0;
    case 'certifications': return formData.certifications?.length || 0;
    default: return 0;
  }
}