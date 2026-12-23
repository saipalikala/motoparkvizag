import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronDown, ChevronUp, XCircle, Truck } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { getMyOrders, getOrder, cancelOrder } from '@/services/orders.js';
import { useToast } from '@/contexts/ToastContext.jsx';
import { formatINR } from '@/lib/format.js';
import styles from './OrderHistory.module.css';

const STATUS = {
  pending: { label: 'Pending', cls: 'pending' },
  confirmed: { label: 'Confirmed', cls: 'confirmed' },
  packed: { label: 'Packed', cls: 'packed' },
  dispatched: { label: 'Dispatched', cls: 'dispatched' },
  shipped: { label: 'Shipped', cls: 'shipped' },
  delivered: { label: 'Delivered', cls: 'delivered' },
  cancelled: { label: 'Cancelled', cls: 'cancelled' },
  returned: { label: 'Returned', cls: 'returned' },
};

const fmtDate = (d) => {
  try {
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
};

/** OrderHistory — signed-in user's orders with expandable details & self-service cancel. */
export default function OrderHistory() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [details, setDetails] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    let alive = true;
    getMyOrders()
      .then((d) => alive && setOrders(d.orders || []))
      .catch((e) => {
        if (!alive) return;
        setError(e?.message || 'Couldn’t load your orders.');
        setOrders([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  const toggleExpand = async (id) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    if (!details[id]) {
      setLoadingId(id);
      try {
        const full = await getOrder(id);
        if (full) setDetails((d) => ({ ...d, [id]: full }));
      } catch {
        // Fallback cleanly to summary order fields
      } finally {
        setLoadingId(null);
      }
    }
  };

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      const updated = await cancelOrder(id);
      setOrders((prev) =>
        (prev || []).map((o) => (o._id === id ? { ...o, status: updated?.status || 'cancelled' } : o)),
      );
      if (details[id]) {
        setDetails((prev) => ({
          ...prev,
          [id]: { ...prev[id], status: updated?.status || 'cancelled' },
        }));
      }
      showToast('Order cancelled successfully', 'info');
    } catch (err) {
      showToast(err?.message || 'Could not cancel this order.', 'error');
    } finally {
      setCancellingId(null);
    }
  };

  if (orders === null) {
    return (
      <div className={styles.list} aria-busy="true">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className={`skeleton ${styles.skel}`} />
        ))}
      </div>
    );
  }

  if (error && orders.length === 0) {
    return <p className={styles.empty}>{error}</p>;
  }

  if (orders.length === 0) {
    return (
      <div className={styles.emptyBox}>
        <span className={styles.emptyIcon} aria-hidden="true">
          <Package size={24} strokeWidth={1.6} />
        </span>
        <p className={styles.emptyTitle}>No orders yet</p>
        <p className={styles.emptySub}>Your confirmed orders and live shipment updates appear here.</p>
        <Button as={Link} to="/store" variant="primary">
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {orders.map((o) => {
        const s = STATUS[o.status] || { label: o.status, cls: 'pending' };
        const items = o.items || [];
        const first = items[0];
        const more = items.length - 1;
        const isOpen = expandedId === o._id;
        const fullOrder = details[o._id] || o;
        const canCancel = o.status === 'pending' || o.status === 'confirmed';

        return (
          <li key={o._id} className={styles.order}>
            <div className={styles.orderTop}>
              <div>
                <span className={styles.orderId}>Order #{String(o._id).slice(-8)}</span>
                <span className={styles.orderDate}>{fmtDate(o.createdAt)}</span>
              </div>
              <span className={`${styles.badge} ${styles[s.cls]}`}>{s.label}</span>
            </div>

            <p className={styles.orderItems}>
              {first ? first.name : 'Items'}
              {more > 0 ? ` and ${more} more item${more === 1 ? '' : 's'}` : ''}
            </p>

            {o.courierName && o.trackingNumber && (
              <p className={styles.tracking}>
                <Truck size={14} strokeWidth={2} aria-hidden="true" />
                {o.courierName} · <strong className={styles.trackingNo}>{o.trackingNumber}</strong>
              </p>
            )}

            <div className={styles.orderBottom}>
              <div className={styles.orderActions}>
                <button
                  type="button"
                  className={styles.detailToggle}
                  onClick={() => toggleExpand(o._id)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? 'Hide Details' : 'View Details'}
                  {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {canCancel && (
                  <button
                    type="button"
                    className={styles.cancelBtn}
                    onClick={() => handleCancel(o._id)}
                    disabled={cancellingId === o._id}
                  >
                    <XCircle size={14} />
                    {cancellingId === o._id ? 'Cancelling…' : 'Cancel Order'}
                  </button>
                )}
              </div>
              <span className={`price ${styles.orderTotal}`}>
                {items.reduce((n, i) => n + (i.quantity || 1), 0)} item(s) · {formatINR(o.total)}
              </span>
            </div>

            {isOpen && (
              <div className={styles.expanded}>
                {loadingId === o._id ? (
                  <p className={styles.loadingDetail}>Loading order details…</p>
                ) : (
                  <>
                    <ul className={styles.detailItems}>
                      {(fullOrder.items || []).map((item, idx) => (
                        <li key={idx} className={styles.detailItem}>
                          <div>
                            <span className={styles.detailName}>{item.name}</span>
                            {(item.selectedColor || item.selectedSize) && (
                              <span className={styles.detailMeta}>
                                {[item.selectedColor, item.selectedSize].filter(Boolean).join(' · ')}
                              </span>
                            )}
                          </div>
                          <span className={styles.detailRight}>
                            Qty {item.quantity || 1} × {formatINR(item.price || 0)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {fullOrder.shippingAddress && (
                      <p className={styles.detailAddr}>
                        <strong>Delivery:</strong>{' '}
                        {[
                          fullOrder.shippingAddress.name,
                          fullOrder.shippingAddress.address,
                          fullOrder.shippingAddress.city,
                          fullOrder.shippingAddress.state,
                          fullOrder.shippingAddress.pincode,
                        ]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
