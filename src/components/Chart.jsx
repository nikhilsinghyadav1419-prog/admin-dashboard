import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

const data=[
  {month:"Jan",sales:4000},
  {month:"Feb",sales:3000},
  {month:"Mar",sales:5000},
  {month:"Apr",sales:4000},
  {month:"May",sales:6000},
  {month:"Jun",sales:7000},
];

function Chart(){
  return(
    <div className="bg-white p-6 rounded shadow mt-8">
      <h3 className="text-lg font-semibold mb-4">Sales Overview</h3>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="month"/>
            <YAxis/>
            <Tooltip/>
            <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
export default Chart;