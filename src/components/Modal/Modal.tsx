import Backdrop from "../Backdrop/Backdrop.tsx";

import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
    show: boolean;
    title: string;
    onClose: () => void;
}

const Modal = ({ show, title, onClose, children }: Props) => {
    if (!show) return null;
    return (
        <>
            <Backdrop />
            <div className="modal show" style={{ display: 'block' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">{title}</h1>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                            ></button>
                        </div>
                        <div className="modal-body">
                            {children}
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