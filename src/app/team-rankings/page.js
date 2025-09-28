// "use client";

// import { Row, Col, Button } from "antd";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// export default function Fixtures() {
//   const router = useRouter();
//   const [Mensdata, setMensData] = useState([]);
//   const [Womensdata, setWomensData] = useState([]);

//   const getRankingsMens = async () => {
//     const res = await axios.get("/api/getRankingsMens");
//     setMensData(res.data);
//     console.log(res.data);
//   };

//   const getRankingsWomens = async () => {
//     const res = await axios.get("/api/getRankingsWomens");
//     setWomensData(res.data);
//     console.log(res.data);
//   };

//   useEffect(() => {
//     getRankingsMens();
//     getRankingsWomens();
//   }, []);
//   return(
//     <>
//       <div style={{ backgroundColor: "#f0f2f5", padding: "2rem 1rem" }}>
//       <div
//         style={{
//           backgroundColor: "#fff",
//           borderRadius: "12px",
//           padding: "1.5rem 2rem",
//           marginBottom: "2rem",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
//         }}
//       >
//         <Row align="middle" justify="space-between" style={{ width: "100%" }}>
//           {/* Left side: Title & subtitle */}
//           <div style={{ display: "flex", flexDirection: "column" }}>
//             <h1 style={{ margin: 0, fontSize: "2rem", color: "#1890ff" }}>
//               TEAM RANKINGS
//             </h1>
//             <span style={{ fontSize: "1rem", color: "#555" }}>ICC Internationals</span>
//           </div>

//           {/* Right side: Back button */}
//           <div>
//             <Button type="default" onClick={()=>{router.push("/dashboard")}}>Back</Button>
//           </div>
//         </Row>
//       </div>
//         <Row>
//             {Mensdata.map((item)=>(
//                   <Col key={item._id} span={8}>
//                     <Row style={{width:"100%"}}>
//                       {item.texts.map((team,index)=>(
//                           <div key={index}>
//                               {team}
//                           </div>
//                       ))}
//                     </Row>
//                 </Col>
//             ))}
//         </Row>
//     </div>
//     </>
//   );
// }
// "use client";

// import { Row, Col, Button, Table } from "antd";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// export default function Fixtures() {
//   const router = useRouter();
//   const [Mensdata, setMensData] = useState([]);
//   const [Womensdata, setWomensData] = useState([]);

//   const getRankingsMens = async () => {
//     const res = await axios.get("/api/getRankingsMens");
//     setMensData(res.data);
//     console.log(res.data);
//   };

//   const getRankingsWomens = async () => {
//     const res = await axios.get("/api/getRankingsWomens");
//     setWomensData(res.data);
//     console.log(res.data);
//   };

//   useEffect(() => {
//     getRankingsMens();
//     getRankingsWomens();
//   }, []);

//   // Columns for Ant Design Table
//   const columns = [
//     {
//       title: "Rank",
//       dataIndex: "rank",
//       key: "rank",
//       width: "10%",
//       render: (_, __, index) => index + 1,
//     },
//     {
//       title: "Team",
//       dataIndex: "texts",
//       key: "team",
//       render: (texts) => texts.join(", "), // join array of texts if multiple
//     },
//   ];

//   return (
//     <div style={{ backgroundColor: "#f0f2f5", padding: "2rem 1rem" }}>
//       <div
//         style={{
//           backgroundColor: "#fff",
//           borderRadius: "12px",
//           padding: "1.5rem 2rem",
//           marginBottom: "2rem",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
//         }}
//       >
//         <Row align="middle" justify="space-between" style={{ width: "100%" }}>
//           {/* Left side: Title & subtitle */}
//           <div style={{ display: "flex", flexDirection: "column" }}>
//             <h1 style={{ margin: 0, fontSize: "2rem", color: "#1890ff" }}>
//               TEAM RANKINGS
//             </h1>
//             <span style={{ fontSize: "1rem", color: "#555" }}>ICC Internationals</span>
//           </div>

//           {/* Right side: Back button */}
//           <div>
//             <Button type="default" onClick={() => router.push("/dashboard")}>
//               Back
//             </Button>
//           </div>
//         </Row>
//       </div>

