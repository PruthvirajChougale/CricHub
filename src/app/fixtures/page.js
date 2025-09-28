"use client";

import { Row, Col, Button } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Fixtures() {
  const router = useRouter();
  const [data, setData] = useState([]);

  const getFixtures = async () => {
    const res = await axios.get("/api/getFixtures");
    setData(res.data);
    console.log(res.data);
  };

  useEffect(() => {
    getFixtures();
  }, []);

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
              Fixtures
            </h1>
            <span style={{ fontSize: "1rem", color: "#555" }}>ICC Internationals</span>
          </div>

          {/* Right side: Back button */}
          <div>
            <Button type="default" onClick={()=>{router.push("/dashboard")}}>Back</Button>
          </div>
        </Row>
      </div>


      {/* Fixtures List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {data.map((item) => (
          <Row
            key={item._id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              padding: "1.5rem",
              margin: "0 0.5rem",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0px)")
            }
          >
            <Col
              span={8}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                fontWeight: 500,
                color: "#333",
              }}
            >
              <span style={{ fontSize: "1rem", fontWeight: 600 }}>
                {item.date}
              </span>
              <span style={{ fontSize: "0.9rem", color: "#ed64dd" }}>
                {item.format}
              </span>
              <span style={{ fontSize: "0.9rem", marginTop: "0.3rem" }}>
                {item.info}
              </span>
            </Col>

            <Col
              span={8}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 500,
                color: "#555",
              }}
            >
              <span style={{ fontSize: "1rem" }}>{item.teams[0]}</span>
              <span style={{ fontSize: "1rem" }}>{item.teams[1]}</span>
              <span
                style={{
                  marginTop: "0.5rem",
                  color: "#1890ff",
                  fontWeight: 600,
                }}
              >
                {item.result}
              </span>
            </Col>

            <Col
              span={8}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                justifyContent: "center",
                fontWeight: 500,
                color: "#555",
              }}
            >
              <span style={{ fontSize: "0.9rem" }}>{item.venue}</span>
            </Col>
          </Row>
        ))}
      </div>
    </div>
  );
}
