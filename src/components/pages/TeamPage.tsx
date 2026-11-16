"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { WorkspaceMember } from "@/types";
import { 
  UserCheck, 
  Plus, 
  ShieldCheck, 
  Mail, 
  MoreHorizontal, 
  Lock, 
  Check, 
  X,
  UserPlus
} from "lucide-react";

export function TeamPage() {
  const { teamMembers, addToast } = useApp();

  const [members, setMembers] = useState<WorkspaceMember[]>(teamMembers);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteRole, setInviteRole] = useState<WorkspaceMember["role"]>("Accountant");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    const newMember: WorkspaceMember = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: inviteName || "Invited Member",
      email: inviteEmail,
      role: inviteRole,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      status: "Invited",
      joinedDate: "Today",
    };

    setMembers([...members, newMember]);
    setIsInviteModalOpen(false);
    setInviteEmail("");
    setInviteName("");
    addToast("Invitation Dispatched", `Invitation sent to ${newMember.email} with role ${newMember.role}.`);
  };

  const handleRoleChange = (memberId: string, newRole: WorkspaceMember["role"]) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: newRole } : m))
    );
    addToast("Role Updated", "Member permission policy adjusted.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Team & Role-Based Permissions
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#151C2D] text-[#A78BFA] border border-[#252D40]">
              PostgreSQL RLS Protected
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Manage workspace seat access and RBAC authorization policies (Owner, Finance Manager, Accountant, Viewer).
          </p>
        </div>

        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-bold shadow-glow-violet transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Permissions Matrix Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs uppercase font-bold text-[#A78BFA]">Owner</span>
          <div className="text-sm font-bold text-[#F8FAFC] mt-1.5">Full Administration</div>
          <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
            Workspace settings, member billing, delete invoices, override rules.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs uppercase font-bold text-[#22D3EE]">Finance Manager</span>
          <div className="text-sm font-bold text-[#F8FAFC] mt-1.5">Approvals & Analytics</div>
          <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
            Approve AI reminders, calibrate risk heuristics, configure workflows.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs uppercase font-bold text-[#34D399]">Accountant</span>
          <div className="text-sm font-bold text-[#F8FAFC] mt-1.5">Ledger Operations</div>
          <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
            Create invoices, record payments, issue receipts, onboard clients.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs uppercase font-bold text-[#64748B]">Viewer</span>
          <div className="text-sm font-bold text-[#F8FAFC] mt-1.5">Read-Only Auditing</div>
          <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
            Inspect dashboard reports and invoices. Financial mutations blocked.
          </p>
        </div>
      </div>

      {/* Team Members Table */}
      <div className="border border-[#252D40] rounded-2xl overflow-hidden bg-[#111625] shadow-card-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Member Name</th>
                <th className="py-3.5 px-4">Email Address</th>
                <th className="py-3.5 px-4">Role Access</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">Joined Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60 text-sm">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-[#151C2D]/40 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-9 h-9 rounded-full object-cover border border-[#252D40]"
                      />
                      <span className="font-bold text-[#F8FAFC]">{m.name}</span>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-[#9299AD] font-medium">{m.email}</td>

                  <td className="py-4 px-4">
                    <select
                      value={m.role}
                      onChange={(e) => handleRoleChange(m.id, e.target.value as any)}
                      className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3 py-1.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
                    >
                      <option value="Owner">Owner</option>
                      <option value="Finance Manager">Finance Manager</option>
                      <option value="Accountant">Accountant</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        m.status === "Active"
                          ? "bg-[#34D399]/20 text-[#34D399]"
                          : "bg-[#FBBF24]/20 text-[#FBBF24]"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-[#9299AD] text-xs">{m.joinedDate}</td>

                  <td className="py-4 px-4 text-right">
                    <span className="text-xs text-[#64748B] font-semibold">Active Session</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl p-6">
            <h3 className="text-lg font-bold text-[#F8FAFC] mb-1">Invite Workspace Member</h3>
            <p className="text-xs text-[#9299AD] mb-5 leading-relaxed">
              Send an email invitation with workspace access credentials.
            </p>

            <form onSubmit={handleInvite} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Rohini Sen"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="rohini@company.com"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                  Assigned Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                >
                  <option value="Finance Manager">Finance Manager</option>
                  <option value="Accountant">Accountant</option>
                  <option value="Viewer">Viewer</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-sm font-bold shadow-glow-violet"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
