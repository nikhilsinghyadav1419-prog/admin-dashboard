import {useState} from "react";

const users=[
 {name:"Nikhil",email:"nikhil@gmail.com",role:"Admin",status:"Active"},
 {name:"Rahul",email:"rahul@gmail.com",role:"User",status:"Active"},
 {name:"Priya",email:"priya@gmail.com",role:"Editor",status:"Blocked"},
];

function UsersTable(){
 const [search,setSearch]=useState("");

 const filtered=users.filter(u=>
   u.name.toLowerCase().includes(search.toLowerCase())
 );

 return(
  <div className="bg-white p-6 rounded shadow mt-8">
   <h3 className="text-lg font-semibold mb-4">Recent Users</h3>

   <input
    type="text"
    placeholder="Search user..."
    className="border p-2 mb-4 w-full rounded"
    onChange={(e)=>setSearch(e.target.value)}
   />

   <table className="w-full border">
    <thead className="bg-gray-200">
      <tr>
        <th className="p-2 border">Name</th>
        <th className="p-2 border">Email</th>
        <th className="p-2 border">Role</th>
        <th className="p-2 border">Status</th>
      </tr>
    </thead>

    <tbody>
      {filtered.map((u,i)=>(
        <tr key={i}>
          <td className="p-2 border">{u.name}</td>
          <td className="p-2 border">{u.email}</td>
          <td className="p-2 border">{u.role}</td>
          <td className={`p-2 border ${u.status==="Active"?"text-green-600":"text-red-500"}`}>
            {u.status}
          </td>
        </tr>
      ))}
    </tbody>
   </table>
  </div>
 )
}
export default UsersTable;