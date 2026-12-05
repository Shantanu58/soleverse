import { useShop } from '../context/ShopContext';
import { DEFAULT_CART_SIZE } from '../data/products';
import { formatINR } from '../lib/format';
import { Button } from './Button';

export default function Modal() {
  const { modal, closeModal, addItem, totalQty, subtotal } = useShop();
  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] grid place-items-center bg-[#000c]"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="w-[92%] max-w-[440px] rounded-[14px] border border-accent bg-[#111] p-7">
        {modal.type === 'product' ? (
          <>
            <h3>{modal.product.name}</h3>
            <p className="my-[10px]">{modal.color}</p>
            <div className="my-[6px] font-display text-[1.3rem] font-extrabold text-accent">
              {formatINR(modal.product.price)}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                onClick={() => {
                  addItem(modal.product, modal.color, DEFAULT_CART_SIZE, 1);
                  closeModal();
                }}
              >
                Add to Cart
              </Button>
              <Button variant="outline" onClick={closeModal}>
                Close
              </Button>
            </div>
          </>
        ) : (
          <>
            <h3>Checkout</h3>
            <p className="my-[10px]">
              {totalQty} item(s) · {formatINR(subtotal)}
            </p>
            <p>Payments are not connected yet. No payment has been taken.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="outline" onClick={closeModal}>
                Close
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
