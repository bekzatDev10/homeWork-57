import { useState } from "react";
import Modal from "./components/Modal/Modal.tsx";

const App = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <main className="container py-4">
                <h1>UI Components</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Show modal
                </button>
                {showModal && (
                    <Modal title=" modal title" onClose={() => setShowModal(false)}>
                        <p>This is modal content</p>
                    </Modal>
                )}
            </main>
        </>
    );
};

export default App;