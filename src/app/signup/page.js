"use client";

import { Row, Col, Card, Form, Input, Divider, Button, message, Checkbox } from "antd";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function SignupPage() {
  const [terms, setTerms] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setTerms(e.target.checked);
  };

  const onFinish = async (values) => {
    if (!terms) {
      message.error("You must accept the terms and conditions");
      return;
    }
    try {
      const res = await axios.post("/api/signup", values);
      message.success("Signed up successfully");
      router.push("/login"); // Next.js navigation
    } catch (error) {
      message.error(error.response?.data?.message || "Signup failed");
      console.error(error);
    }
  };

  return (
    <Form onFinish={onFinish}>
      <Row justify="center" style={{ marginTop: "3rem" }}>
        <Col xs={24} md={12}>
          <Card className="loginCard" style={{ padding: "2rem" }}>
            <h2 style={{ textAlign: "center" }}>SIGNUP</h2>
            <Divider />

            <Form.Item
              name="name"
              label="name"
              rules={[{ required: true, message: "Please enter your Username" }]}
            >
              <Input placeholder="Username" />
            </Form.Item>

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

            <Checkbox style={{ marginBottom: "1rem" }} onChange={handleChange}>
              I have read all the terms and conditions and I accept.
            </Checkbox>

            <Divider />
            <Button type="primary" htmlType="submit" block style={{ backgroundColor: "rgb(96, 96, 255)" }}>
              Sign up
            </Button>
          </Card>
        </Col>
      </Row>
    </Form>
  );
}
