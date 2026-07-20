import React, { useEffect, useState } from 'react';
import API from '../api';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [newStudent, setNewStudent] = useState({
    name: '',
    rollNo: '',
    class: '',
    section: '',
    contact: ''
  });

  const load = async () => {
    try {
      const res = await fetch(`${API.base}/students`);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete student?')) return;
    const res = await fetch(`${API.base}/students/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setStudents(prev => prev.filter(s => s._id !== id)); // update locally
    }
  };

  const startEdit = (s) => {
    setEditing(s._id);
    setEditForm({ ...s });
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API.base}/students/${editing}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm)
    });

    if (res.ok) {
      const updated = await res.json(); // backend returns updated student
      setStudents(prev =>
        prev.map(s => s._id === editing ? updated : s)
      );
      setEditing(null);
    } else {
      alert('Update failed');
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API.base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStudent)
    });
    if (res.ok) {
      const added = await res.json();
      setStudents(prev => [...prev, added]); // append directly
      setNewStudent({ name: '', rollNo: '', class: '', section: '', contact: '' });
    } else {
      alert('Failed to add student');
    }
  };

  return (
    <div style={{ padding: 20 , background:"cyan"}}>
      <h2> Student Manager</h2>

      <form onSubmit={addStudent} style={{ marginBottom: 20, border: '3px solid #6113f2ff', padding: 10, borderRadius:36 }}>
        <center>
        <h2>Add New Student</h2>
        Name:&nbsp;&nbsp;&nbsp;<input value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} /><br /><br />
        Roll No:<input value={newStudent.rollNo} onChange={e => setNewStudent({ ...newStudent, rollNo: e.target.value })} /><br /><br />
        Class:&nbsp;&nbsp;&nbsp;<input value={newStudent.class} onChange={e => setNewStudent({ ...newStudent, class: e.target.value })} /><br /><br />
        Section:<input value={newStudent.section} onChange={e => setNewStudent({ ...newStudent, section: e.target.value })} /><br /><br />
        Contact:<input  value={newStudent.contact} onChange={e => setNewStudent({ ...newStudent, contact: e.target.value })} /><br /><br /><br />
        <button type="submit">Add</button>
        </center>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }} border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
            <th>Section</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>
              <td>{s.class}</td>
              <td>{s.section}</td>
              <td>{s.contact}</td>
              <td>
                <button onClick={() => startEdit(s)}>Edit</button>
                <button onClick={() => remove(s._id)} style={{ marginLeft: 6 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && (
        <form onSubmit={saveEdit} style={{ marginTop: 20, border: '3px solid #e6c016ff', padding: 10, borderRadius: 33 }}>
          <center>
          <h2>Edit Student</h2>
          <input value={editForm.name || ''} onChange={e => setEditForm({ ...editForm, name: e.target.value })} /><br />{' '}
          <input value={editForm.rollNo || ''} onChange={e => setEditForm({ ...editForm, rollNo: e.target.value })} /><br />{' '}
          <input value={editForm.class || ''} onChange={e => setEditForm({ ...editForm, class: e.target.value })} /><br />{' '}
          <input value={editForm.section || ''} onChange={e => setEditForm({ ...editForm, section: e.target.value })} /><br />{' '}
          <input value={editForm.contact || ''} onChange={e => setEditForm({ ...editForm, contact: e.target.value })} /><br />{' '}
          <div style={{ marginTop: 8 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditing(null)} style={{ marginLeft: 8 }}>Cancel</button>
          </div>
          </center>
        </form>
      )}
    </div>
  );
}
