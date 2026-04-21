// pages/Home/HeroSection.js
import { FiSearch, FiTrendingUp, FiUsers, FiAward } from "react-icons/fi";
import { useState } from "react";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const popularSkills = [
    { name: "React", color: "#61DAFB", bg: "rgba(97, 218, 251, 0.1)" },
    { name: "UI Design", color: "#8B5CF6", bg: "rgba(139, 92, 246, 0.1)" },
    { name: "Node.js", color: "#68A063", bg: "rgba(104, 163, 99, 0.1)" },
    { name: "Python", color: "#3776AB", bg: "rgba(55, 118, 171, 0.1)" },
    { name: "Digital Marketing", color: "#E94057", bg: "rgba(233, 64, 87, 0.1)" },
  ];

  const stats = [
    { icon: FiUsers, value: "10K+", label: "Active Learners" },
    { icon: FiTrendingUp, value: "500+", label: "Skills Shared" },
    { icon: FiAward, value: "98%", label: "Success Rate" },
  ];

  // Option 1: Using an image URL (replace with your actual image URL)
  const backgroundImageUrl = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80";
  
  // Option 2: Local image (uncomment and use if you have a local image)
  // import bgImage from "../../public/images/hero-bg.jpg"; // Adjust path as needed
  // const backgroundImageUrl = bgImage;

  return (
    <div className="w-100 position-relative overflow-hidden" style={{
      
      height: "100vh",
      maxHeight: "90vh",
      display: "flex",
      // alignItems: "center",
      alignItems: "flex-start",
      position: "relative"
    }}>
      
      {/* Background Image with Overlay */}
      <div
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: `url(${backgroundImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 0
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div
          className="position-absolute w-100 h-100"
          style={{
            background: "linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 100%)",
            zIndex: 1
          }}
        ></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100" style={{ overflow: "hidden", zIndex: 1 }}>
        <div className="position-absolute rounded-circle" style={{
          width: "300px",
          height: "300px",
          background: "linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.15))",
          top: "10%",
          right: "5%",
          filter: "blur(60px)"
        }}></div>
        <div className="position-absolute rounded-circle" style={{
          width: "400px",
          height: "400px",
          background: "linear-gradient(135deg, rgba(236, 72, 153, 0.12), rgba(245, 158, 11, 0.12))",
          bottom: "10%",
          left: "0%",
          filter: "blur(80px)"
        }}></div>
      </div>

      <div className="container position-relative py-5" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
          <div className="col-lg-7 mx-auto text-center">
            
            {/* Badge */}
            <div className="mb-4 animate__animated animate__fadeInUp">
              <span className="badge px-3 py-2 rounded-pill" style={{
                background: "linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(139, 92, 246, 0.25))",
                color: "#fff",
                backdropFilter: "blur(10px)",
                fontSize: "0.875rem",
                fontWeight: 500,
                border: "1px solid rgba(255,255,255,0.2)"
              }}>
                🌟 Join 10,000+ learners today
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="display-4 fw-bold mb-4 animate__animated animate__fadeInUp" style={{
              color: "#fff",
              letterSpacing: "-0.02em",
              textShadow: "0 2px 10px rgba(0,0,0,0.3)"
            }}>
              Find people who can teach<br />
              <span style={{ 
                background: "linear-gradient(135deg, #60A5FA, #A78BFA)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                what you want to learn
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="lead mb-5 animate__animated animate__fadeInUp" style={{
              color: "rgba(255,255,255,0.9)",
              fontSize: "1.25rem",
              maxWidth: "600px",
              margin: "0 auto",
              textShadow: "0 1px 5px rgba(0,0,0,0.2)"
            }}>
              Exchange skills and grow together with our global community of passionate learners
            </p>
            
            {/* Search Bar */}
            <div className="animate__animated animate__fadeInUp animate__delay-1s">
              <div className="position-relative" style={{ maxWidth: "650px", margin: "0 auto" }}>
                <div className="card border-0 shadow-lg" style={{
                  borderRadius: "60px",
                  background: "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.3)"
                }}>
                  <div className="d-flex align-items-center p-1">
                    <FiSearch className="ms-4" style={{ color: "var(--text-secondary)", fontSize: "1.25rem" }} />
                    <input
                      type="text"
                      className="flex-grow-1 border-0 px-3 py-3"
                      placeholder="Search skills, users, or topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        background: "transparent",
                        color: "var(--text-primary)",
                        outline: "none",
                        fontSize: "1rem"
                      }}
                    />
                    <button className="btn px-4 py-2 me-1 rounded-pill fw-semibold" style={{
                      background: "linear-gradient(135deg, var(--primary-color), var(--secondary-color))",
                      color: "white",
                      border: "none",
                      transition: "transform 0.2s, box-shadow 0.2s"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 8px 20px rgba(59, 130, 246, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}>
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Skills Tags */}
            <div className="mt-5 animate__animated animate__fadeInUp animate__delay-2s">
              <p className="mb-3" style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem" }}>
                🔥 Popular skills right now
              </p>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                {popularSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 rounded-pill"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: skill.color,
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.3s",
                      border: `1px solid ${skill.color}40`,
                      backdropFilter: "blur(5px)"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.background = `rgba(255,255,255,0.25)`;
                      e.target.style.boxShadow = `0 4px 12px ${skill.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.background = "rgba(255,255,255,0.15)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}