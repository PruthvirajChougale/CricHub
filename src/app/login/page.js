"use client";

import { Row, Col, Card, Form, Input, Divider, Button, message, Checkbox } from "antd";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";

export default function LoginPage() {
  const [remember, setRemember] = useState(false);
  const router = useRouter();

  const handleChange = (e) => setRemember(e.target.checked);

  const onLogin = async (values) => {
    try {
      const res = await axios.post("/api/login", values);
      message.success("Logged in successfully");

      localStorage.setItem("token", res.data.jwtToken); // simple localStorage

      router.push("/dashboard"); // Next.js navigation
    } catch (error) {
      message.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <Form onFinish={onLogin}>
      <Row justify="center" style={{ marginTop: "3rem" }}>
        <Col xs={24} md={12}>
          <Card className="loginCard" style={{ padding: "2rem" }}>
            <h2 style={{ textAlign: "center" }}>LOGIN</h2>
            <Divider />
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: "Please enter your Email" }]}
            >
              <Input placeholder="Email" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: "Please enter your Password" }]}
            >
              <Input.Password placeholder="Password" />
            </Form.Item>

            <Checkbox onChange={handleChange} style={{ marginBottom: "1rem" }}>
              Remember me
            </Checkbox>

            <div style={{ marginBottom: "1rem" }}>
              <Link href="/forgotPassword">Forgot your password?</Link>
            </div>

            <Button type="primary" htmlType="submit" block style={{ backgroundColor: "rgb(96, 96, 255)" }}>
              Login
            </Button>

            <Divider />

            <div style={{ textAlign: "center" }}>
              Do not have an account? <Link href="/signup" style={{color:"blue"}}>Signup</Link>
            </div>
          </Card>
        </Col>
      </Row>
    </Form>
  );
}
