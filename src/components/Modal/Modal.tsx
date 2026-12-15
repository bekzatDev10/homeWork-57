import Backdrop from "../Backdrop/Backdrop.tsx";

interface Props {
    onClose: () => void;
}
const Modal = ( { onClose }:Props ) => {
    return (
        <>
            <Backdrop />
            <div className="modal show" style={{ display: 'block' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">Modal title</h1>
                        </div>
                        <div className="modal-body">
                            <p>Modal body text will be here! </p>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-primary">Continue</button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={onClose}
                            >Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Modal;