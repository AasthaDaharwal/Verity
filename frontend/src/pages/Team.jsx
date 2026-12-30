import { useEffect, useState } from "react";
import {
  Search,
  UserPlus,
  Users,
  ShieldCheck,
  UserCheck,
  MoreHorizontal,
  Mail,
  Edit,
  Trash2,
  X,
} from "lucide-react";

import "./Team.css";
import apiRequest from "../api";

const formatRole = (role) => {
  const roles = {
    organization_admin: "Organization Admin",
    verification_officer: "Verification Officer",
    reviewer: "Reviewer",
  };

  return roles[role] || role;
};

function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [teamError, setTeamError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showInvite, setShowInvite] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        setTeamError("");

        const data = await apiRequest("/team");

        const colors = ["teal", "blue", "purple", "orange"];

        const formattedMembers = data.members.map((member, index) => ({
          id: member._id,
          name: member.name,
          email: member.email,
          role: formatRole(member.role),
          status: member.isActive ? "Active" : "Inactive",
          initials: member.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          color: colors[index % colors.length],
        }));

        setMembers(formattedMembers);
      } catch (error) {
        setTeamError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  const [inviteForm, setInviteForm] = useState({
    name: "",
    email: "",
    role: "verification_officer",
  });

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "All" || member.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const handleInvite = async (e) => {
    e.preventDefault();

    try {
      console.log("Selected role:", inviteForm.role);
      const response = await apiRequest("/team/invite", {
        method: "POST",
        body: JSON.stringify({
          name: inviteForm.name.trim(),
          email: inviteForm.email.trim(),
          role: inviteForm.role,
        }),
      });

      alert(response.message);

      if (response.previewUrl) {
        window.open(response.previewUrl, "_blank");
      }

      setInviteForm({
        name: "",
        email: "",
        role: "verification_officer",
      });

      setShowInvite(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this member?",
    );

    if (confirmed) {
      setMembers((prev) => prev.filter((member) => member.id !== id));
      setSelectedMember(null);
    }
  };

  return (
    <div className="team-page">
      <div className="team-header">
        <div>
          <span className="page-eyebrow">ORGANIZATION WORKSPACE</span>
          <h1>Team Management</h1>
          <p>Manage your organization members, roles and access.</p>
        </div>

        <button
          className="team-invite-button"
          onClick={() => setShowInvite(true)}
        >
          <UserPlus size={17} />
          Invite Member
        </button>
      </div>

      {/* Statistics */}

      <div className="team-stats-grid">
        <div className="team-stat-card">
          <div className="team-stat-icon team-icon-teal">
            <Users size={20} />
          </div>
          <span>Total Members</span>
          <h2>{members.length}</h2>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon team-icon-green">
            <UserCheck size={20} />
          </div>
          <span>Active Members</span>
          <h2>
            {members.filter((member) => member.status === "Active").length}
          </h2>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon team-icon-purple">
            <ShieldCheck size={20} />
          </div>
          <span>Administrators</span>
          <h2>
            {
              members.filter((member) => member.role === "Organization Admin")
                .length
            }
          </h2>
        </div>
      </div>

      {/* Team Members */}

      <div className="team-content">
        <div className="team-content-header">
          <div>
            <h2>Team Members</h2>
            <p>View and manage your organization team.</p>
          </div>
          <span className="team-member-count">
            {filteredMembers.length} members
          </span>
        </div>

        <div className="team-toolbar">
          <div className="team-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="team-role-filter"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Organization Admin">Organization Admin</option>
            <option value="verification_officer">Verification Officer</option>
            <option value="reviewer">Reviewer</option>
          </select>
        </div>

        <div className="team-members-list">
          {loading ? (
            <div className="team-empty">
              <p>Loading team members...</p>
            </div>
          ) : teamError ? (
            <div className="team-empty">
              <p>{teamError}</p>
            </div>
          ) : filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <div className="team-member-card" key={member.id}>
                <div className="team-member-info">
                  <div className={`team-avatar ${member.color}`}>
                    {member.initials}
                  </div>

                  <div className="team-member-text">
                    <h3>{member.name}</h3>
                    <p>
                      <Mail size={13} />
                      {member.email}
                    </p>
                  </div>
                </div>

                <div className="team-member-role">
                  <span>Role</span>
                  <strong>{member.role}</strong>
                </div>

                <div className="team-member-status">
                  <span
                    className={`team-status ${member.status.toLowerCase()}`}
                  >
                    {member.status}
                  </span>
                </div>

                <div className="team-member-actions">
                  <button
                    aria-label={`Manage ${member.name}`}
                    onClick={() => setSelectedMember(member)}
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="team-empty">
              <Users size={30} />
              <h3>No team members found</h3>
              <p>Try changing your search or role filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Invite Modal */}

      {showInvite && (
        <div
          className="team-modal-overlay"
          onClick={() => setShowInvite(false)}
        >
          <div className="team-modal" onClick={(e) => e.stopPropagation()}>
            <div className="team-modal-header">
              <div>
                <h2>Invite Team Member</h2>
                <p>Add a member to your organization workspace.</p>
              </div>
              <button onClick={() => setShowInvite(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleInvite}>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={inviteForm.name}
                onChange={(e) =>
                  setInviteForm({ ...inviteForm, name: e.target.value })
                }
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={inviteForm.email}
                onChange={(e) =>
                  setInviteForm({ ...inviteForm, email: e.target.value })
                }
                required
              />

              <label>Assign Role</label>
              <select
                value={inviteForm.role}
                onChange={(e) =>
                  setInviteForm({ ...inviteForm, role: e.target.value })
                }
              >
                <option value="Verification Officer">
                  Verification Officer
                </option>
                <option value="Reviewer">Reviewer</option>
              </select>

              <div className="team-modal-actions">
                <button type="button" onClick={() => setShowInvite(false)}>
                  Cancel
                </button>
                <button type="submit">Add Member</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Actions */}

      {selectedMember && (
        <div
          className="team-modal-overlay"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="team-modal member-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="team-modal-header">
              <div>
                <h2>Member Details</h2>
                <p>Manage this team member.</p>
              </div>
              <button
                onClick={() => setSelectedMember(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="member-detail-profile">
              <div className={`team-avatar ${selectedMember.color}`}>
                {selectedMember.initials}
              </div>
              <div>
                <h3>{selectedMember.name}</h3>
                <p>{selectedMember.email}</p>
              </div>
            </div>

            <div className="member-detail-row">
              <span>Role</span>
              <strong>{selectedMember.role}</strong>
            </div>

            <div className="member-detail-row">
              <span>Status</span>
              <strong>{selectedMember.status}</strong>
            </div>

            <div className="team-modal-actions">
              <button
                type="button"
                onClick={() => handleDelete(selectedMember.id)}
                disabled={selectedMember.role === "Organization Admin"}
              >
                <Trash2 size={15} />
                Remove Member
              </button>

              <button type="button" onClick={() => setSelectedMember(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Team;
