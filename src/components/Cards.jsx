function Cards(){
  return(
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="bg-white p-5 rounded shadow">
        <h3>Total Users</h3>
        <p className="text-2xl font-bold">1,240</p>
      </div>

      <div className="bg-white p-5 rounded shadow">
        <h3>Revenue</h3>
        <p className="text-2xl font-bold">₹75,000</p>
      </div>

      <div className="bg-white p-5 rounded shadow">
        <h3>Orders</h3>
        <p className="text-2xl font-bold">320</p>
      </div>

      <div className="bg-white p-5 rounded shadow">
        <h3>Growth</h3>
        <p className="text-2xl font-bold">+15%</p>
      </div>
    </div>
  )
}
export default Cards;