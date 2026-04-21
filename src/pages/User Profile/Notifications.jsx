import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchNotificationById,
  fetchNotifications,
  markAllAsRead,
  markAsRead,
  markAsUnread,
} from "../../features/auth/notificationSlice";
import { fetchUserById } from "../../features/auth/userSlice";

export default function Notifications() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: notifications, loading } = useSelector(
    (state) => state.notifications
  );
  const [filter, setFilter] = useState("all");
  const { selected, detailLoading } = useSelector(
    (state) => state.notifications
  );
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [senderDetails, setSenderDetails] = useState(null);
  const [receiverDetails, setReceiverDetails] = useState(null);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      dispatch(markAsRead(notification._id));
    }

    if (notification.meta?.requestId) {
      sessionStorage.setItem('highlightRequestId', notification.meta.requestId);
      
      let tab = "receive";
      
      switch (notification.type) {
        case "request_accepted":
          tab = "accept";
          break;
        case "request_counter":
          tab = "receive";
          break;
        case "request_completed":
          tab = "completed";
          break;
        case "request_rejected":
          tab = "rejected";
          break;
        case "request_cancelled":
          tab = "cancel";
          break;
        default:
          tab = "receive";
      }
      
      navigate(`/requests?tab=${tab}&highlight=${notification.meta.requestId}`);
    }
  };

