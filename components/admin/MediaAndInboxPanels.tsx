"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Copy, KeyRound, Plus, Trash2, Upload } from "lucide-react";
import type { AdminRole, CmsInquiry, SafeCmsUser } from "@/lib/cms/types";
import type { MediaFile } from "./CmsFields";

export function MediaLibraryPanel({
  media,
  canEdit,
  onMediaChange,
  onToast,
}: {
  media: MediaFile[];
  canEdit: boolean;
  onMediaChange: (next: MediaFile[]) => void;
  onToast: (msg: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/cms/media", { method: "POST", body: fd });
      const data = (await res.json()) as { file?: MediaFile; error?: string };
      if (!res.ok || !data.file) {
        onToast(data.error || "Upload failed");
        return;
      }
      onMediaChange([data.file, ...media]);
      onToast(`Uploaded ${data.file.name}`);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (name: string) => {
    const res = await fetch("/api/cms/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      onMediaChange(media.filter((m) => m.name !== name));
      onToast(`Deleted ${name}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-neutral-200 bg-white p-4">
        <div>
          <h3 className="text-sm font-bold text-neutral-900">
            Media Library ({media.length} files)
          </h3>
          <p className="text-xs text-neutral-500">
            Upload images to use across any page, carousel slide, or product card.
          </p>
        </div>
        <label
          className={`inline-flex cursor-pointer items-center gap-2 bg-[#EF5B3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B5653A] ${
            !canEdit || uploading ? "pointer-events-none opacity-50" : ""
          }`}
        >
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload Image"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {media.map((file) => (
          <div
            key={file.name}
            className="flex flex-col border border-neutral-200 bg-white"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={file.url}
                alt={file.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-2.5">
              <p className="truncate text-xs font-medium text-neutral-800">
                {file.name}
              </p>
              <div className="mt-2 flex items-center justify-between border-t border-neutral-100 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(file.url);
                    onToast(`Copied ${file.url}`);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EF5B3F] hover:underline"
                >
                  <Copy className="h-3 w-3" /> Copy URL
                </button>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() => handleDelete(file.name)}
                    className="text-neutral-400 hover:text-red-600"
                    aria-label={`Delete ${file.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EnquiriesPanel({
  inquiries,
  canEdit,
  onInquiriesChange,
  onToast,
}: {
  inquiries: CmsInquiry[];
  canEdit: boolean;
  onInquiriesChange: (next: CmsInquiry[]) => void;
  onToast: (msg: string) => void;
}) {
  const updateStatus = async (id: string, status: CmsInquiry["status"]) => {
    const res = await fetch("/api/cms/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      onInquiriesChange(
        inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
      onToast(`Marked as ${status}`);
    }
  };

  const deleteInq = async (id: string) => {
    const res = await fetch("/api/cms/inquiries", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      onInquiriesChange(inquiries.filter((inq) => inq.id !== id));
      onToast("Inquiry deleted");
    }
  };

  if (inquiries.length === 0) {
    return (
      <div className="border border-neutral-200 bg-white p-12 text-center text-sm text-neutral-500">
        No enquiries received yet. Submissions from the Contact Us form will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {inquiries.map((inq) => (
        <div key={inq.id} className="border border-neutral-200 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-neutral-900">
                {inq.name}{" "}
                {inq.company ? (
                  <span className="font-normal text-neutral-500">
                    ({inq.company})
                  </span>
                ) : null}
              </h3>
              <p className="text-xs text-neutral-500">
                {inq.email}
                {inq.destination ? ` • ${inq.destination}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                disabled={!canEdit}
                value={inq.status}
                onChange={(e) =>
                  updateStatus(inq.id, e.target.value as CmsInquiry["status"])
                }
                className="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-semibold text-neutral-800"
              >
                <option value="New">New</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Replied">Replied</option>
              </select>
              {canEdit && (
                <button
                  type="button"
                  onClick={() => deleteInq(inq.id)}
                  className="p-1.5 text-neutral-400 hover:text-red-600"
                  aria-label="Delete inquiry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-3 text-xs text-neutral-600">
            {inq.product && (
              <span className="bg-neutral-100 px-2.5 py-1 font-medium">
                Product: {inq.product}
              </span>
            )}
            {inq.volume && (
              <span className="bg-neutral-100 px-2.5 py-1 font-medium">
                Volume: {inq.volume}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
            {inq.message}
          </p>
        </div>
      ))}
    </div>
  );
}

export function UsersRolesPanel({
  currentUser,
  users,
  onUsersChange,
  onToast,
}: {
  currentUser: SafeCmsUser;
  users: SafeCmsUser[];
  onUsersChange: (next: SafeCmsUser[]) => void;
  onToast: (msg: string) => void;
}) {
  const isOwner = currentUser.role === "Owner";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("Editor");
  const [password, setPassword] = useState("");

  const handleAddUser = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/cms/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, role, password }),
    });
    const data = (await res.json()) as { user?: SafeCmsUser; error?: string };
    if (!res.ok || !data.user) {
      onToast(data.error || "Could not add user");
      return;
    }
    onUsersChange([...users, data.user]);
    setName("");
    setEmail("");
    setPassword("");
    onToast(`Added ${data.user.email} (${data.user.role})`);
  };

  const handleRoleChange = async (id: string, nextRole: AdminRole) => {
    const res = await fetch("/api/cms/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, role: nextRole }),
    });
    const data = (await res.json()) as { user?: SafeCmsUser; error?: string };
    if (res.ok && data.user) {
      onUsersChange(users.map((u) => (u.id === id ? data.user! : u)));
      onToast(`Updated role to ${nextRole}`);
    } else {
      onToast(data.error || "Could not update role");
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch("/api/cms/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      onUsersChange(users.filter((u) => u.id !== id));
      onToast("User removed");
    }
  };

  return (
    <div className="space-y-6">
      {isOwner && (
        <form
          onSubmit={handleAddUser}
          className="space-y-4 border border-neutral-200 bg-white p-6"
        >
          <h3 className="text-sm font-bold text-neutral-900">
            Add New Admin User
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-neutral-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-neutral-300 px-3 py-2 text-sm"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="border border-neutral-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Owner">Owner (Full Access + Users)</option>
              <option value="Editor">Editor (Edit Content)</option>
              <option value="Viewer">Viewer (Read-Only)</option>
            </select>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-[#EF5B3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B5653A]"
          >
            <Plus className="h-4 w-4" />
            <span>Create Admin User</span>
          </button>
        </form>
      )}

      <div className="border border-neutral-200 bg-white">
        <div className="border-b border-neutral-200 px-6 py-4">
          <h3 className="text-sm font-bold text-neutral-900">
            Admin Users ({users.length})
          </h3>
        </div>
        <div className="divide-y divide-neutral-200">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
            >
              <div>
                <p className="text-sm font-bold text-neutral-900">
                  {u.name}{" "}
                  {u.id === currentUser.id && (
                    <span className="ml-1 text-xs font-normal text-[#EF5B3F]">
                      (You)
                    </span>
                  )}
                </p>
                <p className="text-xs text-neutral-500">{u.email}</p>
              </div>
              <div className="flex items-center gap-3">
                {isOwner ? (
                  <select
                    value={u.role}
                    onChange={(e) =>
                      handleRoleChange(u.id, e.target.value as AdminRole)
                    }
                    className="border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value="Owner">Owner</option>
                    <option value="Editor">Editor</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                ) : (
                  <span className="bg-neutral-100 px-2.5 py-1 text-xs font-semibold">
                    {u.role}
                  </span>
                )}
                {isOwner && u.id !== currentUser.id && (
                  <button
                    type="button"
                    onClick={() => handleDelete(u.id)}
                    className="p-1.5 text-neutral-400 hover:text-red-600"
                    aria-label={`Remove ${u.email}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfileSecurityPanel({
  currentUser,
  onUserUpdated,
  onToast,
}: {
  currentUser: SafeCmsUser;
  onUserUpdated: (user: SafeCmsUser) => void;
  onToast: (msg: string) => void;
}) {
  const [name, setName] = useState(currentUser.name);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: currentUser.id,
          name,
          currentPassword: newPassword ? currentPassword : undefined,
          newPassword: newPassword || undefined,
        }),
      });
      const data = (await res.json()) as { user?: SafeCmsUser; error?: string };
      if (!res.ok || !data.user) {
        onToast(data.error || "Update failed");
        return;
      }
      onUserUpdated(data.user);
      setCurrentPassword("");
      setNewPassword("");
      onToast("Profile & password updated");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-5 border border-neutral-200 bg-white p-6"
    >
      <div className="flex items-center gap-2.5 border-b border-neutral-100 pb-3">
        <KeyRound className="h-5 w-5 text-[#EF5B3F]" />
        <h3 className="text-sm font-bold text-neutral-900">
          My Profile &amp; Change Password
        </h3>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
          Display Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
          Current Password (required to change password)
        </label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold tracking-wider text-neutral-600 uppercase">
          New Password (min 6 chars)
        </label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-[#EF5B3F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B5653A] disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Profile & Security"}
      </button>
    </form>
  );
}
