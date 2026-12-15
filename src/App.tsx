import { useState } from "react";
import Modal from "./components/Modal/Modal.tsx";
import Alert from "./components/Alert/Alert.tsx";

const App = () => {
    const [showModal, setShowModal] = useState(false);
    const [showAlert, setShowAlert] = useState(true);

    return (
        <>
            <main className="container py-4">
                <h1>UI Components</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Show modal
                </button>
                {showAlert && (
                    <Alert type="warning" onDismiss={() => setShowAlert(false)}>
                        alert
                    </Alert>
                )}
                <Alert type="success">Done!</Alert>
                {showModal && (
                    <Modal title="modal title" onClose={() => setShowModal(false)}>
                        <p>This is modal content</p>
                    </Modal>
                )}
            </main>
        </>
    );
};

export default App;