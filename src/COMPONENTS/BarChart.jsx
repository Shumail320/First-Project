import { ResponsiveBar } from "@nivo/bar";

const data = [
  { month: "Jan", sales: 40 },
  { month: "Feb", sales: 60 },
  { month: "Mar", sales: 80 },
  { month: "Apr", sales: 50 },
];

const BarChart = () => {
  return (
    <div style={{ height: "400px" }}>
      <ResponsiveBar
        data={data}
        keys={["sales"]}
        indexBy="months"
        margin={{ top: 30, right: 30, bottom: 50, left: 50 }}
        padding={0.3}
        valueScale={{ type: "linear" }}
        indexScale={{ type: "band", round: true }}
        colors={{ scheme: "nivo" }}
        axisBottom={{
          legend: "Month",
          legendPosition: "middle",
          legendOffset: 40,
        }}
        axisLeft={{
          legend: "Sales",
          legendPosition: "middle",
          legendOffset: -40,
        }}
      />
    </div>
  );
};

export default BarChart;