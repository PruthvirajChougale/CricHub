"use client";

import { Row, Col, Card ,Button} from "antd";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Fixtures() {
  const router = useRouter();
  const [MensBattingdata, setMensBattingData] = useState([]);
  const [MensBowlingdata, setMensBowlingData] = useState([]);
  const [MensAllrounderdata, setMensAllrounderData] = useState([]);

  const getBattingRankingsMens = async () => {
    const res = await axios.get("/api/getBattingRankingsMens");
    setMensBattingData(res.data);
    console.log(res.data);
  };

  const getBowlingRankingsMens = async () => {
    const res = await axios.get("/api/getBowlingRankingsMens");
    setMensBowlingData(res.data);
    console.log(res.data);
  };

  const getAllrounderRankingsMens = async () => {
    const res = await axios.get("/api/getAllrounderRankingsMens");
    setMensAllrounderData(res.data);
    console.log(res.data);
  };

  useEffect(() => {
    getBattingRankingsMens();
    getBowlingRankingsMens();
    getAllrounderRankingsMens();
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
              PLAYER RANKINGS - MEN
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
        MEN'S BATTING RANKINGS
      </h1>

      <Row gutter={[16, 16]}>
        {MensBattingdata.map((item, idx) => (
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

        <h1 style={{ color: "#001f5b", fontSize: "2rem", marginBottom: "2rem",marginTop: "2rem" }}>
        MEN'S BOWLING RANKINGS
      </h1>

      <Row gutter={[16, 16]}>
        {MensBowlingdata.map((item, idx) => (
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

      <h1 style={{ color: "#001f5b", fontSize: "2rem", marginBottom: "2rem",marginTop: "2rem" }}>
        MEN'S ALLROUNDER RANKINGS
      </h1>

      <Row gutter={[16, 16]}>
        {MensAllrounderdata.map((item, idx) => (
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

      {/* <h1 style={{ color: "#001f5b", fontSize: "2rem", marginBottom: "2rem", marginTop:"2rem" }}>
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
      </Row> */}
    </div>
  );
}
