import { Link, useForm, router } from '@inertiajs/react';

export default function Index({ users }) {
  const { delete: destroy } = useForm();

  const handleDelete = (id) => {
    if (confirm("Are you sure?")) {
    //   destroy(route("users.destroy", id));
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Users</h1>
        {/* <Link href={route("users.create")} className="btn btn-primary">+ Add User</Link> */}
      </div>

      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-2">ID</th>
            <th className="border px-2">Name</th>
            <th className="border px-2">Email</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.data.map((user) => (
            <tr key={user.id}>
              <td className="border px-2">{user.id}</td>
              <td className="border px-2">{user.name}</td>
              <td className="border px-2">{user.email}</td>
              <td className="border px-2">
                {/* <Link href={route("users.edit", user.id)} className="btn btn-sm btn-warning">Edit</Link> */}
                <button onClick={() => handleDelete(user.id)} className="btn btn-sm btn-danger ml-2">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
