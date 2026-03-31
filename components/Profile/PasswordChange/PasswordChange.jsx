import { useState } from "react"
import axios from "axios"
import { Form, Button, Alert, InputGroup } from 'react-bootstrap'
import { Eye, EyeOff, Lock, CheckCircle2, AlertCircle } from 'lucide-react'
import './PasswordChange.css'

const PasswordChange = () => {
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    })
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    })
    const [status, setStatus] = useState({ message: '', variant: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value })
    }

    const toggleVisibility = (field) => {
        setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }))
    }

    const handlePasswordChange = async (e) => {
        e.preventDefault()
        setStatus({ message: '', variant: '' })

        // Simple Client Validation
        if (passwords.new !== passwords.confirm) {
            return setStatus({ message: "New passwords don't match!", variant: 'danger' })
        }

        if (passwords.new.length < 6) {
            return setStatus({ message: "Password must be at least 6 characters.", variant: 'danger' })
        }

        setLoading(true)
        const token = localStorage.getItem('token')

        try {
            const response = await axios.post('http://localhost:8001/api/user/change-password', 
                { 
                    currentPassword: passwords.current, 
                    newPassword: passwords.new, 
                    confirmPassword: passwords.confirm 
                }, 
                { headers: { Authorization: `Bearer ${token}` } }
            )

            setStatus({ message: response.data.message, variant: 'success' })
            setPasswords({ current: '', new: '', confirm: '' }) // Clear form
        } catch (error) {
            setStatus({ 
                message: error.response?.data?.message || 'Error updating password', 
                variant: 'danger' 
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="pw-change-wrapper">
            {status.message && (
                <Alert variant={status.variant} className="d-flex align-items-center py-2 mb-4">
                    {status.variant === 'success' ? <CheckCircle2 size={18} className="me-2" /> : <AlertCircle size={18} className="me-2" />}
                    {status.message}
                </Alert>
            )}

            <Form onSubmit={handlePasswordChange}>
                {/* Current Password */}
                <Form.Group className="mb-3">
                    <Form.Label className="small fw-bold text-muted">CURRENT PASSWORD</Form.Label>
                    <InputGroup className="custom-input-group">
                        <InputGroup.Text><Lock size={18} /></InputGroup.Text>
                        <Form.Control
                            name="current"
                            type={showPasswords.current ? "text" : "password"}
                            value={passwords.current}
                            onChange={handleChange}
                            placeholder="••••••••"
                            required
                        />
                        <Button variant="outline-light" className="border-start-0" onClick={() => toggleVisibility('current')}>
                            {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <hr className="my-4" />

                {/* New Password */}
                <Form.Group className="mb-3">
                    <Form.Label className="small fw-bold text-muted">NEW PASSWORD</Form.Label>
                    <InputGroup className="custom-input-group">
                        <InputGroup.Text><Lock size={18} /></InputGroup.Text>
                        <Form.Control
                            name="new"
                            type={showPasswords.new ? "text" : "password"}
                            value={passwords.new}
                            onChange={handleChange}
                            placeholder="Enter new password"
                            required
                        />
                        <Button variant="outline-light" className="border-start-0" onClick={() => toggleVisibility('new')}>
                            {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                {/* Confirm Password */}
                <Form.Group className="mb-4">
                    <Form.Label className="small fw-bold text-muted">CONFIRM NEW PASSWORD</Form.Label>
                    <InputGroup className="custom-input-group">
                        <InputGroup.Text><Lock size={18} /></InputGroup.Text>
                        <Form.Control
                            name="confirm"
                            type={showPasswords.confirm ? "text" : "password"}
                            value={passwords.confirm}
                            onChange={handleChange}
                            placeholder="Repeat new password"
                            required
                        />
                        <Button variant="outline-light" className="border-start-0" onClick={() => toggleVisibility('confirm')}>
                            {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                        </Button>
                    </InputGroup>
                </Form.Group>

                <Button 
                    type="submit" 
                    className="w-100 py-2 fw-bold shadow-sm update-btn"
                    disabled={loading}
                >
                    {loading ? 'Updating...' : 'Update Password'}
                </Button>
            </Form>
        </div>
    )
}

export default PasswordChange