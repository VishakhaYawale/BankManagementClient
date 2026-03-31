import React, { useState } from 'react'
import axios from 'axios'
import { Form, Button, Alert, InputGroup } from 'react-bootstrap'
import { KeyRound, Eye, EyeOff, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react'
import './TransactionPinChange.css'

const TransactionPinChange = () => {
    const [pins, setPins] = useState({ current: '', new: '', confirm: '' })
    const [showPins, setShowPins] = useState({ current: false, new: false, confirm: false })
    const [status, setStatus] = useState({ message: '', variant: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        // Only allow numbers for a PIN
        const value = e.target.value.replace(/\D/g, '');
        if (value.length <= 5) { // Common PIN limit
            setPins({ ...pins, [e.target.name]: value })
        }
    }

    const toggleVisibility = (field) => {
        setShowPins(prev => ({ ...prev, [field]: !prev[field] }))
    }

    const handlePinChange = async (e) => {
        e.preventDefault()
        setStatus({ message: '', variant: '' })

        if (pins.new !== pins.confirm) {
            return setStatus({ message: "New PINs do not match", variant: 'danger' })
        }
        if (pins.new.length !==5) {
            return setStatus({ message: "PIN must be at least 5 digits", variant: 'danger' })
        }

        setLoading(true)
        const token = localStorage.getItem('token')

        try {
            const response = await axios.post('http://localhost:8001/api/user/change-pin', 
                { currentPin: pins.current, newPin: pins.new, confirmNewPin: pins.confirm }, 
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setStatus({ message: response.data.message, variant: 'success' })
            setPins({ current: '', new: '', confirm: '' })
        } catch (error) {
            setStatus({ 
                message: error.response?.data?.message || 'Error Changing Pin', 
                variant: 'danger' 
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="pin-wrapper">
            <div className="text-center mb-4">
                <div className="pin-icon-header">
                    <ShieldCheck size={32} />
                </div>
                <p className="text-muted small mt-2">PIN protects your transfers and withdrawals</p>
            </div>

            {status.message && (
                <Alert variant={status.variant} className="d-flex align-items-center small py-2 mb-4">
                    {status.variant === 'success' ? <CheckCircle2 size={16} className="me-2" /> : <AlertCircle size={16} className="me-2" />}
                    {status.message}
                </Alert>
            )}

            <Form onSubmit={handlePinChange}>
                <Form.Group className="mb-3">
                    <Form.Label className="fw-bold small">CURRENT PIN</Form.Label>
                    <InputGroup className="pin-input-group">
                        <InputGroup.Text><KeyRound size={18} /></InputGroup.Text>
                        <Form.Control
                            name="current"
                            type={showPins.current ? "text" : "password"}
                            inputMode="numeric"
                            placeholder="Enter current PIN"
                            value={pins.current}
                            onChange={handleChange}
                            required
                        />
                        <Button variant="link" className="text-muted" onClick={() => toggleVisibility('current')}>
                            {showPins.current ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <div className="pin-divider"><span>NEW SECURITY PIN</span></div>

                <Form.Group className="mb-3">
                    <InputGroup className="pin-input-group">
                        <InputGroup.Text><KeyRound size={18} /></InputGroup.Text>
                        <Form.Control
                            name="new"
                            type={showPins.new ? "text" : "password"}
                            inputMode="numeric"
                            placeholder="Set new 5 digit PIN"
                            value={pins.new}
                            onChange={handleChange}
                            required
                        />
                        <Button variant="link" className="text-muted" onClick={() => toggleVisibility('new')}>
                            {showPins.new ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <Form.Group className="mb-4">
                    <InputGroup className="pin-input-group">
                        <InputGroup.Text><KeyRound size={18} /></InputGroup.Text>
                        <Form.Control
                            name="confirm"
                            type={showPins.confirm ? "text" : "password"}
                            inputMode="numeric"
                            placeholder="Confirm new PIN"
                            value={pins.confirm}
                            onChange={handleChange}
                            required
                        />
                        <Button variant="link" className="text-muted" onClick={() => toggleVisibility('confirm')}>
                            {showPins.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <Button 
                    type="submit" 
                    className="pin-submit-btn w-100" 
                    disabled={loading}
                >
                    {loading ? 'Processing...' : 'Securely Update PIN'}
                </Button>
            </Form>
        </div>
    )
}

export default TransactionPinChange