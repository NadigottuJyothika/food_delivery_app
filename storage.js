const KEY = 'fd_app_v1';

export function loadAppState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Failed to load app state', e);
    return null;
  }
}

export function saveAppState(state) {
  try {
    const toSave = {
      favorites: state.favorites,
      cart: state.cart,
      coupon: state.coupon || null,
      selectedPayment: state.selectedPayment || 'Credit Card',
      pastOrders: state.pastOrders,
      userProfile: state.userProfile || null
    };
    localStorage.setItem(KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('Failed to save app state', e);
  }
}
