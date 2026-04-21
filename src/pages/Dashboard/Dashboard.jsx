// pages/Dashboard.js
import { useState, useEffect } from "react";
import { 
  FiTrendingUp, FiUsers, FiAward, FiClock, FiCalendar, 
  FiStar, FiMessageSquare, FiBriefcase, FiBookOpen, 
  FiTarget, FiShield, FiUserPlus, FiArrowRight, FiZap,
  FiCheckCircle, FiGlobe, FiHeart, FiBarChart2
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Check if user is logged in (you can replace with actual auth check)
  useEffect(() => {
    // Example: check localStorage or auth state
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // Sample data for skills
  const popularSkills = [
    { name: "Web Development", learners: 1245, mentors: 89, icon: FiBriefcase },
    { name: "Data Science", learners: 892, mentors: 45, icon: FiBarChart2 },
    { name: "Digital Marketing", learners: 1567, mentors: 112, icon: FiTrendingUp },
    { name: "Graphic Design", learners: 2341, mentors: 156, icon: FiBookOpen },
  ];

  const testimonials = [
    { name: "Sarah Johnson", skill: "Web Development", text: "This platform transformed my career! Found an amazing mentor who helped me land my dream job.", rating: 5, avatar: "SJ" },
    { name: "Michael Chen", skill: "Data Science", text: "Learned Python and ML in just 3 months. The skill exchange system is brilliant!", rating: 5, avatar: "MC" },
    { name: "Emma Rodriguez", skill: "UI/UX Design", text: "Best decision ever! The community is supportive and the learning resources are top-notch.", rating: 5, avatar: "ER" },
  ];

  const features = [
    { icon: FiTarget, title: "Personalized Learning", desc: "Get customized learning paths based on your goals" },
    { icon: FiUsers, title: "Expert Mentors", desc: "Learn from industry professionals with real experience" },
    { icon: FiAward, title: "Earn Certificates", desc: "Get recognized for your skills with verified certificates" },
    { icon: FiClock, title: "Flexible Schedule", desc: "Learn at your own pace, anytime anywhere" },
  ];

  const stats = [
    { value: "10K+", label: "Active Learners", icon: FiUsers, color: "#3498db" },
    { value: "500+", label: "Expert Mentors", icon: FiAward, color: "#27ae60" },
    { value: "50+", label: "Skills Available", icon: FiBookOpen, color: "#e74c3c" },
    { value: "95%", label: "Success Rate", icon: FiTrendingUp, color: "#f39c12" },
  ];

  const upcomingEvents = [
    { title: "Web Development Workshop", date: "Dec 15, 2024", time: "2:00 PM", attendees: 45 },
    { title: "Data Science Webinar", date: "Dec 18, 2024", time: "4:00 PM", attendees: 78 },
    { title: "UI/UX Design Bootcamp", date: "Dec 20, 2024", time: "10:00 AM", attendees: 112 },
  ];

  const CTASection = ({ title, description, buttonText, gradient, icon: Icon }) => (
    <div className="text-center p-4" style={{
      background: gradient,
      borderRadius: "16px",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute",
        top: "-50%",
        right: "-10%",
        width: "200px",
        height: "200px",
        background: "rgba(255,255,255,0.1)",
        borderRadius: "50%"
      }} />
      <Icon size={48} style={{ color: "white", marginBottom: "16px" }} />
      <h4 style={{ color: "white", fontWeight: "700", marginBottom: "12px" }}>{title}</h4>
      <p style={{ color: "rgba(255,255,255,0.9)", marginBottom: "20px" }}>{description}</p>
      <Link to="/register">
        <button style={{
          background: "white",
          color: gradient.includes("#3498db") ? "#3498db" : "#e74c3c",
          border: "none",
          padding: "12px 28px",
          borderRadius: "50px",
          fontWeight: "600",
          transition: "all 0.3s",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
          {buttonText} <FiArrowRight style={{ marginLeft: "8px", verticalAlign: "middle" }} />
        </button>
      </Link>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Hero Section with CTA */}
      <div style={{
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        padding: "60px 0",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "500px",
          height: "500px",
          background: "rgba(52, 152, 219, 0.2)",
          borderRadius: "50%",
          filter: "blur(60px)"
        }} />
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7" style={{ zIndex: 2 }}>
              <h1 style={{ 
                color: "white", 
                fontSize: "3.5rem", 
                fontWeight: "800",
                marginBottom: "20px"
              }}>
                Master New Skills Through<br />
                <span style={{ 
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}>
                  Skill Exchange
                </span>
              </h1>
              <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.2rem", marginBottom: "30px" }}>
                Join a community of learners and experts. Share your knowledge, learn new skills, 
                and accelerate your career growth.
              </p>
              {!isLoggedIn && (
                <Link to="/register">
                  <button style={{
                    background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                    color: "white",
                    border: "none",
                    padding: "14px 32px",
                    borderRadius: "50px",
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    transition: "all 0.3s",
                    cursor: "pointer",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                    Create Free Account <FiArrowRight style={{ marginLeft: "8px" }} />
                  </button>
                </Link>
              )}
            </div>
            <div className="col-lg-5" style={{ zIndex: 2 }}>
              <div style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "20px",
                padding: "30px",
                backdropFilter: "blur(10px)"
              }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
                  <FiZap size={30} style={{ color: "#f39c12", marginRight: "15px" }} />
                  <div>
                    <h5 style={{ color: "white", marginBottom: "5px" }}>Limited Time Offer</h5>
                    <p style={{ color: "rgba(255,255,255,0.8)", margin: 0 }}>Get 3 months premium access FREE</p>
                  </div>
                </div>
                <div style={{ height: "2px", background: "rgba(255,255,255,0.2)", marginBottom: "20px" }} />
                <div className="d-flex justify-content-between">
                  <div>
                    <h4 style={{ color: "#f39c12", fontWeight: "700" }}>$0</h4>
                    <small style={{ color: "rgba(255,255,255,0.7)" }}>For first 3 months</small>
                  </div>
                  <div>
                    <h4 style={{ color: "white", fontWeight: "700" }}>$19.99</h4>
                    <small style={{ color: "rgba(255,255,255,0.7)" }}>After trial</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Stats Section with CTA */}
        <div className="row mb-5">
          {stats.map((stat, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "25px",
                textAlign: "center",
                transition: "all 0.3s",
                cursor: "pointer",
                boxShadow: hoveredCard === `stat-${index}` ? "0 10px 30px rgba(0,0,0,0.1)" : "0 2px 10px rgba(0,0,0,0.05)"
              }}
              onMouseEnter={() => setHoveredCard(`stat-${index}`)}
              onMouseLeave={() => setHoveredCard(null)}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  margin: "0 auto 15px",
                  background: `${stat.color}20`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <stat.icon size={30} color={stat.color} />
                </div>
                <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#2c3e50", marginBottom: "5px" }}>{stat.value}</h2>
                <p style={{ color: "#7f8c8d", margin: 0 }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Skills Section with CTA */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 style={{ fontWeight: "700", color: "#2c3e50" }}>Popular Skills to Learn</h2>
              <p style={{ color: "#7f8c8d" }}>Join thousands of learners mastering new skills</p>
            </div>
            {!isLoggedIn && (
              <Link to="/register">
                <button style={{
                  background: "none",
                  border: "2px solid #3498db",
                  color: "#3498db",
                  padding: "8px 20px",
                  borderRadius: "50px",
                  fontWeight: "600",
                  transition: "all 0.3s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#3498db";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "none";
                  e.currentTarget.style.color = "#3498db";
                }}>
                  View All Skills
                </button>
              </Link>
            )}
          </div>
          <div className="row">
            {popularSkills.map((skill, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "20px",
                  transition: "all 0.3s",
                  cursor: "pointer",
                  boxShadow: hoveredCard === `skill-${index}` ? "0 10px 30px rgba(0,0,0,0.1)" : "0 2px 10px rgba(0,0,0,0.05)"
                }}
                onMouseEnter={() => setHoveredCard(`skill-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}>
                  <skill.icon size={40} color="#3498db" style={{ marginBottom: "15px" }} />
                  <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>{skill.name}</h5>
                  <p style={{ fontSize: "0.9rem", color: "#7f8c8d", marginBottom: "5px" }}>
                    <FiUsers size={14} /> {skill.learners} learners
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "#7f8c8d" }}>
                    <FiAward size={14} /> {skill.mentors} mentors
                  </p>
                  {!isLoggedIn && (
                    <div style={{ marginTop: "15px" }}>
                      <small style={{ color: "#3498db", fontWeight: "600" }}>Join to learn →</small>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner - Mid Page */}
        {!isLoggedIn && (
          <div className="mb-5" style={{
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            borderRadius: "20px",
            padding: "50px",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute",
              top: "-30%",
              right: "-10%",
              width: "300px",
              height: "300px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%"
            }} />
            <div className="row align-items-center">
              <div className="col-md-8">
                <h3 style={{ color: "white", fontWeight: "700", marginBottom: "15px" }}>
                  Ready to Start Your Learning Journey?
                </h3>
                <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", marginBottom: 0 }}>
                  Create your free account today and get access to all features!
                </p>
              </div>
              <div className="col-md-4 text-md-end">
                <Link to="/register">
                  <button style={{
                    background: "white",
                    color: "#667eea",
                    border: "none",
                    padding: "14px 32px",
                    borderRadius: "50px",
                    fontWeight: "600",
                    fontSize: "1rem",
                    transition: "all 0.3s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                    Get Started <FiArrowRight style={{ marginLeft: "8px" }} />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div className="mb-5">
          <div className="text-center mb-4">
            <h2 style={{ fontWeight: "700", color: "#2c3e50" }}>Why Choose SkillExchange?</h2>
            <p style={{ color: "#7f8c8d" }}>Everything you need to accelerate your career growth</p>
          </div>
          <div className="row">
            {features.map((feature, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "25px",
                  textAlign: "center",
                  transition: "all 0.3s",
                  height: "100%",
                  boxShadow: hoveredCard === `feature-${index}` ? "0 10px 30px rgba(0,0,0,0.1)" : "0 2px 10px rgba(0,0,0,0.05)"
                }}
                onMouseEnter={() => setHoveredCard(`feature-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}>
                  <div style={{
                    width: "70px",
                    height: "70px",
                    margin: "0 auto 20px",
                    background: "#3498db20",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <feature.icon size={35} color="#3498db" />
                  </div>
                  <h5 style={{ fontWeight: "600", marginBottom: "10px" }}>{feature.title}</h5>
                  <p style={{ color: "#7f8c8d", fontSize: "0.9rem" }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events & Testimonials Row */}
        <div className="row mb-5">
          {/* Upcoming Events */}
          <div className="col-md-6 mb-4">
            <div style={{
              background: "white",
              borderRadius: "20px",
              padding: "25px",
              height: "100%"
            }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 style={{ fontWeight: "700", margin: 0 }}>Upcoming Events</h4>
                <FiCalendar color="#3498db" size={24} />
              </div>
              {upcomingEvents.map((event, index) => (
                <div key={index} style={{
                  padding: "15px",
                  borderBottom: index < upcomingEvents.length - 1 ? "1px solid #ecf0f1" : "none"
                }}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 style={{ fontWeight: "600", marginBottom: "5px" }}>{event.title}</h6>
                      <small style={{ color: "#7f8c8d" }}>{event.date} • {event.time}</small>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <small style={{ color: "#3498db" }}>{event.attendees} attending</small>
                      {!isLoggedIn && (
                        <div>
                          <small style={{ color: "#e74c3c", fontSize: "0.75rem" }}>Sign up to join</small>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {!isLoggedIn && (
                <div className="text-center mt-3">
                  <Link to="/register">
                    <button style={{
                      background: "none",
                      border: "1px solid #3498db",
                      color: "#3498db",
                      padding: "6px 20px",
                      borderRadius: "50px",
                      fontSize: "0.9rem",
                      transition: "all 0.3s"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#3498db";
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "none";
                      e.currentTarget.style.color = "#3498db";
                    }}>
                      Create Account to Join
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Testimonials */}
          <div className="col-md-6 mb-4">
            <div style={{
              background: "white",
              borderRadius: "20px",
              padding: "25px",
              height: "100%"
            }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 style={{ fontWeight: "700", margin: 0 }}>Success Stories</h4>
                <FiHeart color="#e74c3c" size={24} />
              </div>
              {testimonials.map((testimonial, index) => (
                <div key={index} style={{
                  padding: "15px",
                  borderBottom: index < testimonials.length - 1 ? "1px solid #ecf0f1" : "none"
                }}>
                  <div className="d-flex mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar key={i} size={16} color="#f39c12" fill="#f39c12" style={{ marginRight: "2px" }} />
                    ))}
                  </div>
                  <p style={{ color: "#34495e", fontSize: "0.95rem", fontStyle: "italic" }}>"{testimonial.text}"</p>
                  <div className="d-flex align-items-center">
                    <div style={{
                      width: "40px",
                      height: "40px",
                      background: "#3498db",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: "600",
                      marginRight: "10px"
                    }}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <strong style={{ fontSize: "0.9rem" }}>{testimonial.name}</strong>
                      <p style={{ fontSize: "0.8rem", color: "#7f8c8d", margin: 0 }}>{testimonial.skill}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        {!isLoggedIn ? (
          <div style={{
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
            borderRadius: "20px",
            padding: "60px 40px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute",
              top: "-20%",
              left: "-10%",
              width: "300px",
              height: "300px",
              background: "rgba(52, 152, 219, 0.2)",
              borderRadius: "50%"
            }} />
            <div style={{
              position: "absolute",
              bottom: "-30%",
              right: "-10%",
              width: "400px",
              height: "400px",
              background: "rgba(52, 152, 219, 0.1)",
              borderRadius: "50%"
            }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <h2 style={{ color: "white", fontWeight: "800", fontSize: "2rem", marginBottom: "15px" }}>
                Don't Miss Out on This Opportunity!
              </h2>
              <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", marginBottom: "30px", maxWidth: "600px", margin: "0 auto 30px" }}>
                Join thousands of successful learners who transformed their careers through SkillExchange
              </p>
              <Link to="/register">
                <button style={{
                  background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
                  color: "white",
                  border: "none",
                  padding: "16px 40px",
                  borderRadius: "50px",
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  transition: "all 0.3s",
                  cursor: "pointer",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                  Create Free Account Now <FiUserPlus style={{ marginLeft: "8px", verticalAlign: "middle" }} />
                </button>
              </Link>
              <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "20px", fontSize: "0.9rem" }}>
                ✓ No credit card required ✓ Cancel anytime ✓ 14-day money-back guarantee
              </p>
            </div>
          </div>
        ) : (
          <div style={{
            background: "#27ae60",
            borderRadius: "20px",
            padding: "40px",
            textAlign: "center",
            color: "white"
          }}>
            <FiCheckCircle size={48} style={{ marginBottom: "20px" }} />
            <h3>Welcome back! Continue your learning journey</h3>
            <p>Check out new skills and upcoming events personalized for you</p>
          </div>
        )}
      </div>
    </div>
  );
}