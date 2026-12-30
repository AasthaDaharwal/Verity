
import { useEffect, useState } from "react";
import { Building2, UserRound, ShieldCheck, Save } from "lucide-react";
import apiRequest from "../api";
import "./OrganizationSettings.css";

const OrganizationSettings = () => {
    const [organization, setOrganization] = useState({
        name: "",
        industry: "other",
        status: "active",
        owner: null,
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchOrganization();
    }, []);

    const fetchOrganization = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await apiRequest("/organization");

            setOrganization(response.organization);
        } catch (err) {
            setError(err.message || "Unable to load organization settings.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setOrganization((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const response = await apiRequest("/organization", {
                method: "PUT",
                body: JSON.stringify({
                    name: organization.name,
                    industry: organization.industry,
                }),
            });

            setOrganization(response.organization);
            setMessage("Organization settings updated successfully.");
        } catch (err) {
            setError(err.message || "Unable to save organization settings.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="dashboard-page">
                <p>Loading organization settings...</p>
            </div>
        );
    }

    return (
        <div className="dashboard-page organization-settings-page">
            <div className="page-heading">
                <div>
                    <span className="welcome-label">WORKSPACE MANAGEMENT</span>
                    <h1>Organization Settings</h1>
                    <p className="page-description">
                        Manage your organization's profile and information.
                    </p>
                </div>
            </div>

            {error && <div className="settings-error">{error}</div>}
            {message && <div className="settings-success">{message}</div>}

            <form onSubmit={handleSave}>
                <div className="settings-panel">
                    <div className="settings-panel-heading">
                        <div className="settings-icon">
                            <Building2 size={20} />
                        </div>
                        <div>
                            <h3>Organization Profile</h3>
                            <p>Update your organization's basic information.</p>
                        </div>
                    </div>

                    <div className="settings-form-grid">
                        <div className="settings-field">
                            <label>Organization Name</label>
                            <input
                                type="text"
                                name="name"
                                value={organization.name}
                                onChange={handleChange}
                                placeholder="Enter organization name"
                                required
                            />
                        </div>

                        <div className="settings-field">
                            <label>Industry</label>
                            <select
                                name="industry"
                                value={organization.industry}
                                onChange={handleChange}
                                required
                            >
                                <option value="education">Education</option>
                                <option value="hr">Human Resources</option>
                                <option value="recruitment">Recruitment</option>
                                <option value="business">Business</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="settings-panel">
                    <div className="settings-panel-heading">
                        <div className="settings-icon">
                            <ShieldCheck size={20} />
                        </div>
                        <div>
                            <h3>Organization Status</h3>
                            <p>Current status of your organization.</p>
                        </div>
                    </div>

                    <div className="settings-info-row">
                        <span>Account Status</span>
                        <span className={`settings-status ${organization.status}`}>
                            {organization.status}
                        </span>
                    </div>
                </div>

                <div className="settings-panel">
                    <div className="settings-panel-heading">
                        <div className="settings-icon">
                            <UserRound size={20} />
                        </div>
                        <div>
                            <h3>Organization Owner</h3>
                            <p>Account responsible for this organization.</p>
                        </div>
                    </div>

                    <div className="settings-owner-details">
                        <div>
                            <span>Owner Name</span>
                            <strong>{organization.owner?.name || "Not available"}</strong>
                        </div>
                        <div>
                            <span>Owner Email</span>
                            <strong>{organization.owner?.email || "Not available"}</strong>
                        </div>
                    </div>
                </div>

                <div className="settings-save-row">
                    <button
                        type="submit"
                        className="primary-button"
                        disabled={saving}
                    >
                        <Save size={16} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default OrganizationSettings;
