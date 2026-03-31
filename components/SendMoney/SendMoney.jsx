import { useState, useEffect } from "react"
import axios from "axios"
import { Container, Form, Button, Alert,Card } from 'react-bootstrap'
import './SendMoney.css'
import { FaPaperPlane, FaUser, FaMoneyBillWave, FaLock } from "react-icons/fa"
import { Spinner } from "react-bootstrap"
import { FaCheckCircle } from "react-icons/fa"
import { useContext } from "react"
import { AuthContext } from "../context/authContext"

const SendMoney = () => {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [transactionPin, setTransactionPin] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [users, setUsers] = useState([])
  const[loading,setLoading]=useState(false)

  const{fetchNotifications}=useContext(AuthContext)


  useEffect(() => {

    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await axios.get('http://localhost:8001/api/user/users', {
          headers: { Authorization: `Bearer ${token}` },
        })
        console.log(response)
        setUsers(response.data)
      } catch (error) {
        console.log('Error Fetching users:', error)
      }
    }
    fetchUsers()
  }, [])

  const handleSendMoney = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      setError('')
      setSuccess('')
      const token = localStorage.getItem('token')
      const response = await axios.post('http://localhost:8001/api/transactions', {
        type: 'send', recipient, amount: Number(amount), transactionPin
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSuccess("Money has Sent Successfully")
      fetchNotifications()
      setRecipient('')
      setAmount('')
      setTransactionPin('')
    } catch (error) {
      console.log(error.response?.data)
      setError(error.response?.data?.message || "Transaction failed")
    }finally{
      setLoading(false)
    }

  }

  return (
    <Container fluid className="send-page">
      <Card className="send-card">
        <Card.Body>
          <div className="send-header">
            <div className="icon-circle">
               <FaPaperPlane className="send-icon" />
            </div>
            <h3>Send Money</h3>
            <p>Transfer funds instantly to NexusBank users</p>
          </div>

          <Form onSubmit={handleSendMoney} className="custom-form">
            <Form.Group className="mb-4">
              <Form.Label className="custom-label">Recipient</Form.Label>
              <div className="input-wrapper">
                <span className="input-icon"><FaUser /></span>
                <Form.Select
                  className="custom-input"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  required
                >
                  <option value="">Choose a contact</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>{user.name}</option>
                  ))}
                </Form.Select>
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="custom-label">Amount</Form.Label>
              <div className="input-wrapper">
                <span className="input-icon amount-symbol">₹</span>
                <Form.Control
                  className="custom-input"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="custom-label">Transaction PIN</Form.Label>
              <div className="input-wrapper">
                <span className="input-icon"><FaLock /></span>
                <Form.Control
                  className="custom-input"
                  type="password"
                  value={transactionPin}
                  onChange={(e) => setTransactionPin(e.target.value)}
                  placeholder="•••••"
                  maxLength={5}
                  required
                />
              </div>
            </Form.Group>

            <Button type="submit" className="send-btn" disabled={loading}>
              {loading ? <Spinner animation="border" size="sm" /> : "Confirm Transfer"}
            </Button>

            {error && <Alert variant="danger" className="custom-alert mt-4">{error}</Alert>}
            {success && (
              <Alert variant="success" className="custom-alert mt-4">
                <FaCheckCircle className="me-2" /> {success}
              </Alert>
            )}
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default SendMoney