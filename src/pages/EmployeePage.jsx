import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [passcode, setPasscode] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  // READ
  async function fetchEmployees() {
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .order("addedAt", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setEmployees(data);
  }

  // CREATE
  async function addEmployee() {
    if (!email || !role || !passcode) return;

    const { error } = await supabase
      .from("employees")
      .insert([
        {
          email,
          role,
          passcode,
        },
      ]);

    if (error) {
      console.error(error);
      return;
    }

    setEmail("");
    setRole("");
    setPasscode("");

    fetchEmployees();
  }

  // UPDATE
  async function updateEmployee(id) {
    const { error } = await supabase
      .from("employees")
      .update({
        role: "admin",
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    fetchEmployees();
  }

  // DELETE
  async function deleteEmployee(id) {
    const { error } = await supabase
      .from("employees")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    fetchEmployees();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Employees CRUD</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        placeholder="Passcode"
        value={passcode}
        onChange={(e) => setPasscode(e.target.value)}
      />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <hr />

      {employees.map((employee) => (
        <div
          key={employee.id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <h3>{employee.email}</h3>

          <p>Role: {employee.role}</p>

          <button
            onClick={() =>
              updateEmployee(employee.id)
            }
          >
            Make Admin
          </button>

          <button
            onClick={() =>
              deleteEmployee(employee.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}