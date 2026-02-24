import React, { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8000/api";

function App() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({});
  const [loadingAI, setLoadingAI] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    priority: "",
    status: "",
  });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "general",
    priority: "low",
  });

  const fetchTickets = async () => {
    let query = "?";
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        query += `${key}=${filters[key]}&`;
      }
    });

    const res = await fetch(`${API}/tickets/${query}`);
    const data = await res.json();
    setTickets(data);
  };

  const fetchStats = async () => {
    const res = await fetch(`${API}/tickets/stats/`);
    const data = await res.json();
    setStats(data);
  };

  useEffect(() => {
    fetchTickets();
    fetchStats();
  }, [filters]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`${API}/tickets/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    setFormData({
      title: "",
      description: "",
      category: "general",
      priority: "low",
    });

    fetchTickets();
    fetchStats();
  };

  const classifyTicket = async () => {
    if (!formData.description) {
      alert("Please enter description first");
      return;
    }

    setLoadingAI(true);

    const res = await fetch(`${API}/tickets/classify/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: formData.description }),
    });

    const data = await res.json();

    setFormData({
      ...formData,
      category: data.suggested_category || "general",
      priority: data.suggested_priority || "low",
    });

    setLoadingAI(false);
  };

  const updateStatus = async (id, status) => {
    await fetch(`${API}/tickets/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    fetchTickets();
    fetchStats();
  };

  return (
    <div className="container">
      <h1>Support Ticket System</h1>

      <div className="dashboard">
        <div className="card blue">
          <h3>Total Tickets</h3>
          <p>{stats.total_tickets || 0}</p>
        </div>

        <div className="card green">
          <h3>Open Tickets</h3>
          <p>{stats.open_tickets || 0}</p>
        </div>

        <div className="card orange">
          <h3>Avg / Day</h3>
          <p>{stats.avg_tickets_per_day || 0}</p>
        </div>
      </div>

      {/* Breakdown Section */}
      <div className="dashboard">
        <div className="card">
          <h3>Priority Breakdown</h3>
          {stats.priority_breakdown &&
            Object.entries(stats.priority_breakdown).map(([key, value]) => (
              <p key={key}>
                {key}: {value}
              </p>
            ))}
        </div>

        <div className="card">
          <h3>Category Breakdown</h3>
          {stats.category_breakdown &&
            Object.entries(stats.category_breakdown).map(([key, value]) => (
              <p key={key}>
                {key}: {value}
              </p>
            ))}
        </div>
      </div>

      <div className="form-card">
        <h2>Create Ticket</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            maxLength="200"
            required
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            required
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

          <button
            type="button"
            className="ai-btn"
            onClick={classifyTicket}
            disabled={loadingAI}
          >
            {loadingAI ? "Analyzing..." : "AI Suggest"}
          </button>

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value="billing">Billing</option>
            <option value="technical">Technical</option>
            <option value="account">Account</option>
            <option value="general">General</option>
          </select>

          <select
            value={formData.priority}
            onChange={(e) =>
              setFormData({ ...formData, priority: e.target.value })
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>

          <button type="submit">Submit Ticket</button>
        </form>
      </div>

      <div className="tickets">
        <h2>All Tickets</h2>

        {tickets.map((ticket) => (
          <div key={ticket.id} className="ticket-card">
            <h3>{ticket.title}</h3>

            <p>
              {ticket.description.length > 100
                ? ticket.description.substring(0, 100) + "..."
                : ticket.description}
            </p>

            <p style={{ fontSize: "12px", color: "#666" }}>
              Created: {new Date(ticket.created_at).toLocaleString()}
            </p>

            <span className="badge">{ticket.category}</span>
            <span className="badge">{ticket.priority}</span>

            <select
              value={ticket.status}
              onChange={(e) =>
                updateStatus(ticket.id, e.target.value)
              }
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;