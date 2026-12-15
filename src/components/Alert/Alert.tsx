import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
    type: string;
    onDismiss?: () => void;
}

const Alert = ( { type, children, onDismiss }:Props) => {
    return (
        <>
        <div className={"alert alert-dismissible alert-" + type}>
            { children }
            {onDismiss && <button type="button" className="btn-close" onClick={onDismiss}></button>}
        </div>
        </>
    );
};

export default Alert;