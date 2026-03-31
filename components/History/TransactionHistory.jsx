import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import jsPDF from 'jspdf'
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap'
import './TransactionHistory.css'
import HHeader from "./HistoryHeader/HHeader"
import { FaArrowUp, FaArrowDown, FaFileDownload, FaHistory } from "react-icons/fa"

const TransactionHistory = () => {
    const [transactions, setTransactions] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [totalDeposit, setTotalDeposit] = useState(0)
    const [totalSent, setTotalSent] = useState(0)
    const [loading, setLoading] = useState(true)
    const[filter,setFilter]=useState('all')

    const filterTransactions=transactions.filter(t=>{
        if(filter==="send") return t.type==="send"
        if(filter==="deposit") return t.type==="deposit"
        return true
    })

    const navigate = useNavigate()
    const transactionsPerPage = 6

    const retrived = (deposit, send) => {
        setTotalDeposit(deposit)
        setTotalSent(send)
    }

    useEffect(() => {
        const fetchTransactions = async () => {
            const token = localStorage.getItem('token')
            try {
                const response = await axios.get('http://localhost:8001/api/transactions/', {
                    headers: { Authorization: `Bearer ${token}` },
                })
                setTransactions(response.data)
                
                const depositTotal = response.data
                    .filter(t => t.type === 'deposit')
                    .reduce((acc, t) => acc + t.amount, 0)
                const sendTotal = response.data
                    .filter(t => t.type === 'send')
                    .reduce((acc, t) => acc + t.amount, 0)

                retrived(depositTotal, sendTotal)
            } catch (error) {
                console.error('Error fetching transactions:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchTransactions()
    }, [])

    const totalPages = Math.ceil(filterTransactions.length / transactionsPerPage)
    const currentTransactions = filterTransactions.slice(
        (currentPage - 1) * transactionsPerPage,
        currentPage * transactionsPerPage
    )

    return (
        <Container fluid className="history-page">
            <HHeader setFilter={setFilter} retrived={retrived} downloadPDF={() => {}} />

            
            <div className="summary-dashboard mb-4">
                <div className="summary-card deposit">
                    <div className="summary-icon"><FaArrowDown /></div>
                    <div className="summary-details">
                        <span>Total Deposited</span>
                        <h3>₹{totalDeposit.toLocaleString("en-IN")}</h3>
                    </div>
                </div>
                <div className="summary-card sent">
                    <div className="summary-icon"><FaArrowUp /></div>
                    <div className="summary-details">
                        <span>Total Sent</span>
                        <h3>₹{totalSent.toLocaleString("en-IN")}</h3>
                    </div>
                </div>
            </div>

            <div className="section-title-row d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0 fw-bold text-secondary"><FaHistory className="me-2"/> Recent Activity</h5>
                <Badge bg="light" text="dark" className="p-2 border">Total: {transactions.length}</Badge>
            </div>

            <Row className="g-4">
                {currentTransactions.length === 0 ? (
                    <Col className="text-center py-5">
                        <div className="empty-state">
                            <p className="text-muted">No transactions found yet.</p>
                        </div>
                    </Col>
                ) : (
                    currentTransactions.map((transaction) => (
                        <Col key={transaction._id} xs={12} lg={6}>
                            <Card 
                                onClick={() => navigate(`/user/history/${transaction._id}`)}
                                className="history-card"
                            >
                                <Card.Body className="d-flex align-items-center">
                                    <div className={`type-indicator ${transaction.type}`}>
                                        {transaction.type === 'deposit' ? <FaArrowDown /> : <FaArrowUp />}
                                    </div>
                                    <div className="flex-grow-1 ms-3">
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <h6 className="mb-1 transaction-user">
                                                    {transaction.type === 'deposit' ? 'Wallet Deposit' : `Sent to ${transaction.recipient?.name || 'User'}`}
                                                </h6>
                                                <small className="text-muted">{new Date(transaction.date).toLocaleDateString()}</small>
                                            </div>
                                            <div className="text-end">
                                                <h5 className={`mb-1 fw-bold ${transaction.type === 'deposit' ? 'amount-plus' : 'amount-minus'}`}>
                                                    {transaction.type === 'deposit' ? '+' : '-'} ₹{transaction.amount}
                                                </h5>
                                                <Badge pill bg={transaction.status === 'Completed' ? 'success' : 'warning'} className="status-badge">
                                                    {transaction.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>

            
            {totalPages > 1 && (
                <div className="pagination-wrapper mt-5">
                    <Button 
                        variant="outline-primary"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                    >Prev</Button>
                    <span className="mx-4 fw-bold">Page {currentPage} of {totalPages}</span>
                    <Button 
                        variant="outline-primary"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                    >Next</Button>
                </div>
            )}
        </Container>
    )
}

export default TransactionHistory