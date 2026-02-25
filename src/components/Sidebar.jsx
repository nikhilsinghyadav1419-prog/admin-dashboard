function Sidebar(){
  return(
    <div className="w-64 h-screen bg-blue-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
      <ul className="space-y-4">
        <li className="hover:bg-blue-700 p-2 rounded">Dashboard</li>
        <li className="hover:bg-blue-700 p-2 rounded">Users</li>
        <li className="hover:bg-blue-700 p-2 rounded">Sales</li>
        <li className="hover:bg-blue-700 p-2 rounded">Products</li>
        <li className="hover:bg-blue-700 p-2 rounded">Settings</li>
      </ul>
    </div>
  )
}
export default Sidebar;