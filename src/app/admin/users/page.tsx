import { Heading } from "@/components/atoms/Heading";
import { UserRoleForm } from "@/components/organisms/UserRoleForm";
import { UserRoleList } from "@/components/organisms/UserRoleList";
import { getUsersWithRoles } from "@/lib/db/queries/usersWithRoles";

export default async function AdminUsersPage() {
  const users = await getUsersWithRoles();

  return (
    <div className="space-y-8">
      <Heading as="h1">Manage Users</Heading>
      <section className="space-y-4">
        <Heading as="h2" className="text-xl">Assign Role by User ID</Heading>
        <UserRoleForm />
      </section>
      <section className="space-y-4">
        <Heading as="h2" className="text-xl">Users</Heading>
        <UserRoleList users={users} />
      </section>
    </div>
  );
}
