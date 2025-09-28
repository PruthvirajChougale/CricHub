"use client";

import { Row, Col, Card, Button } from "antd";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  // Navigation handler
  const navigateTo = (path) => {
    router.push(path);
  };

  const sections = [
    {
      title: "Fixtures",
      description: "Check upcoming matches and schedules.",
      path: "/fixtures",
      color: "#1890ff",
    },
    {
      title: "Team Rankings",
      description: "View ICC team rankings and stats.",
      path: "/team-rankings",
      color: "#52c41a",
    },
    {
      title: "Player Rankings (Men's)",
      description: "Explore detailed player statistics.",
      path: "/player-rankings-men",
      color: "#faad14",
    },
    {
      title: "Player Rankings (Women's)",
      description: "Explore detailed player statistics.",
      path: "/player-rankings-women",
      color: "#eb2f96",
    }
    // {
    //   title: "Live Scores",
    //   description: "Get real-time scores of ongoing matches.",
    //   path: "/live-scores",
    //   color: "#eb2f96",
    // },
    // {
    //   title: "News",
    //   description: "Latest cricket news and updates.",
    //   path: "/news",
    //   color: "#13c2c2",
    // },
  ];

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#1890ff" }}>Welcome to Cricket Stats Hub</h1>
        <p style={{ fontSize: "1.2rem", color: "#555" }}>
          Navigate to different sections to explore cricket data
        </p>
      </div>

      {/* Sections / Buttons */}
      <Row gutter={[24, 24]} justify="center">
        {sections.map((section, idx) => (
          <Col key={idx} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                borderRadius: "12px",
                textAlign: "center",
                minHeight: "180px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
              <div>
                <h2 style={{ color: section.color }}>{section.title}</h2>
                <p style={{ color: "#555" }}>{section.description}</p>
              </div>
              <Button
                type="primary"
                style={{ backgroundColor: section.color, border: "none",marginTop:"1rem"}}
                onClick={() => navigateTo(section.path)}
              >
                Go
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
