// import { useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer
// } from "recharts";

// const data = [
//   { month: "Jan", sales: 4000 },
//   { month: "Feb", sales: 3000 },
//   { month: "Mar", sales: 5000 },
//   { month: "Apr", sales: 4000 },
//   { month: "May", sales: 6000 },
//   { month: "Jun", sales: 7000 },
// ];

// const users = [
//   { name: "Nikhil", email: "nikhil@gmail.com", role: "Admin", status: "Active" },
//   { name: "Rahul", email: "rahul@gmail.com", role: "User", status: "Active" },
//   { name: "Priya", email: "priya@gmail.com", role: "Editor", status: "Blocked" },
// ];

// function App() {

//   const [search, setSearch] = useState("");

//   const filteredUsers = users.filter(user =>
//     user.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex">

//       {/* Sidebar */}
//       <div className="w-64 h-screen bg-blue-900 text-white p-5">
//         <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
//         <ul className="space-y-4">
//           <li className="hover:bg-blue-700 p-2 rounded">Dashboard</li>
//           <li className="hover:bg-blue-700 p-2 rounded">Users</li>
//           <li className="hover:bg-blue-700 p-2 rounded">Sales</li>
//           <li className="hover:bg-blue-700 p-2 rounded">Products</li>
//           <li className="hover:bg-blue-700 p-2 rounded">Settings</li>
//         </ul>
//       </div>

//       {/* Main */}
//       <div className="flex-1 bg-gray-100 min-h-screen">

//         {/* Navbar */}
//         <div className="bg-white p-4 shadow flex justify-between">
//           <h1 className="text-xl font-bold">Dashboard</h1>
//           <div>Admin</div>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           <h2 className="text-2xl font-bold mb-6">Welcome Nikhil 👋</h2>

//           {/* Cards */}
//           <div className="grid grid-cols-4 gap-6">
//             <div className="bg-white p-5 rounded shadow">
//               <h3>Total Users</h3>
//               <p className="text-2xl font-bold">1,240</p>
//             </div>

//             <div className="bg-white p-5 rounded shadow">
//               <h3>Revenue</h3>
//               <p className="text-2xl font-bold">₹75,000</p>
//             </div>

//             <div className="bg-white p-5 rounded shadow">
//               <h3>Orders</h3>
//               <p className="text-2xl font-bold">320</p>
//             </div>

//             <div className="bg-white p-5 rounded shadow">
//               <h3>Growth</h3>
//               <p className="text-2xl font-bold">+15%</p>
//             </div>
//           </div>

//           {/* Chart */}
//           <div className="bg-white p-6 rounded shadow mt-8">
//             <h3 className="text-lg font-semibold mb-4">Sales Overview</h3>
//             <div className="w-full h-80">
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={data}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line
//                     type="monotone"
//                     dataKey="sales"
//                     stroke="#2563eb"
//                     strokeWidth={3}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Users Table */}
//           <div className="bg-white p-6 rounded shadow mt-8">
//             <h3 className="text-lg font-semibold mb-4">Recent Users</h3>

//             {/* Search */}
//             <input
//               type="text"
//               placeholder="Search user..."
//               className="border p-2 mb-4 w-full rounded"
//               onChange={(e) => setSearch(e.target.value)}
//             />

//             <table className="w-full border">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="p-2 border">Name</th>
//                   <th className="p-2 border">Email</th>
//                   <th className="p-2 border">Role</th>
//                   <th className="p-2 border">Status</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredUsers.map((u, index) => (
//                   <tr key={index}>
//                     <td className="p-2 border">{u.name}</td>
//                     <td className="p-2 border">{u.email}</td>
//                     <td className="p-2 border">{u.role}</td>
//                     <td
//                       className={`p-2 border ${
//                         u.status === "Active"
//                           ? "text-green-600"
//                           : "text-red-500"
//                       }`}
//                     >
//                       {u.status}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Chart from "./components/Chart";
import UsersTable from "./components/UsersTable";

function App(){
  return(
    <div className="flex">
      <Sidebar/>

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar/>

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">Welcome Nikhil 👋</h2>
          <Cards/>
          <Chart/>
          <UsersTable/>
        </div>
      </div>
    </div>
  )
}
export default App;