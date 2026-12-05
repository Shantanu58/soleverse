import clsx from 'clsx';
import { useShop } from '../context/ShopContext';
import { formatINR } from '../lib/format';
import { Button, iconButtonClass } from './Button';

const smallButton = 'min-h-[30px] min-w-[30px] cursor-pointer border border-[#555] bg-transparent text-white';

export default function CartDrawer() {
  const { items, subtotal, isCartOpen, closeCart, increase, decrease, remove, startCheckout } = useShop();

  return (
    <>
      {isCartOpen && <div aria-hidden className="fixed inset-0 z-[80] bg-[#000a]" onClick={closeCart} />}

      <aside
        aria-label="Shopping cart"
        aria-hidden={!isCartOpen}
        className={clsx(
          'fixed right-0 top-0 z-[90] flex h-full w-[min(420px,100%)] flex-col overflow-auto border-l border-accent bg-[#0b0b0bf5] p-6',
          'transition-[transform,visibility] duration-[400ms]',
          isCartOpen ? 'visible translate-x-0' : 'invisible translate-x-full',
        )}
      >
        <div className="flex justify-between">
          <h3>Your Bag</h3>
          <button type="button" aria-label="Close" className={iconButtonClass} onClick={closeCart}>
            ✕
          </button>
        </div>

        <div className="flex-1">
          {items.length === 0 ? (
            <p className="mt-5">Your bag is empty.</p>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex justify-between gap-3 border-b border-[#333] py-[14px] text-[.9rem]"
              >
                <div>
                  <b>{item.name}</b>
                  <br />
                  <span className="text-[#999]">
                    {item.color} · {item.size}
                  </span>
                  <br />
                  {formatINR(item.price)}
                </div>
                <div>
                  <button
                    type="button"
                    aria-label="Decrease"
                    className={smallButton}
                    onClick={() => decrease(item.key)}
                  >
                    −
                  </button>{' '}
                  {item.qty}{' '}
                  <button
                    type="button"
                    aria-label="Increase"
                    className={smallButton}
                    onClick={() => increase(item.key)}
                  >
                    +
                  </button>
                  <br />
                  <button
                    type="button"
                    className={clsx(smallButton, 'mt-2 px-2')}
                    onClick={() => remove(item.key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="my-[6px] font-display text-[1.3rem] font-extrabold text-accent">
          Subtotal: {formatINR(subtotal)}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="outline" onClick={closeCart}>
            Continue shopping
          </Button>
          <Button onClick={startCheckout}>Checkout</Button>
        </div>
      </aside>
    </>
  );
}
