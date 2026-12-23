import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  HelpCircle,
  LogOut,
  Plus,
  Trash2,
  Check,
  ArrowRight,
  ShieldCheck,
  Mail,
  Phone,
  Bike,
  Ruler,
} from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import Field from '@/components/ui/Field.jsx';
import ProductCard from '@/components/commerce/ProductCard.jsx';
import OrderHistory from '@/features/account/OrderHistory.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useToast } from '@/contexts/ToastContext.jsx';
import { useNav } from '@/contexts/NavContext.jsx';
import { updateProfile, saveAddress, deleteAddress } from '@/services/account.js';
import { INDIAN_STATES } from '@/config/geo.js';
import { STORE } from '@/config/store.js';
import styles from './AccountPage.module.css';

const EMPTY_ADDR = { name: '', phone: '', address: '', city: '', state: '', pincode: '' };
const GARAGE_STORAGE_KEY = 'mp-garage-v1';

const TABS = [
  { id: 'orders', label: 'My Orders', Icon: ShoppingBag },
  { id: 'garage', label: 'My Garage', Icon: Bike },
  { id: 'wishlist', label: 'Wishlist', Icon: Heart },
  { id: 'addresses', label: 'Addresses', Icon: MapPin },
  { id: 'profile', label: 'Profile', Icon: User },
  { id: 'help', label: 'Help & Support', Icon: HelpCircle },
];

