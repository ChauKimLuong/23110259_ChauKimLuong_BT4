import { MailOutlined, SafetyCertificateOutlined, UserOutlined } from "@ant-design/icons";
import { Card, Descriptions, Tag, Typography } from "antd";
import { Navigate } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";

const { Title } = Typography;

const User = () => {
  const { auth, loading } = useAuth();

  if (!loading && !auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Card className="profile-card">
      <div className="profile-header">
        <div>
          <Title level={2}>Thông tin tài khoản</Title>
        </div>
      </div>

      <Descriptions className="profile-descriptions" bordered column={1}>
        <Descriptions.Item label={<><UserOutlined /> Name</>}>
          {auth.user?.name}
        </Descriptions.Item>
        <Descriptions.Item label={<><MailOutlined /> Email</>}>
          {auth.user?.email}
        </Descriptions.Item>
        <Descriptions.Item label={<><SafetyCertificateOutlined /> Role</>}>
          <Tag className="role-tag">{auth.user?.role}</Tag>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

export default User;
