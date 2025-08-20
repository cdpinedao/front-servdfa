import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [showModalContacto, setShowModalContacto] = useState(false);

  return (
    <ModalContext.Provider value={{ showModalContacto, setShowModalContacto }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
