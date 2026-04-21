// components/LearnUIDesignCard.js
import { FiTrendingUp } from "react-icons/fi";

export default function LearnUIDesignCard() {
  return (
    <div className="container card-custom p-4 h-100" style={{
      background: "linear-gradient(135deg, var(--primary) 0%, var(--info) 100%)",
      color: "white"
    }}>
      <div className="d-flex flex-column h-100">
        <div className="d-flex align-items-center gap-2 mb-3">
          <FiTrendingUp size={24} />
          <h4 className="fw-bold mb-0">Learn UI Design</h4>
        </div>
        <p className="mb-3 flex-grow-1" style={{ opacity: 0.95 }}>
          From top industry mentors. Master the art of creating beautiful interfaces.
        </p>
        <div>
          <button className="btn btn-light btn-sm px-4">
            Enroll Now →
          </button>
        </div>
      </div>
    </div>
  );
}