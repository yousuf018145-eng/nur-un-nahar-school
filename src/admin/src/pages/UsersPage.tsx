import { useState } from "react";
import { useUsers, useUpdateUserRole, Role } from "@/hooks/useUsers";
import type { UserSummary } from "@/hooks/useUsers";
import { RefreshCw } from "lucide-react";

const ROLES: { label: string; value: Role }[] = [
  { label: "Teacher", value: Role.Teacher },
  { label: "Parent", value: Role.Parent },
  { label: "Employee", value: Role.Employee },
  { label: "Admin", value: Role.Admin },
];

function roleLabel(role: Role): string {
  return role;
}

function roleBadgeClass(role: Role): string {
  if (role === Role.Teacher) return "bg-primary/10 text-primary";
  if (role === Role.Parent) return "bg-accent/10 text-accent";
  if (role === Role.Employee) return "bg-secondary text-secondary-foreground";
  if (role === Role.Admin) return "bg-destructive/10 text-destructive";
  return "bg-muted text-muted-foreground";
}

function UserRow({ user }: { user: UserSummary }) {
  const updateRole = useUpdateUserRole();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const role = e.target.value as Role;
    updateRole.mutate({ id: user.id, role });
  };

  return (
    <tr className="border-b border-border hover:bg-muted/40 transition-colors">
      <td className="px-4 py-3 text-sm font-medium text-foreground">{user.username}</td>
      <td className="px-4 py-3 text-sm text-muted-foreground">{user.email || "—"}</td>
      <td className="px-4 py-3 text-sm text-muted-foreground">{user.phone || "—"}</td>
      <td className="px-4 py-3">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${roleBadgeClass(user.role)}`}
        >
          {roleLabel(user.role)}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <select
            className="text-xs border border-input rounded-md px-2 py-1.5 bg-background text-foreground"
            defaultValue={user.role}
            onChange={handleRoleChange}
            disabled={updateRole.isPending}
            data-ocid={`users.role_select.${user.id}`}
          >
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          {updateRole.isPending && (
            <RefreshCw size={14} className="animate-spin text-muted-foreground" />
          )}
        </div>
      </td>
    </tr>
  );
}

export default function UsersPage() {
  const { data: users = [], isLoading, isError } = useUsers();
  const [search, setSearch] = useState("");

  const filtered = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div data-ocid="users.page">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Users</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage registered public users and their roles
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by username or email..."
          className="w-full max-w-sm px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="users.search_input"
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="users.loading_state">
            <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground mt-3">Loading users...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="users.error_state">
            Failed to load users.
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center" data-ocid="users.empty_state">
            <p className="text-sm text-muted-foreground">
              {search ? "No users match your search." : "No users registered yet."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Username</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Change Role</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <UserRow key={user.id.toString()} user={user} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-3">
        {filtered.length} user{filtered.length !== 1 ? "s" : ""} shown
      </p>
    </div>
  );
}
