import { useCallback, useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { useVetCare } from "../context/VetCareContext";
import {
  getOrganization,
  updateOrganization,
  getMembers,
  createMember,
  updateMember,
  changePassword
} from "../services/api";
import "./WorkspaceSettings.css";

export default function WorkspaceSettings() {
  const { user, isOwner } = useVetCare();
  const [organization, setOrganization] = useState(null);
  const [shopName, setShopName] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [memberForm, setMemberForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff"
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const organizationData = await getOrganization();
      setOrganization(organizationData.organization);
      setShopName(organizationData.organization.name);
      if (isOwner) {
        const memberData = await getMembers();
        setMembers(memberData);
      }
    } catch (requestError) {
      setError(requestError.message || "Unable to load workspace settings.");
    } finally {
      setLoading(false);
    }
  }, [isOwner]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  async function saveShop(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const result = await updateOrganization({ name: shopName.trim() });
      setOrganization(result.organization);
      localStorage.setItem("vetcareOrganization", JSON.stringify(result.organization));
      setNotice("Shop details updated.");
    } catch (requestError) {
      setError(requestError.message || "Unable to update shop details.");
    } finally {
      setSaving(false);
    }
  }

  async function addMember(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    try {
      await createMember(memberForm);
      setMemberForm({ name: "", email: "", password: "", role: "staff" });
      const memberData = await getMembers();
      setMembers(memberData);
      setNotice("Team account created. Share its sign-in details privately with that team member.");
    } catch (requestError) {
      setError(requestError.message || "Unable to create the team account.");
    } finally {
      setSaving(false);
    }
  }

  async function saveMember(id, changes) {
    setError("");
    setNotice("");
    try {
      await updateMember(id, changes);
      const memberData = await getMembers();
      setMembers(memberData);
      setNotice("Team account updated.");
    } catch (requestError) {
      setError(requestError.message || "Unable to update the team account.");
    }
  }

  async function updateMyPassword(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setNotice("Your password has been changed.");
    } catch (requestError) {
      setError(requestError.message || "Unable to change your password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="workspace-settings-page">
      <PageHeader
        title="Shop & team settings"
        subtitle="Manage your business workspace, team access and account security."
      />

      {loading ? (
        <section className="workspace-settings-panel"><p>Loading workspace settings…</p></section>
      ) : (
        <>
          <section className="workspace-settings-identity">
            <span className="workspace-settings-mark" aria-hidden="true">VC</span>
            <div>
              <span>YOUR VETCARE WORKSPACE</span>
              <strong>{organization?.name || "Your shop"}</strong>
              <small>{user?.email} · {user?.role || "staff"}</small>
            </div>
            <span className="workspace-settings-plan">Free workspace</span>
          </section>

          {error && <p className="workspace-settings-feedback is-error" role="alert">{error}</p>}
          {notice && <p className="workspace-settings-feedback is-success" role="status">{notice}</p>}

          {isOwner && (
            <>
              <section className="workspace-settings-panel">
                <header className="workspace-settings-heading">
                  <div><span>BUSINESS PROFILE</span><h2>Shop details</h2><p>These details identify your private VetCare workspace.</p></div>
                </header>
                <form className="workspace-settings-form" onSubmit={saveShop}>
                  <label>Shop / business name
                    <input value={shopName} onChange={event => setShopName(event.target.value)} minLength={2} maxLength={120} required />
                  </label>
                  <label>Workspace identifier
                    <input value={organization?.slug || ""} readOnly />
                  </label>
                  <div className="workspace-settings-actions">
                    <button className="button button-primary" type="submit" disabled={saving}>Save shop details</button>
                  </div>
                </form>
              </section>

              <section className="workspace-settings-panel">
                <header className="workspace-settings-heading">
                  <div><span>ACCESS CONTROL</span><h2>Your team</h2><p>Create individual accounts for employees. Each account is limited to this shop.</p></div>
                  <span className="workspace-settings-count">{members.length} accounts</span>
                </header>
                <div className="workspace-team-list">
                  {members.map(member => (
                    <article className="workspace-team-member" key={member._id}>
                      <div className="workspace-team-avatar">{(member.name || "U").charAt(0).toUpperCase()}</div>
                      <div className="workspace-team-person"><strong>{member.name}</strong><span>{member.email}</span></div>
                      {member.role === "owner" ? (
                        <span className="workspace-role is-owner">Owner</span>
                      ) : (
                        <>
                          <select aria-label={`Role for ${member.name}`} value={member.role} onChange={event => saveMember(member._id, { role: event.target.value })}>
                            <option value="manager">Manager</option>
                            <option value="staff">Staff</option>
                          </select>
                          <button className={`workspace-member-toggle ${member.isActive ? "" : "is-disabled"}`} type="button" onClick={() => saveMember(member._id, { isActive: !member.isActive })}>
                            {member.isActive ? "Disable" : "Enable"}
                          </button>
                        </>
                      )}
                      {member.role !== "owner" && <span className={`workspace-member-status ${member.isActive ? "is-active" : "is-disabled"}`}>{member.isActive ? "Active" : "Disabled"}</span>}
                    </article>
                  ))}
                </div>
                <form className="workspace-settings-form workspace-member-form" onSubmit={addMember}>
                  <h3>Create a team login</h3>
                  <div className="workspace-settings-grid">
                    <label>Employee name
                      <input value={memberForm.name} onChange={event => setMemberForm({ ...memberForm, name: event.target.value })} minLength={2} maxLength={100} required />
                    </label>
                    <label>Employee email
                      <input type="email" value={memberForm.email} onChange={event => setMemberForm({ ...memberForm, email: event.target.value })} required />
                    </label>
                    <label>Temporary password
                      <input type="password" value={memberForm.password} onChange={event => setMemberForm({ ...memberForm, password: event.target.value })} minLength={8} required />
                    </label>
                    <label>Access role
                      <select value={memberForm.role} onChange={event => setMemberForm({ ...memberForm, role: event.target.value })}>
                        <option value="staff">Staff — daily work</option>
                        <option value="manager">Manager — shop operations</option>
                      </select>
                    </label>
                  </div>
                  <p className="workspace-settings-help">The employee signs in with this email and temporary password, then changes the password in their own settings. Share the password privately.</p>
                  <div className="workspace-settings-actions">
                    <button className="button button-primary" type="submit" disabled={saving}>Create team account</button>
                  </div>
                </form>
              </section>
            </>
          )}

          <section className="workspace-settings-panel">
            <header className="workspace-settings-heading">
              <div><span>ACCOUNT SECURITY</span><h2>Change your password</h2><p>Update the password for your own VetCare login.</p></div>
            </header>
            <form className="workspace-settings-form" onSubmit={updateMyPassword}>
              <div className="workspace-settings-grid">
                <label>Current password
                  <input type="password" autoComplete="current-password" value={passwordForm.currentPassword} onChange={event => setPasswordForm({ ...passwordForm, currentPassword: event.target.value })} required />
                </label>
                <label>New password
                  <input type="password" autoComplete="new-password" minLength={8} value={passwordForm.newPassword} onChange={event => setPasswordForm({ ...passwordForm, newPassword: event.target.value })} required />
                </label>
                <label>Confirm new password
                  <input type="password" autoComplete="new-password" minLength={8} value={passwordForm.confirmPassword} onChange={event => setPasswordForm({ ...passwordForm, confirmPassword: event.target.value })} required />
                </label>
              </div>
              <div className="workspace-settings-actions">
                <button className="button button-primary" type="submit" disabled={saving}>Change password</button>
              </div>
            </form>
          </section>
        </>
      )}
    </main>
  );
}
