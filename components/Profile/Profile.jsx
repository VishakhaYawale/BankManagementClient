import { useEffect, useState, useContext } from "react"
import axios from "axios"
import { Modal, Container, Row, Col, Card, ListGroup, Badge, Button } from 'react-bootstrap'
import { 
  User, ShieldCheck, CreditCard, Bell, LogOut, 
  ChevronRight, Wallet, CheckCircle, Smartphone 
} from 'lucide-react'
import { AuthContext } from "../context/authContext"
import PasswordChange from "./PasswordChange/PasswordChange"
import TransactionPinChange from "./TransactionPinChange/TransactionPinChange"
import "./Profile.css"

const Profile = () => {
    const [show, setShow] = useState(false)
    const [showPin, setShowPin] = useState(false)
    const [balance, setBalance] = useState(0)
    const [userName, setUserName] = useState("User")
    const { handleLogout } = useContext(AuthContext)

    // Combined fetches or single data point handling
    useEffect(() => {
        const token = localStorage.getItem('token')
        const headers = { Authorization: `Bearer ${token}` }

        const fetchData = async () => {
            try {
                const [balRes, profileRes] = await Promise.all([
                    axios.get('http://localhost:8001/api/user/balance', { headers }),
                    axios.get('http://localhost:8001/api/auth/me', { headers })
                ])
                setBalance(balRes.data.balance)
                setUserName(profileRes.data.name)
            } catch (error) {
                console.error('Error fetching data:', error)
            }
        }
        fetchData()
    }, [])

    return (
        <Container className="profile-wrapper py-5">
            <Row className="justify-content-center">
                <Col lg={10}>
                    {/* Header Section */}
                    <div className="profile-header mb-4 d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <div className="avatar-circle me-3">
                                {userName?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="mb-0 fw-bold">Account Settings</h3>
                                <p className="text-muted mb-0">Manage your profile and security</p>
                            </div>
                        </div>
                        <Badge bg="success" className="px-3 py-2 rounded-pill">
                            <CheckCircle size={14} className="me-1" /> Verified
                        </Badge>
                    </div>

                    <Row>
                        {/* Left Column: Balance & Stats */}
                        <Col md={5} className="mb-4">
                            <Card className="balance-card h-100 border-0 shadow-sm">
                                <Card.Body className="p-4 d-flex flex-column justify-content-between">
                                    <div>
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="text-white-50 text-uppercase fw-bold small">Total Balance</span>
                                            <Wallet className="text-white-50" size={20} />
                                        </div>
                                        <h1 className="balance-amount text-white mb-0">
                                            ₹{balance.toLocaleString('en-IN')}
                                        </h1>
                                    </div>
                                    <div className="mt-4 pt-3 border-top border-white-10">
                                        <small className="text-white-50 d-block mb-1">Account Holder</small>
                                        <h5 className="text-white mb-0">{userName}</h5>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Right Column: Settings */}
                        <Col md={7}>
                            <Card className="settings-card border-0 shadow-sm">
                                <ListGroup variant="flush">
                                    <div className="px-4 py-3 border-bottom">
                                        <h6 className="mb-0 fw-bold">Security & Privacy</h6>
                                    </div>
                                    
                                    <ListGroup.Item action onClick={() => setShow(true)} className="d-flex align-items-center justify-content-between py-3 px-4">
                                        <div className="d-flex align-items-center">
                                            <div className="icon-box me-3"><ShieldCheck size={20} /></div>
                                            <div>
                                                <div className="fw-semibold">Login Password</div>
                                                <small className="text-muted">Update your security credential</small>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-muted" />
                                    </ListGroup.Item>

                                    <ListGroup.Item action onClick={() => setShowPin(true)} className="d-flex align-items-center justify-content-between py-3 px-4">
                                        <div className="d-flex align-items-center">
                                            <div className="icon-box me-3"><CreditCard size={20} /></div>
                                            <div>
                                                <div className="fw-semibold">Transaction PIN</div>
                                                <small className="text-muted">Change your 5-digit security PIN</small>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-muted" />
                                    </ListGroup.Item>

                                    <div className="px-4 py-3 border-bottom border-top bg-light-subtle">
                                        <h6 className="mb-0 fw-bold">Preferences</h6>
                                    </div>

                                    <ListGroup.Item action className="d-flex align-items-center justify-content-between py-3 px-4">
                                        <div className="d-flex align-items-center">
                                            <div className="icon-box me-3"><Bell size={20} /></div>
                                            <div>
                                                <div className="fw-semibold">Notifications</div>
                                                <small className="text-muted">Email and Push alerts</small>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-muted" />
                                    </ListGroup.Item>

                                    <ListGroup.Item action className="d-flex align-items-center justify-content-between py-3 px-4">
                                        <div className="d-flex align-items-center">
                                            <div className="icon-box me-3"><Smartphone size={20} /></div>
                                            <div>
                                                <div className="fw-semibold">Linked Devices</div>
                                                <small className="text-muted">Manage active sessions</small>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-muted" />
                                    </ListGroup.Item>

                                    <ListGroup.Item action onClick={handleLogout} className="d-flex align-items-center py-3 px-4 text-danger border-top">
                                        <LogOut size={20} className="me-3" />
                                        <div className="fw-semibold">Log Out</div>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            {/* Modals remain the same but use shared classes */}
            <Modal show={show} onHide={() => setShow(false)} centered backdrop="static">
                <Modal.Header closeButton className="border-0 pb-0">
                    <Modal.Title className="fw-bold">Change Password</Modal.Title>
                </Modal.Header>
                <Modal.Body className="pt-2">
                    <PasswordChange />
                </Modal.Body>
            </Modal>

            <Modal show={showPin} onHide={() => setShowPin(false)} centered backdrop="static">
                <Modal.Header closeButton className="border-0 pb-0">
                    <Modal.Title className="fw-bold">Transaction PIN</Modal.Title>
                </Modal.Header>
                <Modal.Body className="pt-2">
                    <TransactionPinChange />
                </Modal.Body>
            </Modal>
        </Container>
    )
}

export default Profile