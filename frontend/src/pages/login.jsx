import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Typography, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";
import { loginAPI } from "../util/api";

const { Title } = Typography;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = async (values) => {
    try {
      const res = await loginAPI(values.email, values.password);
      login({
        access_token: res.DT.access_token,
        user: res.DT.user
      });
      message.success("Login success");
      navigate("/");
    } catch (error) {
      message.error(error?.response?.data?.EM || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <Title level={2}>Login</Title>
        <Form layout="vertical" onFinish={onFinish} requiredMark="optional">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email" },
              { type: "email", message: "Email is invalid" }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
          </Form.Item>

          <Button className="btn-dark" htmlType="submit" block>
            Login
          </Button>
        </Form>
        <p className="auth-link">
          No account? <Link to="/register">Register</Link>
        </p>
      </Card>
    </div>
  );
};

export default Login;
