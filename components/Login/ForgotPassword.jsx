import { useState } from "react"
import axios from "axios"

const ForgotPassword=()=>{
 
    const[email,setEmail]=useState("")
    const[msg,setMsg]=useState("")
    const[error,setError]=useState("")

    const handleSubmit=async(e)=>{
        e.preventDefault()

        try {
            const res=await axios.post( "http://localhost:8001/api/auth/forgot-password",{email})

            setMsg(res.data)
            setError("")
        } catch (error) {
            setError("User not found")
        }
    }

    return(
        <Container  className="mt-5">
            <h3>Forgot Password</h3>

            {msg && <Alert variant="success">{msg}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Enter you email" onChange={(e)=>setEmail(e.target.value)} required/>
                </Form.Group>

                <Button className="mt-3" type="submit">Send Reset Link</Button>
            </Form>
        </Container>
    )
}

export default ForgotPassword