function readGarageStorage() {
  try {
    const raw = window.localStorage.getItem(GARAGE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export default function AccountPage() {
  const { user, isAuthed, logout, applyUser } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const { bikes: catalogBikes } = useNav();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('orders');

  // Profile form (backed by real /users/profile endpoint)
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [savedProfile, setSavedProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');

  // Saved addresses (backed by real /users/addresses endpoints)
  const [addresses, setAddresses] = useState(user?.savedAddresses || []);
  const [showAddr, setShowAddr] = useState(false);
  const [addr, setAddr] = useState(EMPTY_ADDR);
  const [addrErr, setAddrErr] = useState('');
  const [savingAddr, setSavingAddr] = useState(false);

  // Device-local Rider Garage & Fitment Preferences
  const initialGarage = useMemo(() => readGarageStorage(), []);
  const [garageBikes, setGarageBikes] = useState(() => initialGarage?.bikes || []);
  const [showAddBike, setShowAddBike] = useState(false);
  const [selectedMakeSlug, setSelectedMakeSlug] = useState('');
  const [selectedModelSlug, setSelectedModelSlug] = useState('');
  const [customMake, setCustomMake] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [newYear, setNewYear] = useState('');

  const [helmetSize, setHelmetSize] = useState(() => initialGarage?.sizes?.helmet || 'L (59-60cm)');
  const [jacketSize, setJacketSize] = useState(() => initialGarage?.sizes?.jacket || 'XL');
  const [gloveSize, setGloveSize] = useState(() => initialGarage?.sizes?.glove || 'L');
  const [savedGearSizes, setSavedGearSizes] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        GARAGE_STORAGE_KEY,
        JSON.stringify({
          bikes: garageBikes,
          sizes: { helmet: helmetSize, jacket: jacketSize, glove: gloveSize },
        }),
      );
    } catch {
      /* ignore private mode */
    }
  }, [garageBikes, helmetSize, jacketSize, gloveSize]);

  if (!isAuthed) return <Navigate to="/login?redirect=/account" replace />;

  const selectedCatalogGroup = catalogBikes.find((g) => g.makeSlug === selectedMakeSlug);
  const catalogModels = selectedCatalogGroup?.models || [];
  const initials = (user?.name || user?.email || 'M').trim().slice(0, 1).toUpperCase();

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setSavedProfile(false);
    setProfileError('');
    try {
      const u = await updateProfile({ name: name.trim(), phone: phone.trim() });
      applyUser({ ...user, name: u.name, phone: u.phone });
      setSavedProfile(true);
      showToast('Profile saved', 'success');
      setTimeout(() => setSavedProfile(false), 2000);
    } catch (err) {
      setProfileError(err?.message || 'Could not save your changes. Please try again.');
      showToast('Failed to update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const addAddress = async (e) => {
    e.preventDefault();
    setAddrErr('');
    if (!addr.address.trim() || !addr.city.trim() || !addr.state || !/^\d{6}$/.test(addr.pincode.trim())) {
      setAddrErr('Please fill street address, city, state, and a valid 6-digit pincode.');
      return;
    }
    setSavingAddr(true);
    try {
      const list = await saveAddress(addr);
      setAddresses(list);
      applyUser({ ...user, savedAddresses: list });
      setAddr(EMPTY_ADDR);
      setShowAddr(false);
      showToast('Address saved', 'success');
    } catch (err) {
      setAddrErr(err?.message || 'Could not save address.');
      showToast('Could not save address', 'error');
    } finally {
      setSavingAddr(false);
    }
  };

  const removeAddress = async (id) => {
    try {
      const list = await deleteAddress(id);
      setAddresses(list);
      applyUser({ ...user, savedAddresses: list });
      showToast('Address removed', 'info');
    } catch {
      showToast('Could not remove address', 'error');
    }
  };

  const handleAddBike = (e) => {
    e.preventDefault();
    const useCatalog = Boolean(selectedMakeSlug);
    const makeLabel = useCatalog ? selectedCatalogGroup?.make : customMake.trim();
    const chosenModel = catalogModels.find((m) => m.slug === selectedModelSlug);
    const modelLabel = useCatalog ? chosenModel?.label || customModel.trim() : customModel.trim();

    if (!makeLabel || !modelLabel) {
      showToast('Please select or enter both bike make and model.', 'warning');
      return;
    }

    const entry = {
      id: Date.now().toString(),
      make: makeLabel,
      model: modelLabel,
      makeSlug: useCatalog ? selectedMakeSlug : '',
      modelSlug: chosenModel?.slug || '',
      year: newYear.trim() || '2025',
      isPrimary: garageBikes.length === 0,
    };

    setGarageBikes((prev) => [...prev, entry]);
    setSelectedMakeSlug('');
    setSelectedModelSlug('');
    setCustomMake('');
    setCustomModel('');
    setNewYear('');
    setShowAddBike(false);
    showToast('Motorcycle added to this device garage', 'success');
  };

  const handleSaveGearSizes = (e) => {
    e.preventDefault();
    setSavedGearSizes(true);
    showToast('Sizing notes saved on this device', 'success');
    setTimeout(() => setSavedGearSizes(false), 2000);
  };

  return (
    <div className={styles.wrapper}>
      <Helmet>
        <title>Account — MotoPark</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="container">
        <header className={styles.pageHead}>
          <div>
            <p className={styles.eyebrow}>Rider Account</p>
            <h1 className={styles.pageTitle}>Welcome Back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}</h1>
          </div>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut size={15} /> Sign Out
          </Button>
        </header>

        <div className={styles.shell}>
          {/* Left Navigation Rail (Desktop sticky sidebar / Mobile horizontal pill strip) */}
          <aside className={styles.sidebar} aria-label="Account navigation">
            <div className={styles.userCard}>
              <div className={styles.avatar}>{initials}</div>
              <div className={styles.userInfo}>
                <strong className={styles.userName}>{user?.name || 'MotoPark Rider'}</strong>
                <span className={styles.userEmail}>{user?.email}</span>
              </div>
            </div>

            <nav className={styles.navList}>
              {TABS.map(({ id, label, Icon }) => {
                const active = activeTab === id;
                const badgeCount = id === 'wishlist' && wishlistItems.length > 0 ? wishlistItems.length : 0;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`${styles.navBtn} ${active ? styles.navBtnActive : ''}`}
                    onClick={() => setActiveTab(id)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{label}</span>
                    {badgeCount > 0 && <span className={styles.navBadge}>{badgeCount}</span>}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Tab Content */}
          <main className={styles.mainPanel}>
            {activeTab === 'orders' && (
              <section className={styles.panel}>
                <div className={styles.panelHead}>
                  <div>
                    <h2 className={styles.panelTitle}>My Orders</h2>
                    <p className={styles.panelSub}>Inspect order items, courier tracking, and cancel eligible orders.</p>
                  </div>
                </div>
                <OrderHistory />
              </section>
            )}

            {activeTab === 'garage' && (
              <div className={styles.stack}>
                <section className={styles.panel}>
                  <div className={styles.panelHead}>
                    <div>
                      <h2 className={styles.panelTitle}>My Garage</h2>
                      <p className={styles.panelSub}>
                        Saved on this device for one-click compatible gear lookups.
                      </p>
                    </div>
                    <Button
                      variant={showAddBike ? 'outline' : 'primary'}
                      size="sm"
                      onClick={() => setShowAddBike(!showAddBike)}
                    >
                      {showAddBike ? 'Cancel' : <><Plus size={15} /> Add Motorcycle</>}
                    </Button>
                  </div>

                  {showAddBike && (
                    <form onSubmit={handleAddBike} className={styles.subForm}>
                      <div className={styles.grid2}>
                        <Field
                          label="Make (Catalog or Custom)"
                          as="select"
                          value={selectedMakeSlug}
                          onChange={(e) => {
                            setSelectedMakeSlug(e.target.value);
                            setSelectedModelSlug('');
                          }}
                        >
                          <option value="">Other / Custom Make</option>
                          {catalogBikes.map((g) => (
                            <option key={g.makeSlug} value={g.makeSlug}>
                              {g.make}
                            </option>
                          ))}
                        </Field>

                        {selectedMakeSlug && catalogModels.length > 0 ? (
                          <Field
                            label="Model"
                            as="select"
                            value={selectedModelSlug}
                            onChange={(e) => setSelectedModelSlug(e.target.value)}
                          >
                            <option value="">Choose model…</option>
                            {catalogModels.map((m) => (
                              <option key={m.slug} value={m.slug}>
                                {m.label}
                              </option>
                            ))}
                          </Field>
                        ) : (
                          <Field
                            label={selectedMakeSlug ? 'Custom Model Name' : 'Make Name'}
                            value={selectedMakeSlug ? customModel : customMake}
                            onChange={(e) =>
                              selectedMakeSlug ? setCustomModel(e.target.value) : setCustomMake(e.target.value)
                            }
                            placeholder={selectedMakeSlug ? 'e.g. Himalayan 450' : 'e.g. Royal Enfield'}
                            required
                          />
                        )}
                      </div>

                      <div className={styles.grid2}>
                        {!selectedMakeSlug && (
                          <Field
                            label="Model Name"
                            value={customModel}
                            onChange={(e) => setCustomModel(e.target.value)}
                            placeholder="e.g. Himalayan 450"
                            required
                          />
                        )}
                        <Field
                          label="Model Year"
                          value={newYear}
                          onChange={(e) => setNewYear(e.target.value)}
                          placeholder="2025"
                          maxLength={4}
                        />
                      </div>

                      <Button type="submit" variant="primary" size="sm">
                        Save Bike to Garage
                      </Button>
                    </form>
                  )}

                  {garageBikes.length === 0 ? (
                    <div className={styles.emptyBox}>
                      <Bike size={28} strokeWidth={1.6} aria-hidden="true" />
                      <p>No motorcycles saved on this device yet.</p>
                      <Button variant="outline" size="sm" onClick={() => setShowAddBike(true)}>
                        Add Your Motorcycle
                      </Button>
                    </div>
                  ) : (
                    <div className={styles.cardGrid}>
                      {garageBikes.map((b) => {
                        const gearHref = b.makeSlug
                          ? b.modelSlug
                            ? `/bikes/${b.makeSlug}/${b.modelSlug}`
                            : `/bikes/${b.makeSlug}`
                          : `/bikes`;
                        return (
                          <div key={b.id} className={`${styles.bikeCard} ${b.isPrimary ? styles.bikePrimary : ''}`}>
                            <div className={styles.bikeTop}>
                              <span className={styles.bikeIcon}>
                                <Bike size={18} strokeWidth={2} />
                              </span>
                              {b.isPrimary && <span className={styles.primaryTag}>Primary Ride</span>}
                              <button
                                type="button"
                                className={styles.iconAction}
                                onClick={() => setGarageBikes((prev) => prev.filter((item) => item.id !== b.id))}
                                aria-label={`Remove ${b.make} ${b.model}`}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                            <strong className={styles.bikeName}>
                              {b.make} {b.model}
                            </strong>
                            <span className={styles.bikeMeta}>Year {b.year}</span>
                            <div className={styles.bikeFoot}>
                              {!b.isPrimary && (
                                <button
                                  type="button"
                                  className={styles.textBtn}
                                  onClick={() =>
                                    setGarageBikes((prev) =>
                                      prev.map((item) => ({ ...item, isPrimary: item.id === b.id })),
                                    )
                                  }
                                >
                                  Set Primary
                                </button>
                              )}
                              <Link to={gearHref} className={styles.shopBikeLink}>
                                Compatible Gear <ArrowRight size={13} />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                <section className={styles.panel}>
                  <div className={styles.panelHead}>
                    <div>
                      <h2 className={styles.panelTitle}>
                        <Ruler size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '8px' }} />
                        Personal Gear Fitment Notes
                      </h2>
                      <p className={styles.panelSub}>Quick size reference saved locally on this browser.</p>
                    </div>
                  </div>
                  <form onSubmit={handleSaveGearSizes} className={styles.stackSm}>
                    <div className={styles.grid3}>
                      <Field label="Helmet Size" as="select" value={helmetSize} onChange={(e) => setHelmetSize(e.target.value)}>
                        <option value="S (55-56cm)">S (55–56 cm)</option>
                        <option value="M (57-58cm)">M (57–58 cm)</option>
                        <option value="L (59-60cm)">L (59–60 cm)</option>
                        <option value="XL (61-62cm)">XL (61–62 cm)</option>
                        <option value="XXL (63-64cm)">XXL (63–64 cm)</option>
                      </Field>
                      <Field label="Jacket Size" as="select" value={jacketSize} onChange={(e) => setJacketSize(e.target.value)}>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                        <option value="XXL">XXL</option>
                      </Field>
                      <Field label="Glove Size" as="select" value={gloveSize} onChange={(e) => setGloveSize(e.target.value)}>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                      </Field>
                    </div>
                    <div>
                      <Button type="submit" variant="primary" size="sm">
                        {savedGearSizes ? <><Check size={15} /> Saved on Device</> : 'Save Sizing Reference'}
                      </Button>
                    </div>
                  </form>
                </section>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <section className={styles.panel}>
                <div className={styles.panelHead}>
                  <div>
                    <h2 className={styles.panelTitle}>Saved Gear ({wishlistItems.length})</h2>
                    <p className={styles.panelSub}>Items bookmarked for your next build or tour.</p>
                  </div>
                </div>
                {wishlistItems.length === 0 ? (
                  <div className={styles.emptyBox}>
                    <Heart size={28} strokeWidth={1.6} aria-hidden="true" />
                    <p>No saved items yet.</p>
                    <Button as={Link} to="/store" variant="primary" size="sm">
                      Browse Gear
                    </Button>
                  </div>
                ) : (
                  <div className={styles.wishGrid}>
                    {wishlistItems.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === 'addresses' && (
              <section className={styles.panel}>
                <div className={styles.panelHead}>
                  <div>
                    <h2 className={styles.panelTitle}>Saved Addresses</h2>
                    <p className={styles.panelSub}>Synced to your account for faster Razorpay checkout.</p>
                  </div>
                  <Button
                    variant={showAddr ? 'outline' : 'primary'}
                    size="sm"
                    onClick={() => setShowAddr(!showAddr)}
                  >
                    {showAddr ? 'Cancel' : <><Plus size={15} /> Add Address</>}
                  </Button>
                </div>

                {showAddr && (
                  <form onSubmit={addAddress} className={styles.subForm}>
                    {addrErr && <p className={styles.error}>{addrErr}</p>}
                    <div className={styles.grid2}>
                      <Field
                        label="Recipient Name"
                        value={addr.name}
                        onChange={(e) => setAddr({ ...addr, name: e.target.value })}
                        placeholder={user?.name || 'Full name'}
                      />
                      <Field
                        label="Mobile Number"
                        value={addr.phone}
                        onChange={(e) => setAddr({ ...addr, phone: e.target.value.replace(/\D/g, '') })}
                        placeholder="10-digit mobile"
                        maxLength={10}
                      />
                    </div>
                    <Field
                      label="Street Address"
                      as="textarea"
                      rows={2}
                      value={addr.address}
                      onChange={(e) => setAddr({ ...addr, address: e.target.value })}
                      placeholder="House no, street, area, landmark"
                    />
                    <div className={styles.grid3}>
                      <Field
                        label="City"
                        value={addr.city}
                        onChange={(e) => setAddr({ ...addr, city: e.target.value })}
                        placeholder="Visakhapatnam"
                      />
                      <Field
                        label="Pincode"
                        value={addr.pincode}
                        onChange={(e) => setAddr({ ...addr, pincode: e.target.value.replace(/\D/g, '') })}
                        placeholder="530016"
                        maxLength={6}
                      />
                      <Field
                        label="State"
                        as="select"
                        value={addr.state}
                        onChange={(e) => setAddr({ ...addr, state: e.target.value })}
                      >
                        <option value="">Select state</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </Field>
                    </div>
                    <Button type="submit" variant="primary" size="sm" disabled={savingAddr}>
                      {savingAddr ? 'Saving…' : 'Save Address'}
                    </Button>
                  </form>
                )}

                {addresses.length === 0 ? (
                  <div className={styles.emptyBox}>
                    <MapPin size={28} strokeWidth={1.6} aria-hidden="true" />
                    <p>No saved delivery addresses yet.</p>
                  </div>
                ) : (
                  <div className={styles.cardGrid}>
                    {addresses.map((a) => (
                      <div key={a._id} className={styles.addrCard}>
                        <div className={styles.addrTop}>
                          <strong className={styles.addrName}>{a.name || user?.name}</strong>
                          <button
                            type="button"
                            className={styles.iconAction}
                            onClick={() => removeAddress(a._id)}
                            aria-label="Remove saved address"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        {a.phone && <p className={styles.addrPhone}>{a.phone}</p>}
                        <p className={styles.addrLines}>
                          {a.address}, {a.city}, {a.state} – {a.pincode}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === 'profile' && (
              <section className={styles.panel}>
                <div className={styles.panelHead}>
                  <div>
                    <h2 className={styles.panelTitle}>Personal Profile</h2>
                    <p className={styles.panelSub}>Manage your contact name and mobile number.</p>
                  </div>
                </div>
                <form onSubmit={handleSaveProfile} className={styles.stackSm}>
                  {profileError && <p className={styles.error}>{profileError}</p>}
                  <div className={styles.grid2}>
                    <Field label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
                    <Field
                      label="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit mobile"
                      maxLength={10}
                    />
                  </div>
                  <Field
                    label="Verified Email"
                    value={user?.email || ''}
                    disabled
                    hint="Email address cannot be modified directly."
                  />
                  <div className={styles.verifiedPill}>
                    <ShieldCheck size={15} /> Account Verified
                  </div>
                  <div>
                    <Button type="submit" variant="primary" disabled={savingProfile}>
                      {savingProfile ? 'Saving…' : savedProfile ? 'Profile Saved' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              </section>
            )}

            {activeTab === 'help' && (
              <section className={styles.panel}>
                <div className={styles.panelHead}>
                  <div>
                    <h2 className={styles.panelTitle}>Rider Support · {STORE.city}</h2>
                    <p className={styles.panelSub}>Direct support from our Visakhapatnam showroom team.</p>
                  </div>
                </div>
                <div className={styles.helpGrid}>
                  <div className={styles.helpCard}>
                    <span className={styles.helpIcon}>
                      <Phone size={18} />
                    </span>
                    <strong>Call or WhatsApp</strong>
                    <p>
                      <a href={STORE.phoneHref}>{STORE.phone}</a> ·{' '}
                      <a href={STORE.whatsapp} target="_blank" rel="noreferrer">
                        WhatsApp Desk
                      </a>
                    </p>
                  </div>
                  <div className={styles.helpCard}>
                    <span className={styles.helpIcon}>
                      <Mail size={18} />
                    </span>
                    <strong>Email Support</strong>
                    <p>
                      <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
                    </p>
                  </div>
                </div>
                <div className={styles.helpLinks}>
                  <Link to="/shipping-policy">Shipping Policy</Link>
                  <Link to="/returns-policy">Returns &amp; Exchanges</Link>
                  <Link to="/faq">Rider FAQ</Link>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
