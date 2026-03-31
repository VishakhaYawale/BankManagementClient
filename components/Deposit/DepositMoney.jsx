import { useState } from "react"
import axios from "axios"
import { Container, Form, Button, Alert , Card } from 'react-bootstrap'
import './DepositMoney.css'
import { FaMoneyBillWave, FaLock } from "react-icons/fa"
import { Spinner } from "react-bootstrap"
import { FaCheckCircle } from "react-icons/fa"
import { useContext } from "react"
import { AuthContext } from "../context/authContext"

const DepositMoney = () => {
    const [amount, setAmount] = useState('')
    const [transactionPin, setTransactionPin] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading,setLoading]=useState(false)

    const {fetchNotifications}=useContext(AuthContext)

    const handleDeposit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)
            setError('')

            setSuccess('')

            const token = localStorage.getItem('token')
            console.log({ amount, transactionPin })
            const response = await axios.post('http://localhost:8001/api/transactions', {
                type: 'deposit',
                amount,
                transactionPin
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            setSuccess('Deposit Successful')
            fetchNotifications()
            setAmount('')
            setTransactionPin('')
            
            
        } catch (error) {
            setError('Failed to deposit,please check your pin and try again')
            console.log(error.response?.data)
        }finally{
            setLoading(false)
        }
    }

    return (

        <Container fluid className="deposit-page">
      <Card className="deposit-card">
        <Card.Body>
          <div className="deposit-header">
            <div className="icon-circle-deposit">
              <FaMoneyBillWave className="deposit-icon" />
            </div>
            <h3>Deposit Money</h3>
            <p>Add funds to your account securely</p>
          </div>

          <Form onSubmit={handleDeposit} className="custom-form">
            <Form.Group className="mb-4">
              <Form.Label className="custom-label">Amount to Deposit</Form.Label>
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

            <Button type="submit" className="deposit-btn" disabled={loading}>
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Processing...
                </>
              ) : (
                "Confirm Deposit"
              )}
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

export default DepositMoney
