// // components/Footer.js
// import React from 'react';
// import { FaHeart, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   const quickLinks = [
//     { name: 'Explore Users', href: '/explore' },
//     { name: 'My Requests', href: '/requests' },
//     { name: 'Sent Requests', href: '/sent' },
//     { name: 'Profile', href: '/profile' },
//   ];

//   const supportLinks = [
//     { name: 'Help Center', href: '/help' },
//     { name: 'Privacy Policy', href: '/privacy' },
//     { name: 'Terms of Use', href: '/terms' },
//     { name: 'Contact Us', href: '/contact' },
//   ];

//   const socialLinks = [
//     { icon: FaGithub, href: '#', label: 'GitHub' },
//     { icon: FaTwitter, href: '#', label: 'Twitter' },
//     { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
//   ];

//   return (
//     <footer className="bg-card border-top mt-auto">
//       <div className="container py-5">
//         <div className="row g-4">
//           {/* BRAND SECTION */}
//           <div className="col-md-4">
//             <h2 className="text-primary fw-bold mb-3">SkillExchange</h2>
//             <p className="text-secondary mb-4">
//               Connect, learn, and exchange skills with people around the world.
//               Join our community of learners and teachers today!
//             </p>
//             <div className="d-flex gap-3">
//               {socialLinks.map((social, idx) => {
//                 const Icon = social.icon;
//                 return (
//                   <a
//                     key={idx}
//                     href={social.href}
//                     className="text-secondary-hover"
//                     aria-label={social.label}
//                     style={{ transition: 'color 0.2s' }}
//                   >
//                     <Icon size={20} />
//                   </a>
//                 );
//               })}
//             </div>
//           </div>

//           {/* QUICK LINKS */}
//           <div className="col-md-4">
//             <h3 className="h6 fw-bold mb-3">Quick Links</h3>
//             <ul className="list-unstyled">
//               {quickLinks.map((link, idx) => (
//                 <li key={idx} className="mb-2">
//                   <a href={link.href} className="text-secondary text-decoration-none link-hover">
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* SUPPORT / INFO */}
//           <div className="col-md-4">
//             <h3 className="h6 fw-bold mb-3">Support</h3>
//             <ul className="list-unstyled">
//               {supportLinks.map((link, idx) => (
//                 <li key={idx} className="mb-2">
//                   <a href={link.href} className="text-secondary text-decoration-none link-hover">
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* NEWSLETTER SECTION */}
//         <div className="row mt-5 pt-3">
//           <div className="col-12">
//             <div className="card-custom p-4">
//               <div className="row align-items-center">
//                 <div className="col-md-6 mb-3 mb-md-0">
//                   <h5 className="mb-1">Stay Updated</h5>
//                   <p className="text-secondary mb-0">Get the latest updates and skill exchange tips</p>
//                 </div>
//                 <div className="col-md-6">
//                   <div className="input-group">
//                     <input
//                       type="email"
//                       className="form-control"
//                       placeholder="Your email address"
//                       aria-label="Email for newsletter"
//                     />
//                     <button className="btn btn-primary" type="button">
//                       Subscribe
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM BAR */}
//         <div className="border-top mt-5 pt-4">
//           <div className="row align-items-center">
//             <div className="col-md-6 text-center text-md-start">
//               <p className="text-secondary small mb-0">
//                 © {currentYear} SkillExchange. All rights reserved.
//               </p>
//             </div>
//             <div className="col-md-6 text-center text-md-end">
//               <p className="text-secondary small mb-0">
//                 Built with <FaHeart className="text-danger mx-1" /> for learners and teachers
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }




// components/layout/Footer.js
import { FaHeart, FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const quickLinks = [
    { name: "Explore Users", path: "/explore" },
    { name: "My Requests", path: "/requests" },
    { name: "Sent Requests", path: "/sent" },
    { name: "My Profile", path: "/profile" },
  ];

  const supportLinks = [
    { name: "Help Center", path: "/help" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Use", path: "/terms" },
    { name: "Contact Us", path: "/contact" },
  ];

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com", label: "GitHub", color: "#333" },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter", color: "#1DA1F2" },
    { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn", color: "#0077B5" },
    { icon: FaEnvelope, href: "mailto:hello@skillexchange.com", label: "Email", color: "#EA4335" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-white border-top mt-auto">
      <div className="container py-5">
        {/* Main Footer Content */}
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-md-4">
            <h2 className="text-primary fw-bold mb-3" style={{ cursor: "pointer" }} onClick={() => handleNavigation("/")}>
              SkillExchange
            </h2>
            <p className="text-secondary mb-4">
              Connect, learn, and exchange skills with people around the world.
              Join our community of learners and teachers today!
            </p>
            <div className="d-flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-hover"
                    aria-label={social.label}
                    style={{ transition: "color 0.2s" }}
                  >
                    <Icon size={22} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              {quickLinks.map((link, idx) => (
                <li key={idx} className="mb-2">
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="btn btn-link text-secondary text-decoration-none p-0 link-hover"
                    style={{ transition: "color 0.2s" }}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Support</h5>
            <ul className="list-unstyled">
              {supportLinks.map((link, idx) => (
                <li key={idx} className="mb-2">
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="btn btn-link text-secondary text-decoration-none p-0 link-hover"
                    style={{ transition: "color 0.2s" }}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="row mt-5 pt-3">
          <div className="col-12">
            <div className="card-custom p-4 bg-light">
              <div className="row align-items-center">
                <div className="col-md-6 mb-3 mb-md-0">
                  <h5 className="mb-1">Stay Updated</h5>
                  <p className="text-secondary mb-0">Get the latest updates and skill exchange tips</p>
                </div>
                <div className="col-md-6">
                  <div className="input-group">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your email address"
                      aria-label="Email for newsletter"
                    />
                    <button className="btn btn-primary" type="button">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-top mt-5 pt-4">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <p className="text-secondary small mb-0">
                © {currentYear} SkillExchange. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="text-secondary small mb-0">
                Built with <FaHeart className="text-danger mx-1" /> for learners and teachers
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}