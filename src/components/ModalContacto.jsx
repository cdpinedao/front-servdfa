// components/MessageModal.jsx
import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";

const MessageModal = ({ show, handleClose }) => {
  const [message, setMessage] = useState({
    messageShow: 0,
    messageHeader: "",
    messageBody: "",
  });

  useEffect(() => {
    const storedMessage = localStorage.getItem("messageToUser");
    if (storedMessage) {
      setMessage(JSON.parse(storedMessage));
    }
  }, []);

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header>
        <Modal.Title>{"Contacte a la Tesorería"}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        style={{ fontSize: "18px", lineHeight: "normal" }}
        dangerouslySetInnerHTML={{
          __html:
            "<strong>Sede Bogotá</strong><br/>Edificio Uriel Gutiérrez, Oficina 357<br/>Teléfono: 601 3165000 Ext. 18165<br/>Correo / chat institucional: <a href='mailto:contactesor_bog@unal.edu.co' target='_blank'>contactesor_bog@unal.edu.co</a>.<br/><br><strong>Nivel Nacional</strong><br/>Edificio Uriel Gutiérrez, Piso 4<br/>Teléfono: 601 3165000 Ext. 18221<br/>Correo / chat institucional: <a href='mailto:gestesor_nal@unal.edu.co' target='_blank'>gestesor_nal@unal.edu.co</a>.",
        }}
      />
      <Modal.Footer>
        <Button variant="success" onClick={handleClose}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default MessageModal;
