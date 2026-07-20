import React from 'react';
import StudentList from './components/StudentList';

export default function App(){
  return (
    <div style={{maxWidth:900,margin:'24px auto', fontFamily:'Arial, Helvetica, sans-serif',background:"#a1f10eff"}}>
      <center>
      <h1>Student Management System</h1>
      </center>
      <StudentList />
    </div>
  );
}