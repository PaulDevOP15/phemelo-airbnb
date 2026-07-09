import { useEffect, useState } from "react";
import { getAllUsers, getAllHosts } from "../services/userService";
import EmptyState from "../components/EmptyState";
import { TableSkeleton } from "../components/Skeleton";
import "./AdminUsers.css";

// Admin users page — registered guests and hosts
const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, hostsData] = await Promise.all([
          getAllUsers(),
          getAllHosts(),
        ]);

        setUsers(usersData);
        setHosts(hostsData);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="admin-users page-container">
      <h1 className="page-title">User Management</h1>

      {isLoading ? (
        <TableSkeleton rows={5} columns={4} />
      ) : (
        <>
          <div className="admin-users__section">
            <h2 className="section-title">All Users ({users.length})</h2>

            {users.length === 0 ? (
              <EmptyState title="No users found." />
            ) : (
              <div className="table-scroll">
                <table className="admin-users__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>
                  {user.firstName} {user.lastName}
                </td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="admin-users__section">
            <h2 className="section-title">All Hosts ({hosts.length})</h2>

            {hosts.length === 0 ? (
              <EmptyState title="No hosts found." />
            ) : (
              <div className="table-scroll">
                <table className="admin-users__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {hosts.map((host) => (
              <tr key={host._id}>
                <td>
                  {host.firstName} {host.lastName}
                </td>
                <td>{host.email}</td>
                <td>{new Date(host.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default AdminUsers;
