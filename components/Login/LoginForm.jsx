import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../Login/Login.css"
import axios from "axios"
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap'
import { Link } from "react-router-dom"

const LoginForm=()=>{
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[error,setError]=useState('')
    const[success,setSuccess]=useState('')
    const navigate=useNavigate()

    const handleLogin=async(e)=>{
        e.preventDefault()

        try {
            const response=await axios.post('http://localhost:8001/api/auth/login',{email,password})
            localStorage.setItem('token',response.data.token)
            navigate('/user/dashboard')
            
        } catch (error) {
            setError('Invalid Credentials')
        }
    }

    return(

    <Container className="d-flex justify-content-center align-items-center login-container">
      <Row className="w-100">
        <Col md={6} lg={5} className="mx-auto">
          <Form onSubmit={handleLogin} className="login-form">
            <h2 className="text-center mb-4">Login</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form.Group controlId="formEmail" className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
              />
            </Form.Group>
            <Form.Group controlId="formPassword" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              Login
            </Button>

            <p className="text-center mt-3">
                Don't have an account?{" "}

                <Link to="/register" className="regoster-link">
                Sign up 
                </Link>
            </p>

            <p className="text-center mt-2">
              <Link to ="/forgot-password" className="forgot-link">
              Forgot Password
              </Link>
            </p>
          </Form>
        </Col>
      </Row>
    </Container>
    )
}

export default LoginForm