// Suc.jsx
import { Alert, Button, Container, NavItem } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Suc() {
    const navigate=useNavigate();
  return (
    <Container style={{ maxWidth: "400px", marginTop: "40px" }}>
      <Alert variant="success">
        Registration Successful 🎉
      </Alert>
      <div className="d-flex justify-content-center">
        <Button onClick={()=>navigate('/')} variant="primary">Back</Button>
      </div>
    </Container>
  );
}

export default Suc;
