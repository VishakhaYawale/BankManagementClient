import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'
import axios from "axios"
import { 
    FaArrowUp, FaArrowDown, FaHistory, 
    FaWallet, FaUserCircle, FaExchangeAlt, 
    FaRegCalendarAlt 
} from "react-icons/fa";
import '../Dashboard/Dashboard.css'

const Dashboard = () => {
    const [balance, setBalance] = useState(0)
    const [userName, setUserName] = useState('')
    const [transactions, setTransactions] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const fetchDashboardData = async () => {
            const token = localStorage.getItem('token')
            const headers = { Authorization: `Bearer ${token}` }

            try {
                // Fetching all data in parallel for better performance
                const [balanceRes, profileRes, transRes] = await Promise.all([
                    axios.get('http://localhost:8001/api/user/balance', { headers }),
                    axios.get('http://localhost:8001/api/auth/me', { headers }),
                    axios.get('http://localhost:8001/api/transactions/', { headers })
                ])

                setBalance(balanceRes.data.balance)
                setUserName(profileRes.data.name)
                setTransactions(transRes.data.slice(0, 5))
            } catch (error) {
                console.error('Error syncing dashboard:', error)
            }
        }
        fetchDashboardData()
    }, [])

    return (
        <Container fluid className="dashboard-container py-4">
            
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    
                    <h3 className="fw-bold m-0">Welcome , {userName.split(' ')[0]}! 👋</h3>
                </div>
                <FaUserCircle size={40} className="text-primary opacity-50" />
            </div>

            <Row className="g-4">
                
                <Col lg={12}>
                    <Card className="balance-card shadow-sm border-0 text-white p-3">
                        <Card.Body>
                            <Row className="align-items-center">
                                <Col md={6}>
                                    <div className="d-flex align-items-center gap-2 mb-2 opacity-75">
                                        <FaWallet /> <span>Current Balance</span>
                                    </div>
                                    <h1 className="balance-amount display-5 fw-bold">₹{balance.toLocaleString('en-IN')}</h1>
                                </Col>
                                <Col md={6} className="mt-4 mt-md-0">
                                    <Row className="g-2">
                                        <Col xs={4}>
                                            <Button variant="light" className="action-pill" onClick={() => navigate("/user/send")}>
                                                <FaArrowUp /> <span>Send</span>
                                            </Button>
                                        </Col>
                                        <Col xs={4}>
                                            <Button variant="light" className="action-pill" onClick={() => navigate("/user/deposit")}>
                                                <FaArrowDown /> <span>Deposit</span>
                                            </Button>
                                        </Col>
                                        <Col xs={4}>
                                            <Button variant="light" className="action-pill" onClick={() => navigate("/user/history")}>
                                                <FaHistory /> <span>Log</span>
                                            </Button>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            
            <div className="recent-transactions mt-5">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold m-0">Recent Activity</h5>
                    <Button variant="link" className="text-decoration-none fw-semibold" onClick={() => navigate("/user/history")}>View All</Button>
                </div>

                {transactions.length === 0 ? (
                    <Card className="p-5 border-0 shadow-sm text-center">
                        <div className="opacity-25 mb-3"><FaExchangeAlt size={40} /></div>
                        <p className="text-muted m-0">No transactions recorded yet.</p>
                    </Card>
                ) : (
                    transactions.map((transaction, index) => (
                        <TransactionItem key={index} {...transaction} />
                    ))
                )}
            </div>
        </Container>
    )
}

const TransactionItem = ({ type, amount, date, userName,sender,recipient, status }) => {
    
    const isCredit = type.toLowerCase().includes('deposit') || type.toLowerCase().includes('received');

    const displayName= 
    type==='send' 
    ? recipient?.name
    :type==='deposit'
    ?'Self Deposit'
    :sender?.name
    
    return (
         <Card className="transaction-item mb-3 border-0 shadow-sm">
      <Card.Body className="d-flex justify-content-between align-items-center py-3">

        <div className="d-flex align-items-center gap-3">

          <div className={`icon-circle ${isCredit ? 'bg-success-light' : 'bg-danger-light'}`}>
            {isCredit ? <FaArrowDown className="text-success" /> : <FaArrowUp className="text-danger" />}
          </div>

          <div>
            <div className="fw-bold text-dark">{displayName}</div>

            <div className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '0.85rem' }}>
              <FaRegCalendarAlt size={12} /> {new Date(date).toLocaleString()} • {type}
            </div>
          </div>

        </div>

        <div className="text-end">
          <div className={`fw-bold ${isCredit ? 'text-success' : 'text-dark'}`}>
            {isCredit ? '+' : '-'} ₹{amount.toLocaleString('en-IN')}
          </div>

          <small className={`text-uppercase fw-bold status-text ${status}`}>
            {status}
          </small>
        </div>

      </Card.Body>
    </Card>
    )
}

export default Dashboard