const handleViewRequest = async (notification, e) => {
  e.stopPropagation();
  setModalLoading(true);
  setShowRequestModal(true);

  try {
    const res = await dispatch(fetchNotificationById(notification._id)).unwrap();

    const request = res.meta?.requestId;
    const sender = res.meta?.senderId;
    const receiver = res.meta?.requestId?.receiver;

    setSelectedRequest(request);
    setSenderDetails(sender);
    setReceiverDetails(receiver);

  } catch (error) {
    console.error("Error fetching request details:", error);
  } finally {
    setModalLoading(false);
  }
};

  const getNotificationIcon = (type) => {
    switch(type) {
      case "request_accepted":
        return { icon: "bi-check-circle-fill", color: "success", bg: "success-light" };
      case "request_counter":
        return { icon: "bi-arrow-left-right", color: "warning", bg: "warning-light" };
      case "request_completed":
        return { icon: "bi-trophy-fill", color: "info", bg: "info-light" };
      case "request_rejected":
        return { icon: "bi-x-circle-fill", color: "danger", bg: "danger-light" };
      case "request_cancelled":
        return { icon: "bi-slash-circle", color: "secondary", bg: "secondary-light" };
      case "request_sent":
        return { icon: "bi-send-fill", color: "primary", bg: "primary-light" };
      default:
        return { icon: "bi-bell-fill", color: "primary", bg: "primary-light" };
    }
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };
    
    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;
      }
    }
    return 'just now';
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === "unread") return !notification.isRead;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case "pending": return "bg-warning";
      case "accepted": return "bg-primary";
      case "completed": return "bg-success";
      case "rejected": return "bg-danger";
      case "cancelled": return "bg-secondary";
      default: return "bg-secondary";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "pending": return "bi-clock-history";
      case "accepted": return "bi-check-circle";
      case "completed": return "bi-trophy";
      case "rejected": return "bi-x-circle";
      case "cancelled": return "bi-x-octagon";
      default: return "bi-question-circle";
    }
  };

  const getTabFromStatus = (req) => {
  if (req.status === "accepted") return "accept";
  if (req.status === "completed") return "completed";
  if (req.status === "rejected") return "rejected";
  if (req.status === "cancelled") return "cancel";
  
  // pending logic
  if (req.currentStep === "receiver_action") return "receive";
  if (req.currentStep === "sender_action") return "send";

  return "receive";
};

  const renderRequestModal = () => {
    const request = selectedRequest;
    const sender = senderDetails;
    
    return (
      <>
        <div className="modal fade show d-block" style={{ zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content rounded-4 border-0 shadow-xl">
              <div className="modal-header border-0 pt-4 px-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <div className="d-flex align-items-center gap-2">
                  <div className="modal-icon">
                    <i className="bi bi-file-text-fill text-white fs-3"></i>
                  </div>
                  <h5 className="modal-title fw-bold fs-4 text-white">Request Details</h5>
                </div>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => {
                    setShowRequestModal(false);
                    setSelectedRequest(null);
                    setSenderDetails(null);
                    setReceiverDetails(null);
                  }}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body px-4 py-4">
                {modalLoading || detailLoading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted mt-3">Loading request details...</p>
                  </div>
                ) : request ? (
                  <>
                    {/* Request Header with Status */}
                    <div className="request-header mb-4">
                      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                        <div>
                          <h6 className="text-muted mb-2">
                            <i className="bi bi-info-circle me-2"></i>
                            Request Information
                          </h6>
                          <p className="mb-0 fs-5">{request.message || "Skill exchange request"}</p>
                        </div>
                        <div className="d-flex flex-column align-items-end gap-2">
                          <span className={`badge ${getStatusBadgeClass(request.status)} px-3 py-2 rounded-pill fs-6`}>
                            <i className={`bi ${getStatusIcon(request.status)} me-1`}></i>
                            {request.status?.toUpperCase()}
                          </span>
                          <small className="text-muted">
                            <i className="bi bi-calendar3 me-1"></i>
                            {new Date(request.createdAt).toLocaleString()}
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* Skills Exchange Section */}
                    <div className="skill-exchange-section mb-4">
                      <h6 className="fw-bold mb-3">
                        <i className="bi bi-arrow-left-right me-2 text-primary"></i>
                        Skills Exchange
                      </h6>
                      <div className="row g-4">
                        <div className="col-md-6">
                          <div className="skill-card offered">
                            <div className="skill-icon">
                              <i className="bi bi-gift-fill"></i>
                            </div>
                            <div>
                              <small className="text-muted d-block mb-1">Offering</small>
                              <strong className="fs-4 text-primary">{request.offeredSkill || "—"}</strong>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="skill-card requested">
                            <div className="skill-icon">
                              <i className="bi bi-star-fill"></i>
                            </div>
                            <div>
                              <small className="text-muted d-block mb-1">Requesting</small>
                              <strong className="fs-4 text-success">{request.requestedSkill || "—"}</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Users Information */}
                    <div className="users-section mb-4">
                      <h6 className="fw-bold mb-3">
                        <i className="bi bi-people-fill me-2 text-primary"></i>
                        Users Information
                      </h6>
                      <div className="row g-4">
                        <div className="col-md-6">
                          <div className="user-detail-card">
                            <div className="user-avatar">
                              <i className="bi bi-person-fill"></i>
                            </div>
                            <div className="user-info">
                              <h6 className="mb-1">Sender</h6>
                              <p className="mb-1 fw-bold">{sender?.name || "Unknown User"}</p>
                              <small className="text-muted">
                                <i className="bi bi-envelope me-1"></i>
                                {sender?.email || "No email"}
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="user-detail-card">
                            <div className="user-avatar">
                              <i className="bi bi-person-fill"></i>
                            </div>
                            <div className="user-info">
                              <h6 className="mb-1">Receiver</h6>
                              <p className="mb-1 fw-bold">{request.receiver?.name || "Current User"}</p>
                              <small className="text-muted">
                                <i className="bi bi-envelope me-1"></i>
                                {request.receiver?.email || "You"}
                              </small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Negotiation History */}
                    {request.negotiationHistory && request.negotiationHistory.length > 0 && (
                      <div className="negotiation-history mb-4">
                        <h6 className="fw-bold mb-3">
                          <i className="bi bi-chat-dots-fill me-2 text-primary"></i>
                          Negotiation History ({request.negotiationHistory.length} steps)
                        </h6>
                        <div className="timeline">
                          {request.negotiationHistory.map((step, index) => (
                            <div key={index} className={`timeline-item ${step.mode}`}>
                              <div className="timeline-badge">
                                <i className={`bi ${step.mode === 'proposal' ? 'bi-chat' : step.mode === 'accept' ? 'bi-check-circle' : 'bi-x-circle'}`}></i>
                              </div>
                              <div className="timeline-content">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                  <strong className={`text-${step.by === 'sender' ? 'primary' : 'success'}`}>
                                    {step.by === 'sender' ? 'Sender' : 'Receiver'}
                                  </strong>
                                  <small className="text-muted">
                                    {step.mode === 'proposal' ? 'Proposal' : step.mode === 'accept' ? 'Accepted' : 'Rejected'}
                                  </small>
                                </div>
                                {step.offeredSkill && (
                                  <p className="mb-1 small">
                                    <i className="bi bi-gift-fill me-1"></i>
                                    Offer: <strong>{step.offeredSkill}</strong>
                                  </p>
                                )}
                                {step.requestedSkill && (
                                  <p className="mb-1 small">
                                    <i className="bi bi-star-fill me-1"></i>
                                    Request: <strong>{step.requestedSkill}</strong>
                                  </p>
                                )}
                                {step.message && (
                                  <p className="mb-0 small text-muted">"{step.message}"</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Additional Information */}
                    <div className="additional-info">
                      <h6 className="fw-bold mb-3">
                        <i className="bi bi-info-circle-fill me-2 text-primary"></i>
                        Additional Information
                      </h6>
                      <div className="info-grid">
                        <div className="info-item">
                          <small className="text-muted d-block">Request ID</small>
                          <code className="small">{request._id}</code>
                        </div>
                        <div className="info-item">
                          <small className="text-muted d-block">Current Step</small>
                          <span className="badge bg-info">{request.currentStep || 'N/A'}</span>
                        </div>
                        <div className="info-item">
                          <small className="text-muted d-block">Last Updated</small>
                          <div>{new Date(request.updatedAt).toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-5">
                    <i className="bi bi-file-text fs-1 text-muted"></i>
                    <p className="text-muted mt-3">No request details available</p>
                  </div>
                )}
              </div>
              <div className="modal-footer border-0 pb-4 px-4 gap-3">
                <button
                  className="btn btn-light btn-lg rounded-pill px-5 hover-scale"
                  onClick={() => {
                    setShowRequestModal(false);
                    setSelectedRequest(null);
                    setSenderDetails(null);
                    setReceiverDetails(null);
                  }}
                >
                  Close
                </button>
                <button
                  className="btn btn-primary btn-lg rounded-pill px-5 hover-scale"
                  onClick={() => {
                    if (selectedRequest?._id) {
                      sessionStorage.setItem('highlightRequestId', selectedRequest._id);
                      navigate(`/requests/all?highlight=${selectedRequest._id}`);
                      setShowRequestModal(false);
                    }
                  }}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Go to Full Request
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
      </>
    );
  };

  const getNotificationTitle = (type) => {
    switch(type) {
      case "request_accepted": return "Request Accepted";
      case "request_counter": return "Counter Offer Received";
      case "request_completed": return "Exchange Completed";
      case "request_rejected": return "Request Rejected";
      case "request_cancelled": return "Request Cancelled";
      case "request_sent": return "New Request Received";
      default: return "Notification";
    }
  };



  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-9 col-lg-11 ms-sm-auto px-md-4">          
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">
              <i className="bi bi-bell-fill me-2 text-primary"></i>
              Notifications
              {unreadCount > 0 && (
                <span className="badge bg-primary ms-2 rounded-pill">{unreadCount}</span>
              )}
            </h1>
            <div className="btn-toolbar mb-2 mb-md-0">
              {unreadCount > 0 && (
                <button 
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => dispatch(markAllAsRead())}
                >
                  <i className="bi bi-check2-all me-1"></i>
                  Mark all as read
                </button>
              )}
              <button 
                className="btn btn-sm btn-outline-secondary"
                onClick={() => dispatch(fetchNotifications())}
              >
                <i className="bi bi-arrow-repeat me-1"></i>
                Refresh
              </button>
            </div>
          </div>

          <div className="mb-4">
            <div className="btn-group">
              <button
                className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-secondary"} rounded-pill me-2 px-4`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`btn ${filter === "unread" ? "btn-primary" : "btn-outline-secondary"} rounded-pill px-4`}
                onClick={() => setFilter("unread")}
              >
                Unread
                {unreadCount > 0 && (
                  <span className="ms-2 badge bg-light text-dark">{unreadCount}</span>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bell-slash fs-1 text-muted"></i>
              <p className="text-muted mt-3">No notifications to display</p>
            </div>
          ) : (
            <div className="notifications-list">
              {filteredNotifications.map((notification) => {
                const { icon, color, bg } = getNotificationIcon(notification.type);
                return (
                  <div
                    key={notification._id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`card mb-3 border-0 shadow-sm hover-shadow transition-all ${!notification.isRead ? 'border-start border-4 border-primary' : ''}`}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card-body p-4">
                      <div className="d-flex">
                        <div className={`flex-shrink-0 ${bg} rounded-circle p-3 me-3`}>
                          <i className={`bi ${icon} fs-4 text-${color}`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="flex-grow-1">
                              <h6 className={`mb-1 ${!notification.isRead ? 'fw-bold' : ''}`}>
                                {getNotificationTitle(notification.type)}
                              </h6>
                              <p className="text-muted small mb-2">{notification.message}</p>
                              <div className="d-flex gap-3 align-items-center flex-wrap">
                                <small className="text-muted">
                                  <i className="bi bi-clock me-1"></i>
                                  {getTimeAgo(notification.createdAt)}
                                </small>
                                {notification.meta?.requestId && (
                                  <button
                                    className="btn btn-sm btn-link text-primary p-0"
                                    onClick={(e) => handleViewRequest(notification, e)}
                                  >
                                    <i className="bi bi-eye me-1"></i>
                                    Quick View
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="d-flex flex-column align-items-end gap-2">
                              {!notification.isRead && (
                                <span className="badge bg-primary rounded-pill">New</span>
                              )}
                              <button
                                className="btn btn-sm btn-light rounded-pill"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (notification.isRead) {
                                    dispatch(markAsUnread(notification._id));
                                  } else {
                                    dispatch(markAsRead(notification._id));
                                  }
                                }}
                              >
                                <i className={`bi ${notification.isRead ? 'bi-envelope' : 'bi-envelope-open'} me-1`}></i>
                                {notification.isRead ? "Mark Unread" : "Mark Read"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {showRequestModal && renderRequestModal()}

      <style jsx>{`
        .hover-shadow {
          transition: all 0.3s ease;
        }
        .hover-shadow:hover {
          transform: translateY(-3px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
        .transition-all {
          transition: all 0.2s ease;
        }
        .bg-success-light {
          background-color: rgba(40, 167, 69, 0.1);
        }
        .bg-warning-light {
          background-color: rgba(255, 193, 7, 0.1);
        }
        .bg-info-light {
          background-color: rgba(23, 162, 184, 0.1);
        }
        .bg-danger-light {
          background-color: rgba(220, 53, 69, 0.1);
        }
        .bg-secondary-light {
          background-color: rgba(108, 117, 125, 0.1);
        }
        .bg-primary-light {
          background-color: rgba(13, 110, 253, 0.1);
        }
        
        /* Modal Styles */
        .shadow-xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .modal-icon {
          animation: bounce 1s ease;
        }
        
        .skill-card {
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 20px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: all 0.3s ease;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .skill-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .skill-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
        }
        
        .user-detail-card {
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 20px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: all 0.3s ease;
        }
        
        .user-detail-card:hover {
          transform: translateX(5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        .user-avatar {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 28px;
        }
        
        .user-info {
          flex: 1;
        }
        
        .timeline {
          position: relative;
          padding-left: 30px;
        }
        
        .timeline::before {
          content: '';
          position: absolute;
          left: 10px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 25px;
          display: flex;
          gap: 20px;
        }
        
        .timeline-badge {
          position: absolute;
          left: -30px;
          width: 30px;
          height: 30px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #667eea;
          color: #667eea;
        }
        
        .timeline-content {
          flex: 1;
          background: #f8f9fa;
          padding: 15px;
          border-radius: 10px;
          margin-left: 10px;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
        }
        
        .info-item {
          padding: 12px;
          background: #f8f9fa;
          border-radius: 10px;
        }
        
        .hover-scale {
          transition: transform 0.2s ease;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @media (max-width: 768px) {
          .modal-dialog {
            margin: 10px;
          }
          
          .skill-card, .user-detail-card {
            flex-direction: column;
            text-align: center;
          }
          
          .timeline {
            padding-left: 20px;
          }
        }
      `}</style>
    </div>
  );
}