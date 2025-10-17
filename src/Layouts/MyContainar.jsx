import React from 'react';

const MyContainar = ({className, children}) => {
    return (
        <div className={`${className} container mx-auto`}>
            {children}
        </div>
    );
};

export default MyContainar;