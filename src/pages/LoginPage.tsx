import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input } from 'antd';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const onFinish = (values: any) => {
    console.log('Success:', values);
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-form-wrapper">
          <h1 className="login-title">Sign In</h1>
          <p className="login-subtitle">Enter your email and password to sign in!</p>

          <Form
            name="normal_login"
            className="login-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="email"
              className="form-item-email"
              label={<label>Email</label>}
              rules={[{ required: true, message: 'Please input your Email!' }]}
            >
              <Input 
                prefix={<MailOutlined className="site-form-item-icon" style={{ color: 'var(--text-light)' }} />} 
                placeholder="name@domain.com" 
              />
            </Form.Item>
            
            <Form.Item
              name="password"
              className="form-item-password"
              label={<label>Password</label>}
              rules={[{ required: true, message: 'Please input your Password!' }]}
            >
              <Input.Password
                prefix={<LockOutlined className="site-form-item-icon" style={{ color: 'var(--text-light)' }} />}
                type="password"
                placeholder="********"
              />
            </Form.Item>

            <Form.Item className="form-item-actions">
              <div className="login-actions">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox><span className="checkbox-label">Keep me signed in</span></Checkbox>
                </Form.Item>

                <a className="forgot-password" href="#">
                  Forgot Password!
                </a>
              </div>
            </Form.Item>

            <Form.Item className="form-item-button">
              <Button type="primary" htmlType="submit" className="login-form-button" block size="large">
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <p className="signup-prompt">
            Not registered yet? <a href="#">Sign Up</a>
          </p>
        </div>
      </div>

      <div className="login-right">
        <div className="branding">
          <img src="/logo-white.png" alt="Network App Logo" className="logo" />
          <h2 className="brand-name">Network App</h2>
        </div>
      </div>
    </div>
  );
};
