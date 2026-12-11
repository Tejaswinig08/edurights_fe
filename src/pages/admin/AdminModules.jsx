import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "./AdminLayout";
import ModuleIcon from "../../components/ModuleIcon";
import CollectibleBadge from "../../components/game/ui/CollectibleBadge";

const EMPTY_BADGE = {
  enabled: true,
  name: "",
  description: "",
  icon: "award",
  imageUrl: "",
  tier: "gold",
  translations: {
    hi: { name: "", description: "" },
    mr: { name: "", description: "" },
    es: { name: "", description: "" },
  },
};

const EMPTY_MODULE = {
  title: "", slug: "", description: "", icon: "", content: "",
  order: 1, pointsReward: 50, requiredLevel: 1, videoUrls: [],
  badge: EMPTY_BADGE,
};

const MAX_BADGE_IMAGE_BYTES = 350 * 1024;
const ALLOWED_IMAGE_MIME = ["image/png", "image/jpeg", "image/webp", "image/gif"];

const AdminModules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ type: "", msg: "" });
  const [showModal, setShowModal] = useState(false);
  const [editModule, setEditModule] = useState(null);
  const [form, setForm] = useState(EMPTY_MODULE);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchModules = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/modules");
      if (res.data.success) setModules(res.data.modules);
    } catch {
      setAlert({ type: "error", msg: "Failed to load modules." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchModules(); }, []);

  const validateYouTubeUrl = (url) => {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return true;
    const patterns = [
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([a-zA-Z0-9_-]{11})/i,
      /^[a-zA-Z0-9_-]{11}$/,
    ];
    return patterns.some((p) => p.test(trimmed));
  };

  const addVideo = () => {
    setForm((prev) => ({
      ...prev,
      videoUrls: [...(prev.videoUrls || []), { title: "", url: "" }],
    }));
  };

  const updateVideo = (index, field, value) => {
    setForm((prev) => {
      const updated = [...(prev.videoUrls || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, videoUrls: updated };
    });
  };

  const removeVideo = (index) => {
    setForm((prev) => ({
      ...prev,
      videoUrls: (prev.videoUrls || []).filter((_, i) => i !== index),
    }));
  };

  const openCreate = () => {
    setEditModule(null);
    setForm({
      ...EMPTY_MODULE,
      order: (modules?.length || 0) + 1,
      videoUrls: [],
      badge: {
        ...EMPTY_BADGE,
        translations: {
          hi: { name: "", description: "" },
          mr: { name: "", description: "" },
          es: { name: "", description: "" },
        },
      },
    });
    setShowModal(true);
  };

  const openEdit = (mod) => {
    setEditModule(mod);
    const b = mod.badge || {};
    setForm({
      title: mod.title || "",
      slug: mod.slug || "",
      description: mod.description || "",
      icon: mod.icon || "",
      content: mod.content || "",
      order: mod.order || 1,
      pointsReward: mod.pointsReward || 50,
      requiredLevel: mod.requiredLevel || 1,
      videoUrls: (mod.videoUrls || []).map((v) => ({ _id: v._id, title: v.title || "", url: v.url || "" })),
      badge: {
        enabled: b.enabled !== false,
        name: b.name || "",
        description: b.description || "",
        icon: b.icon || "award",
        imageUrl: b.imageUrl || "",
        tier: b.tier || "gold",
        translations: {
          hi: { name: b.translations?.hi?.name || "", description: b.translations?.hi?.description || "" },
          mr: { name: b.translations?.mr?.name || "", description: b.translations?.mr?.description || "" },
          es: { name: b.translations?.es?.name || "", description: b.translations?.es?.description || "" },
        },
      },
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim()) {
      setAlert({ type: "error", msg: "Title and slug are required." });
      return;
    }

    if (form.badge?.enabled && !form.badge.name?.trim()) {
      setAlert({ type: "error", msg: "Please provide a Badge Name when Badge Awarding is enabled." });
      return;
    }

    // Validate video URLs if any provided
    const validVideos = [];
    if (form.videoUrls && form.videoUrls.length > 0) {
      for (let i = 0; i < form.videoUrls.length; i++) {
        const v = form.videoUrls[i];
        if (!v || (!v.title?.trim() && !v.url?.trim())) continue;
        if (!v.url || !v.url.trim()) {
          setAlert({ type: "error", msg: `Please provide a URL for Video #${i + 1} (${v.title || "Untitled"}).` });
          return;
        }
        if (!validateYouTubeUrl(v.url)) {
          setAlert({
            type: "error",
            msg: `Video #${i + 1} has an invalid YouTube URL. Supported formats: youtube.com/watch?v=..., youtu.be/..., or embed URL.`,
          });
          return;
        }
        validVideos.push({
          _id: v._id,
          title: v.title?.trim() || "Module Video",
          url: v.url.trim(),
        });
      }
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        videoUrls: validVideos,
      };

      if (editModule) {
        await api.put(`/admin/modules/${editModule._id}`, payload);
        setAlert({ type: "success", msg: "Module & badge settings updated!" });
      } else {
        await api.post("/admin/modules", payload);
        setAlert({ type: "success", msg: "Module created!" });
      }
      setShowModal(false);
      fetchModules();
    } catch (err) {
      setAlert({ type: "error", msg: err.response?.data?.message || "Save failed." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/modules/${id}`);
      setAlert({ type: "success", msg: "Module deleted." });
      setDeleteConfirm(null);
      fetchModules();
    } catch {
      setAlert({ type: "error", msg: "Delete failed." });
    }
  };

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const setBadgeField = (key, value) =>
    setForm((prev) => ({
      ...prev,
      badge: { ...(prev.badge || EMPTY_BADGE), [key]: value },
    }));
  const setBadgeTranslation = (lang, key, value) =>
    setForm((prev) => ({
      ...prev,
      badge: {
        ...(prev.badge || EMPTY_BADGE),
        translations: {
          ...(prev.badge?.translations || {}),
          [lang]: {
            ...(prev.badge?.translations?.[lang] || {}),
            [key]: value,
          },
        },
      },
    }));

  const handleBadgeImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_MIME.includes(file.type)) {
      setAlert({ type: "error", msg: "Please upload a valid PNG, JPEG, WebP, or GIF image for the badge." });
      return;
    }
    if (file.size > MAX_BADGE_IMAGE_BYTES) {
      setAlert({ type: "error", msg: "Badge image must be 350 KB or smaller." });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setBadgeField("imageUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AdminLayout pageTitle="Modules">
      {alert.msg && (
        <div className={`admin-alert ${alert.type}`} onClick={() => setAlert({ type: "", msg: "" })}>{alert.msg}</div>
      )}

      <div className="admin-page-header">
        <h2>Learning Modules ({modules.length})</h2>
        <button className="btn btn-primary" onClick={openCreate}>+ New Module</button>
      </div>

      <div className="admin-card">
        {loading ? <div className="admin-loading">Loading...</div> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Icon</th>
                  <th>Title</th>
                  <th>Slug</th>
                  <th>Badge</th>
                  <th>Points</th>
                  <th>Level Req.</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {modules.length === 0 && <tr><td colSpan={8} className="admin-empty">No modules.</td></tr>}
                {modules.map((m) => (
                  <tr key={m._id}>
                    <td>{m.order}</td>
                    <td><ModuleIcon slug={m.slug} icon={m.icon} size={20} color="#095957" /></td>
                    <td><strong>{typeof m.title === "object" ? m.title.en || m.title.mr : m.title}</strong></td>
                    <td style={{ fontFamily: "monospace", fontSize: 12 }}>{m.slug}</td>
                    <td style={{ fontSize: 12.5 }}>
                      {m.badge?.enabled === false ? (
                        <span style={{ color: "#94a3b8" }}>Disabled</span>
                      ) : m.badge?.name ? (
                        <span style={{ fontWeight: 600, color: "#0f766e" }}>{m.badge.name}</span>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>Default</span>
                      )}
                    </td>
                    <td>+{m.pointsReward} XP</td>
                    <td>Level {m.requiredLevel}</td>
                    <td style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(m)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(m)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">{editModule ? "Edit Module" : "New Module"}</h3>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form className="admin-form" onSubmit={handleSave}>
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Title *</label>
                  <input className="admin-form-input" value={form.title} onChange={(e) => setField("title", e.target.value)} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Slug *</label>
                  <input className="admin-form-input" value={form.slug} onChange={(e) => setField("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))} required />
                  {editModule && (
                    <small style={{ color: "#fbbf24", display: "block", marginTop: 4 }}>
                      Warning: Changing an existing module slug disconnects built-in story episodes and translations.
                    </small>
                  )}
                </div>
              </div>
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Icon</label>
                  <input className="admin-form-input" value={form.icon} onChange={(e) => setField("icon", e.target.value)} placeholder="e.g. shield, heart, book" />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Order</label>
                  <input className="admin-form-input" type="number" min="1" value={form.order} onChange={(e) => setField("order", Number(e.target.value))} />
                </div>
              </div>
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label className="admin-form-label">Points Reward</label>
                  <input className="admin-form-input" type="number" min="0" value={form.pointsReward} onChange={(e) => setField("pointsReward", Number(e.target.value))} />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Required Level</label>
                  <input className="admin-form-input" type="number" min="1" value={form.requiredLevel} onChange={(e) => setField("requiredLevel", Number(e.target.value))} />
                </div>
              </div>
              <div className="admin-form-group">
                <label className="admin-form-label">Description</label>
                <input className="admin-form-input" value={form.description} onChange={(e) => setField("description", e.target.value)} />
              </div>
              <div className="admin-form-group">
                <label className="admin-form-label">Content</label>
                <textarea className="admin-form-textarea" value={form.content} onChange={(e) => setField("content", e.target.value)} style={{ minHeight: 160 }} />
              </div>

              {/* YouTube Video Lessons */}
              <div className="admin-form-group" style={{ borderTop: "1px solid #e8ecef", paddingTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <label className="admin-form-label" style={{ margin: 0, fontWeight: 700 }}>
                    Video Lessons (YouTube)
                  </label>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={addVideo}>
                    + Add Video
                  </button>
                </div>

                {(!form.videoUrls || form.videoUrls.length === 0) && (
                  <p style={{ color: "#7f8c8d", fontSize: 13, margin: "4px 0 10px" }}>
                    No videos attached. Click "+ Add Video" to add interactive video lessons.
                  </p>
                )}

                {form.videoUrls && form.videoUrls.map((vid, vIdx) => (
                  <div
                    key={vIdx}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1.6fr auto",
                      gap: 8,
                      marginBottom: 8,
                      alignItems: "center",
                      background: "#f8f9fa",
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: "1px solid #e8ecef",
                    }}
                  >
                    <input
                      className="admin-form-input"
                      placeholder="Video Title (e.g. Right to Protection)"
                      value={vid.title || ""}
                      onChange={(e) => updateVideo(vIdx, "title", e.target.value)}
                    />
                    <input
                      className="admin-form-input"
                      placeholder="YouTube URL (watch?v=, youtu.be/, embed/)"
                      value={vid.url || ""}
                      onChange={(e) => updateVideo(vIdx, "url", e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removeVideo(vIdx)}
                      title="Remove Video"
                      style={{ padding: "8px 10px" }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <small style={{ color: "#7f8c8d", display: "block" }}>
                  Supported formats: https://youtube.com/watch?v=..., https://youtu.be/..., or embed URL.
                </small>
              </div>
              {/* Badge Configuration Section */}
              <div className="admin-form-group" style={{ borderTop: "1px solid #e8ecef", paddingTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <div>
                    <label className="admin-form-label" style={{ margin: 0, fontWeight: 700 }}>
                      Completion Badge Configuration
                    </label>
                    <small style={{ color: "#64748b", display: "block" }}>
                      Awarded dynamically when students score 70% or higher on this module&apos;s quiz.
                    </small>
                  </div>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={form.badge?.enabled !== false}
                      onChange={(e) => setBadgeField("enabled", e.target.checked)}
                    />
                    Enabled
                  </label>
                </div>

                {form.badge?.enabled !== false && (
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 8, background: "#ffffff", borderRadius: 10, border: "1px solid #e2e8f0", minWidth: 94 }}>
                        <CollectibleBadge
                          badgeDef={{
                            id: form.badge?.icon || "award",
                            icon: form.badge?.icon || "award",
                            tier: form.badge?.tier || "gold",
                            imageUrl: form.badge?.imageUrl || "",
                            name: form.badge?.name || "Preview",
                          }}
                          earned
                          size={72}
                        />
                        <span style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>Live Preview</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <div className="admin-form-row">
                          <div className="admin-form-group">
                            <label className="admin-form-label">Badge Name *</label>
                            <input
                              className="admin-form-input"
                              placeholder="e.g. Digital Rights Defender"
                              value={form.badge?.name || ""}
                              onChange={(e) => setBadgeField("name", e.target.value)}
                              required={form.badge?.enabled !== false}
                            />
                          </div>
                          <div className="admin-form-group">
                            <label className="admin-form-label">Badge Tier</label>
                            <select
                              className="admin-form-select"
                              value={form.badge?.tier || "gold"}
                              onChange={(e) => setBadgeField("tier", e.target.value)}
                            >
                              <option value="bronze">Bronze</option>
                              <option value="silver">Silver</option>
                              <option value="gold">Gold</option>
                              <option value="purple">Amethyst</option>
                              <option value="royal">Royal</option>
                            </select>
                          </div>
                        </div>
                        <div className="admin-form-row">
                          <div className="admin-form-group">
                            <label className="admin-form-label">Preset Emblem Icon</label>
                            <select
                              className="admin-form-select"
                              value={form.badge?.icon || "award"}
                              onChange={(e) => setBadgeField("icon", e.target.value)}
                            >
                              <option value="award">Star Compass</option>
                              <option value="shield">Winged Shield</option>
                              <option value="heart">Crystal Heart</option>
                              <option value="book">Golden Tome</option>
                              <option value="voice">Voice Bell</option>
                              <option value="scale">Justice Scales</option>
                              <option value="play">Kite & Keyhole</option>
                              <option value="crown">Royal Crown</option>
                            </select>
                          </div>
                          <div className="admin-form-group">
                            <label className="admin-form-label">Custom Badge Image (PNG/JPG/WebP, max 350KB)</label>
                            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={handleBadgeImageUpload}
                                style={{ fontSize: 12, flex: 1 }}
                              />
                              {form.badge?.imageUrl && (
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => setBadgeField("imageUrl", "")}
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="admin-form-group">
                      <label className="admin-form-label">Badge Description</label>
                      <input
                        className="admin-form-input"
                        placeholder="Describe how students earn this badge..."
                        value={form.badge?.description || ""}
                        onChange={(e) => setBadgeField("description", e.target.value)}
                      />
                    </div>

                    <div className="admin-form-group">
                      <label className="admin-form-label">Or Custom Badge Image URL (optional)</label>
                      <input
                        className="admin-form-input"
                        placeholder="https://... or uploaded image data URL"
                        value={form.badge?.imageUrl || ""}
                        onChange={(e) => setBadgeField("imageUrl", e.target.value)}
                      />
                    </div>

                    <details style={{ marginTop: 8 }}>
                      <summary style={{ cursor: "pointer", fontSize: 13, fontWeight: 600, color: "#0f766e" }}>
                        Multilingual Badge Translations (Hindi, Marathi, Spanish — auto-filled if blank)
                      </summary>
                      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                        {["hi", "mr", "es"].map((langCode) => (
                          <div key={langCode} className="admin-form-row">
                            <div className="admin-form-group">
                              <label className="admin-form-label">{langCode.toUpperCase()} Name</label>
                              <input
                                className="admin-form-input"
                                value={form.badge?.translations?.[langCode]?.name || ""}
                                onChange={(e) => setBadgeTranslation(langCode, "name", e.target.value)}
                                placeholder={`Optional ${langCode.toUpperCase()} badge name`}
                              />
                            </div>
                            <div className="admin-form-group">
                              <label className="admin-form-label">{langCode.toUpperCase()} Description</label>
                              <input
                                className="admin-form-input"
                                value={form.badge?.translations?.[langCode]?.description || ""}
                                onChange={(e) => setBadgeTranslation(langCode, "description", e.target.value)}
                                placeholder={`Optional ${langCode.toUpperCase()} badge description`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>
                )}
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : editModule ? "Update Module" : "Create Module"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="admin-modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="admin-modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 12, color: "#2c3e50" }}>Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{typeof deleteConfirm.title === "object" ? deleteConfirm.title.en : deleteConfirm.title}</strong>?</p>
            <p style={{ color: "#e74c3c", fontSize: 13 }}>This will also delete associated quiz, progress and feedback. This action cannot be undone.</p>
            <div className="admin-modal-actions">
              <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm._id)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminModules;
