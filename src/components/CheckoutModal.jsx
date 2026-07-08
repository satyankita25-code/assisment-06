function CheckoutModal({ close }) {
  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Checkout</h2>

        <p>
          Thank you for shopping with us!
        </p>

        <button className="checkoutBtn">
          Confirm Order
        </button>

        <button
          className="closeBtn"
          onClick={close}
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default CheckoutModal;