import React from 'react';
import { Shield, MoreHorizontal, UserPlus } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

const team = [
  { id: 1, name: "Alex Mercer", email: "alex@nexomarketing.ai", role: "Super Admin", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", status: "Active" },
  { id: 2, name: "Sarah Chen", email: "sarah@nexomarketing.ai", role: "Admin", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e", status: "Active" },
  { id: 3, name: "David Kim", email: "david@nexomarketing.ai", role: "Editor", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f", status: "Invited" },
  { id: 4, name: "Emma Wilson", email: "emma@nexomarketing.ai", role: "Viewer", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704g", status: "Active" },
];

export function Team() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Team Management</h1>
          <p className="text-muted-foreground">Manage roles, permissions, and organization settings.</p>
        </div>
        <GradientButton>
          <UserPlus className="w-4 h-4 mr-2" /> Invite Member
        </GradientButton>
      </div>

      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
              <tr>
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {team.map((member) => (
                <tr key={member.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full bg-muted" />
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {member.role === 'Super Admin' && <Shield className="w-3.5 h-3.5 text-primary" />}
                      <span className="font-medium">{member.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      member.status === 'Active' 
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                        : 'bg-orange-500/10 text-orange-500 border-orange-500/20'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
