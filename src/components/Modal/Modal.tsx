const Modal = () => {
    return (
        <>
            <div
                className="modal-backdrop show" style={{ display: 'block' }}
            />

            <div className="modal show" style={{ display: 'block' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        Modal
                    </div>
                </div>
            </div>
        </>
    );
};

export default Modal;