import { asc } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/format";
import { toggleUserActiveAction } from "@/app/admin/actions";
import { AdminHeader, Panel, td, th } from "@/components/admin/ui";
import { CreateUserForm } from "@/components/admin/CreateUserForm";

export const metadata = { title: "Users" };

export default async function UsersPage() {
  const me = await requireAdmin();
  const users = await getDb()
    .select({ id: schema.users.id, name: schema.users.name, email: schema.users.email, role: schema.users.role, isActive: schema.users.isActive, lastLoginAt: schema.users.lastLoginAt })
    .from(schema.users)
    .orderBy(asc(schema.users.createdAt));

  return (
    <>
      <AdminHeader title="Users & roles" description="Admins can manage everything. Staff can view and update enquiries and messages, and view certificates." />
      <Panel className="mb-8 p-6">
        <h2 className="mb-5 font-display text-lg font-semibold text-white">Add a team member</h2>
        <CreateUserForm />
      </Panel>
      <Panel className="overflow-x-auto">
        <table className="w-full min-w-[40rem]">
          <thead>
            <tr>
              <th className={th}>Name</th>
              <th className={th}>Email</th>
              <th className={th}>Role</th>
              <th className={th}>Last login</th>
              <th className={th}>Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-silver/5">
            {users.map((u) => (
              <tr key={u.id}>
                <td className={`${td} text-white`}>{u.name}</td>
                <td className={td}>{u.email}</td>
                <td className={`${td} capitalize`}>{u.role}</td>
                <td className={`${td} text-silver-dim`}>{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : "Never"}</td>
                <td className={td}>
                  {u.id === me.id ? (
                    <span className="text-xs text-silver-dim">You</span>
                  ) : (
                    <form action={toggleUserActiveAction}>
                      <input type="hidden" name="id" value={u.id} />
                      <button className={`rounded-md border px-3 py-1 text-xs ${u.isActive ? "border-rose-400/40 text-rose-200" : "border-emerald-400/40 text-emerald-200"}`}>
                        {u.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
