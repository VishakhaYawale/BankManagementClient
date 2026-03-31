import { useState } from "react"
import { useParams,useNavigate } from "react-router-dom"


const ResetPassword=()=>{
    const{token}=useParams()

    const navigate=useNavigate()

    const[password,setPassword]=useState("")
    const[confirmPassword,setConfirmPassword]=useState("")
    const[msg,setMsg]=useState("")
    const[error,setError]=useState("")

    const handleSubmit=async(e)=>{
        e.preventDefault()

        if(password!==confirmPassword){
            return setError("Passwords do not match")
        }

        try {
            const res=await axios.post(`http://localhost:8001/api/auth/reset-password/${token}`,{password})

            setMsg(res.data)
            setError("")

            setTimeout(()=>{
                navigate("/")
            },2000)
        } catch (error) {
            setError('Invalid or expired token ')
        }
    }

    return(
        <Container className="mt-5">
            <h3>Reset Password</h3>

            {msg && <Alert variant="success">{msg}</Alert>}
            {error && <Alert variant="danger">{msg}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>New Password</Form.Label>
                    <Form.Control type="password" onChange={(e)=>setConfirmPassword(e.target.value)} required/>
                </Form.Group>

                <Button className="mt-3" type="submit">
                    Reset Password
                </Button>
            </Form>
        </Container>
    )
}

export default ResetPassword