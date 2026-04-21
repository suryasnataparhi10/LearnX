import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  respondUserRequest,
  completeUserRequest,
  fetchReceivedRequests,
  cancelUserRequest,
  fetchSentRequests
} from "../../features/auth/requestSlice";
import { useLocation } from "react-router-dom";

export default function Requests() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { sent, received } = useSelector((state) => state.requests);
  const [activeTab, setActiveTab] = useState("send"); // "send", "receive", "accept", "completed", "rejected", "cancel"
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [counterData, setCounterData] = useState({
    offeredSkill: "",
    requestedSkill: "",
    message: "",
  });

  useEffect(() => {
    dispatch(fetchSentRequests());
    dispatch(fetchReceivedRequests());
  }, [dispatch]);

  useEffect(() => {
  const params = new URLSearchParams(location.search);
  const tab = params.get("tab");
  const highlightId = params.get("highlight");

  if (tab) {
    setActiveTab(tab);
  }

  if (highlightId) {
    sessionStorage.setItem("highlightRequestId", highlightId);
  }
}, [location.search]);

useEffect(() => {
  const highlightId = sessionStorage.getItem("highlightRequestId");
  if (!highlightId) return;

  // wait a bit for DOM render + filtering
  const timer = setTimeout(() => {
    const el = document.getElementById(highlightId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 300); // small delay is key 🧠

  return () => clearTimeout(timer);
}, [sent, received, activeTab]);

  // Helper function to get filtered requests based on active tab
  const getFilteredRequests = () => {
    switch (activeTab) {
      case "send":
        return sent.filter(req => req.status === "pending" && req.currentStep === "sender_action");
      case "receive":
        return received.filter(req => req.status === "pending" && req.currentStep === "receiver_action");
      case "accept":
        return [...sent, ...received].filter(req => req.status === "accepted");
      case "completed":
        return [...sent, ...received].filter(req => req.status === "completed");
      case "rejected":
        return [...sent, ...received].filter(req => req.status === "rejected");
      case "cancel":
        return sent.filter(req => req.status === "cancelled");
      default:
        return [];
    }
  };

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

  const resetModal = () => {
    setShowAcceptModal(false);
    setSelectedRequest(null);
    setCounterData({
      offeredSkill: "",
      requestedSkill: "",
      message: "",
    });
  };

  // Get count for each tab
  const getTabCount = (tab) => {
    switch (tab) {
      case "send": return sent.filter(req => req.status === "pending" && req.currentStep === "sender_action").length;
      case "receive": return received.filter(req => req.status === "pending" && req.currentStep === "receiver_action").length;
      case "accept": return [...sent, ...received].filter(req => req.status === "accepted").length;
      case "completed": return [...sent, ...received].filter(req => req.status === "completed").length;
      case "rejected": return [...sent, ...received].filter(req => req.status === "rejected").length;
      case "cancel": return sent.filter(req => req.status === "cancelled").length;
      default: return 0;
    }
  };

  const tabs = [
    { id: "send", label: "Send", icon: "bi-send", color: "primary" },
    { id: "receive", label: "Receive", icon: "bi-inbox", color: "success" },
    { id: "accept", label: "Accept", icon: "bi-check2-circle", color: "info" },
    { id: "completed", label: "Completed", icon: "bi-check2-all", color: "success" },
    { id: "rejected", label: "Rejected", icon: "bi-x-circle", color: "danger" },
    { id: "cancel", label: "Cancel", icon: "bi-slash-circle", color: "secondary" }
  ];

const renderRequestCard = (req, isSentRequest) => {
  const highlightId = sessionStorage.getItem("highlightRequestId");
  const isHighlighted = highlightId === req._id;

  const person = isSentRequest ? req.receiver : req.sender;
  const isSender = isSentRequest;
  const isCompletedByMe = isSentRequest
  ? req.senderCompleted
  : req.receiverCompleted;

const isCompletedByOther = isSentRequest
  ? req.receiverCompleted
  : req.senderCompleted;
    
    return (
<div
  id={req._id}
  key={req._id}
  className={`col-12 ${isHighlighted ? "border border-3 border-primary rounded-4" : ""}`}
>
        <div className="card border-0 bg-light rounded-4 hover-shadow transition">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h5 className="fw-bold mb-1">
                  <i className="bi bi-person-circle me-2 text-primary"></i>
                  {person?.name || "Unknown User"}
                </h5>
                <p className="text-muted small mb-2">
                  <i className="bi bi-envelope me-1"></i>
                  {person?.email || "No email"}
                </p>
              </div>
              <span className={`badge ${getStatusBadgeClass(req.status)} px-3 py-2 rounded-pill`}>
                <i className={`bi ${getStatusIcon(req.status)} me-1`}></i>
                {req.status}
              </span>
            </div>

            <div className="skill-exchange-card p-3 bg-white rounded-3 mb-3">
              <div className="row align-items-center text-center">
                <div className="col-5">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-2">
                    <small className="text-muted d-block">Offering</small>
                    <strong className="text-primary">{req.offeredSkill || "—"}</strong>
                  </div>
                </div>
                <div className="col-2">
                  <i className="bi bi-arrow-right-short fs-2 text-muted"></i>
                </div>
                <div className="col-5">
                  <div className="bg-success bg-opacity-10 rounded-3 p-2">
                    <small className="text-muted d-block">Requesting</small>
                    <strong className="text-success">{req.requestedSkill || "—"}</strong>
                  </div>
                </div>
              </div>
              
              {/* Show negotiation history if available */}
              {req.negotiationHistory && req.negotiationHistory.length > 1 && (
                <div className="mt-3 pt-2 border-top">
                  <small className="text-muted">
                    <i className="bi bi-chat-dots me-1"></i>
                    {req.negotiationHistory.length} negotiation steps
                  </small>
                </div>
              )}
            </div>

            {/* Action buttons based on tab and status */}
            {activeTab === "send" && req.status === "pending" && req.currentStep === "sender_action" && (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-danger btn-sm px-4"
                  onClick={() => dispatch(cancelUserRequest(req._id))}
                >
                  <i className="bi bi-x-lg me-1"></i> Cancel Request
                </button>
              </div>
            )}

            {activeTab === "receive" && req.status === "pending" && req.currentStep === "receiver_action" && (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-success btn-sm px-4"
                  onClick={() => {
                    setSelectedRequest(req);
                    setShowAcceptModal(true);
                  }}
                >
                  <i className="bi bi-check-lg me-1"></i> Accept
                </button>
                <button
                  className="btn btn-outline-danger btn-sm px-4"
                  onClick={() => dispatch(respondUserRequest({ id: req._id, data: { action: "reject" } }))}
                >
                  <i className="bi bi-x-lg me-1"></i> Reject
                </button>
              </div>
            )}

{activeTab === "accept" && req.status === "accepted" && (
  <div>

    {/* 🟢 If I haven't completed yet */}
    {!isCompletedByMe && (
      <button
        className="btn btn-success btn-sm px-4"
        onClick={() => dispatch(completeUserRequest(req._id))}
      >
        <i className="bi bi-trophy me-1"></i> Mark as Completed
      </button>
    )}

    {/* 🟡 I completed, waiting for other */}
    {isCompletedByMe && !isCompletedByOther && (
      <div className="text-primary">
        <i className="bi bi-hourglass-split me-1"></i>
        <small>Waiting for other user to confirm...</small>
      </div>
    )}

    {/* 🟢 Both completed */}
    {req.status === "completed" && (
      <div className="text-success">
        <i className="bi bi-check-circle-fill me-1"></i>
        <small>Exchange completed successfully!</small>
      </div>
    )}

  </div>
)}

            {(activeTab === "completed" || (activeTab === "accept" && req.currentStep === "completed")) && (
              <div className="text-success">
                <i className="bi bi-check-circle-fill me-1"></i>
                <small>Exchange completed on {new Date(req.updatedAt).toLocaleDateString()}</small>
              </div>
            )}

            {activeTab === "rejected" && (
              <div className="text-danger">
                <i className="bi bi-x-circle-fill me-1"></i>
                <small>Request rejected</small>
              </div>
            )}

            {activeTab === "cancel" && (
              <div className="text-secondary">
                <i className="bi bi-slash-circle me-1"></i>
                <small>Request cancelled</small>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const filteredRequests = getFilteredRequests();

  return (
    <div className="container py-4 py-md-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Header */}
          <div className="mb-4">
            <h2 className="fw-bold mb-2">
              <i className="bi bi-arrow-left-right me-3 text-primary"></i>
              Skill Exchange Requests
            </h2>
            <p className="text-muted">Manage all your skill exchange requests in one place</p>
          </div>

          {/* Enhanced Tabs */}
          <div className="mb-4">
            <div className="d-flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`btn ${activeTab === tab.id ? `btn-${tab.color} shadow-sm` : 'btn-outline-secondary'} rounded-pill px-4 py-2 fw-semibold transition-all`}
                  style={{
                    transform: activeTab === tab.id ? 'scale(1.02)' : 'scale(1)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <i className={`bi ${tab.icon} me-2`}></i>
                  {tab.label}
                  {getTabCount(tab.id) > 0 && (
                    <span className={`ms-2 badge ${activeTab === tab.id ? 'bg-white text-dark' : 'bg-secondary text-white'} rounded-pill`}>
                      {getTabCount(tab.id)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              {filteredRequests.length === 0 ? (
                <div className="text-center py-5">
                  <i className={`bi ${tabs.find(t => t.id === activeTab)?.icon || 'bi-folder'} fs-1 text-muted`}></i>
                  <p className="text-muted mt-3 mb-0">
                    No {tabs.find(t => t.id === activeTab)?.label.toLowerCase()} requests found
                  </p>
                  {(activeTab === "send" || activeTab === "receive") && (
                    <button className="btn btn-primary mt-3 rounded-pill px-4">
                      <i className="bi bi-plus-circle me-2"></i>
                      Create New Request
                    </button>
                  )}
                </div>
              ) : (
                <div className="row g-3">
                  {filteredRequests.map((req) => {
                    const isSentRequest = sent.some(s => s._id === req._id);
                    return renderRequestCard(req, isSentRequest);
                  })}
                </div>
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
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1) !important;
        }
        .transition-all {
          transition: all 0.2s ease;
        }
        .skill-exchange-card {
          transition: all 0.2s ease;
        }
        .btn-outline-secondary:hover {
          transform: translateY(-2px);
        }
      `}</style>

      {/* Accept/Counter Modal */}
      {showAcceptModal && selectedRequest && (
        <>
          <div className="modal fade show d-block" style={{ zIndex: 1050 }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-4 border-0 shadow-lg">
                <div className="modal-header border-0 pt-4 px-4">
                  <h5 className="modal-title fw-bold">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    Accept Request
                  </h5>
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={resetModal}
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body px-4">
                  <p className="text-muted mb-3">
                    Responding to <strong>{selectedRequest.sender?.name}</strong>'s request
                  </p>
                  
                  <div className="bg-light rounded-3 p-3 mb-4">
                    <div className="row text-center">
                      <div className="col-5">
                        <small className="text-muted">They offer</small>
                        <div className="fw-bold text-primary">{selectedRequest.offeredSkill || "—"}</div>
                      </div>
                      <div className="col-2">
                        <i className="bi bi-arrow-right-short fs-4"></i>
                      </div>
                      <div className="col-5">
                        <small className="text-muted">They want</small>
                        <div className="fw-bold text-success">{selectedRequest.requestedSkill || "—"}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small text-muted">SKILL YOU OFFER (COUNTER)</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      placeholder="e.g., React, Python, Design"
                      value={counterData.offeredSkill}
                      onChange={(e) => setCounterData({ ...counterData, offeredSkill: e.target.value })}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small text-muted">SKILL YOU WANT TO LEARN (COUNTER)</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      placeholder="e.g., Node.js, AWS, Figma"
                      value={counterData.requestedSkill}
                      onChange={(e) => setCounterData({ ...counterData, requestedSkill: e.target.value })}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small text-muted">MESSAGE (OPTIONAL)</label>
                    <textarea
                      className="form-control rounded-3"
                      rows="2"
                      placeholder="Add a personal message..."
                      value={counterData.message}
                      onChange={(e) => setCounterData({ ...counterData, message: e.target.value })}
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer border-0 pb-4 px-4 gap-2">
                  <button
                    className="btn btn-light rounded-pill px-4"
                    onClick={resetModal}
                  >
                    Cancel
                  </button>
<button
  disabled={loading}
  onClick={async () => {
    if (loading) return;
    setLoading(true);

    await dispatch(respondUserRequest({
      id: selectedRequest._id,
      data: {
        action: "counter",
        offeredSkill: counterData.offeredSkill,
        requestedSkill: counterData.requestedSkill,
        message: counterData.message
      }
    }));

    setLoading(false);
    resetModal();
  }}
>
                    <i className="bi bi-arrow-repeat me-1"></i>
                    Send Counter Offer
                  </button>
<button
  disabled={loading}
  onClick={async () => {
    if (loading) return;
    setLoading(true);

    await dispatch(respondUserRequest({
      id: selectedRequest._id,
      data: { action: "accept" }
    }));

    setLoading(false);
    resetModal();
  }}
>
                    <i className="bi bi-check-lg me-1"></i>
                    Accept Request
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
        </>
      )}
    </div>
  );
}