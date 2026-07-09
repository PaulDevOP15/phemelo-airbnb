import { useCallback, useEffect, useState } from "react";

import { showSuccess } from "../utils/toast";

import "./ContactHostModal.css";

// Contact host modal — UI-only messaging with toast confirmation
const ContactHostModal = ({ isOpen, hostName, onClose }) => {

  const [message, setMessage] = useState("");



  const handleClose = useCallback(() => {

    setMessage("");

    onClose();

  }, [onClose]);



  useEffect(() => {

    if (!isOpen) {

      return undefined;

    }



    const handleKeyDown = (event) => {

      if (event.key === "Escape") {

        handleClose();

      }

    };



    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);



    return () => {

      document.body.style.overflow = "";

      window.removeEventListener("keydown", handleKeyDown);

    };

  }, [handleClose, isOpen]);



  if (!isOpen) {

    return null;

  }



  const firstName = hostName?.split(" ")[0] || "your host";



  const handleBackdropClick = (event) => {

    if (event.target === event.currentTarget) {

      handleClose();

    }

  };



  const handleSend = () => {

    showSuccess("Your message has been sent.");

    handleClose();

  };



  return (

    <div

      className="contact-host-modal"

      role="dialog"

      aria-modal="true"

      aria-labelledby="contact-host-title"

      onClick={handleBackdropClick}

    >

      <div className="contact-host-modal__panel">

        <h2 id="contact-host-title" className="contact-host-modal__title">

          Message {firstName}

        </h2>



        <label htmlFor="contact-host-message" className="contact-host-modal__label">

          Your message

        </label>



        <textarea

          id="contact-host-message"

          className="contact-host-modal__textarea"

          value={message}

          onChange={(event) => setMessage(event.target.value)}

          placeholder="Type your message..."

          rows={6}

        />



        <div className="contact-host-modal__actions">

          <button

            type="button"

            className="contact-host-modal__btn contact-host-modal__btn--cancel"

            onClick={handleClose}

          >

            Cancel

          </button>



          <button

            type="button"

            className="contact-host-modal__btn contact-host-modal__btn--send"

            onClick={handleSend}

          >

            Send Message

          </button>

        </div>

      </div>

    </div>

  );

};



export default ContactHostModal;