//       <Row gutter={[16, 16]}>
//         <Col span={24}>
//           <Table
//             columns={columns}
//             dataSource={Mensdata}
//             rowKey={(record) => record._id}
//             pagination={false}
//             bordered
//             title={() => <strong>Mens Team Rankings</strong>}
//           />
//         </Col>

//         <Col span={24} style={{ marginTop: "2rem" }}>
//           <Table
//             columns={columns}
//             dataSource={Womensdata}
//             rowKey={(record) => record._id}
//             pagination={false}
//             bordered
//             title={() => <strong>Womens Team Rankings</strong>}
//           />
//         </Col>
//       </Row>
//     </div>
//   );
// }
"use client";

import { Row, Col, Card ,Button} from "antd";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Fixtures() {
  const router = useRouter();
  const [Mensdata, setMensData] = useState([]);
  const [Womensdata, setWomensData] = useState([]);

  const getRankingsMens = async () => {
    const res = await axios.get("/api/getRankingsMens");
    setMensData(res.data);
    console.log(res.data);
  };

  const getRankingsWomens = async () => {
    const res = await axios.get("/api/getRankingsWomens");
    setWomensData(res.data);
    console.log(res.data);
  };

  useEffect(() => {
    getRankingsMens();
    getRankingsWomens();
  }, []);

  const borderColors = ["#4CAF50", "#00BCD4", "#E91E63", "#FFC107", "#9C27B0"];

  return (
    <div style={{ backgroundColor: "#f0f2f5", padding: "2rem 1rem" }}>
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          padding: "1.5rem 2rem",
          marginBottom: "2rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        }}
      >
        <Row align="middle" justify="space-between" style={{ width: "100%" }}>
          {/* Left side: Title & subtitle */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h1 style={{ margin: 0, fontSize: "2rem", color: "#1890ff" }}>
              TEAM RANKINGS
            </h1>
            <span style={{ fontSize: "1rem", color: "#555" }}>ICC Internationals</span>
          </div>

          {/* Right side: Back button */}
          <div>
            <Button type="default" onClick={()=>{router.push("/dashboard")}}>Back</Button>
          </div>
        </Row>
      </div>
      <h1 style={{ color: "#001f5b", fontSize: "2rem", marginBottom: "2rem" }}>
        MEN'S TEAM RANKINGS
      </h1>

      <Row gutter={[16, 16]}>
        {Mensdata.map((item, idx) => (
          <Col xs={24} sm={12} md={8} key={item._id}>
            <Card
              title={item.title}
              bordered={true}
              style={{
                borderTop: `4px solid ${borderColors[idx % borderColors.length]}`,
                borderRadius: "12px",
              }}
              bodyStyle={{ padding: "1rem" }}
            >
              {item.texts.map((team, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0.5rem 0",
                    borderBottom: index !== item.texts.length - 1 ? "1px solid #eee" : "none",
                  }}
                >
                  <span>{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                  <span style={{ fontWeight: "bold",fontSize:"1rem" }}>{team}</span>
                  {/* <span>{team.points}</span> */}
                </div>
              ))}
            </Card>
          </Col>
        ))}
      </Row>
      <h1 style={{ color: "#001f5b", fontSize: "2rem", marginBottom: "2rem", marginTop:"2rem" }}>
        WOMEN'S TEAM RANKINGS
      </h1>

      <Row gutter={[16, 16]}>
        {Womensdata.map((item, idx) => (
          <Col xs={24} sm={12} md={8} key={item._id}>
            <Card
              title={item.title}
              bordered={true}
              style={{
                borderTop: `4px solid ${borderColors[idx % borderColors.length]}`,
                borderRadius: "12px",
              }}
              bodyStyle={{ padding: "1rem" }}
            >
              {item.texts.map((team, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0.5rem 0",
                    borderBottom: index !== item.texts.length - 1 ? "1px solid #eee" : "none",
                  }}
                >
                  <span>{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                  <span style={{ fontWeight: "bold",fontSize:"1rem" }}>{team}</span>
                </div>
              ))}
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
