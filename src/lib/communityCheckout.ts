export const COMMUNITY_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw0_udjg0qgrQ3UDBJg84IkQq_01PYE7w60dRYYYbzuWbYEbkSXoeWAS07MBDR7VQWzrA/exec';

const RAZORPAY_KEY_ID_IN = 'rzp_live_T2CbVONQc6qrqj';
const RAZORPAY_KEY_ID_INTL = 'rzp_live_gfoS1OjC8tvWjP';

export interface CommunityCheckoutParams {
  name: string;
  email: string;
  countryCode: string;
  phoneDigits: string;
  product: 'community' | 'advance_claude';
  route: '/community' | '/advance_claude' | '/ai_agent' | '/build_agent';
  description: string;
  couponCode?: string | null;
  amount: number;
  originalPrice: number;
  themeColor: string;
  onSuccess: (result: { paymentId: string; orderId: string; invoiceNumber?: string; amount: number }) => void;
  onError: (message: string) => void;
  onDismiss: () => void;
}

const loadRazorpaySdk = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
};

const getTrackingParams = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source:
        params.get('utm_source') ||
        (document.referrer ? new URL(document.referrer).hostname : 'direct'),
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      gclid: params.get('gclid') || '',
      fbclid: params.get('fbclid') || '',
    };
  } catch {
    return { utm_source: 'direct', utm_medium: '', utm_campaign: '', gclid: '', fbclid: '' };
  }
};

export async function startCommunityCheckout(params: CommunityCheckoutParams): Promise<void> {
  const sdkReady = await loadRazorpaySdk();
  if (!sdkReady || !(window as unknown as { Razorpay?: unknown }).Razorpay) {
    params.onError('Unable to load Razorpay Checkout. Please check your connection and try again.');
    return;
  }

  const fullPhone = `${params.countryCode}${params.phoneDigits}`;
  const isInternational = params.countryCode !== '+91';
  const utm = getTrackingParams();
  const coupon = (params.couponCode || 'NONE').toUpperCase();

  let orderId = `ref_${params.product}_${Date.now()}`;
  let razorpayKey = isInternational ? RAZORPAY_KEY_ID_INTL : RAZORPAY_KEY_ID_IN;
  let serverAmount = params.amount;

  try {
    const orderRes = await fetch(COMMUNITY_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        name: params.name,
        email: params.email,
        phone: fullPhone,
        countryCode: params.countryCode,
        isInternational,
        coupon,
        promoCode: coupon,
        product: params.product,
        productKey: params.product,
        route: params.route,
        amount: params.amount,
        final_price: params.amount,
        original_price: params.originalPrice,
        currency: 'INR',
        page: window.location.href,
        pageUrl: window.location.href,
        utm,
        ...utm,
        userAgent: navigator.userAgent,
        submitted_at: new Date().toISOString(),
      }),
    });

    const orderJson = await orderRes.json();
    if (!orderJson || orderJson.success === false) {
      params.onError((orderJson && orderJson.error) || 'Could not initialize payment order.');
      return;
    }
    if (orderJson.orderId) orderId = orderJson.orderId;
    if (orderJson.razorpayKeyId) razorpayKey = orderJson.razorpayKeyId;
    if (orderJson.amount) serverAmount = Number(orderJson.amount);
  } catch {
    params.onError('Could not connect to registration server. Please check your connection and try again.');
    return;
  }

  try {
    const RazorpayCtor = (
      window as unknown as {
        Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
      }
    ).Razorpay;

    const rzp = new RazorpayCtor({
      key: razorpayKey,
      amount: serverAmount * 100,
      currency: 'INR',
      name: 'Tech Tycoon Academy',
      description: params.description,
      image: '/logo.png',
      prefill: {
        name: params.name,
        email: params.email,
        contact: fullPhone,
      },
      notes: {
        product_key: params.product,
        product: params.product,
        ref_id: orderId,
        coupon,
        route: params.route,
        amount_paid: String(serverAmount),
      },
      theme: {
        color: params.themeColor,
      },
      handler: async (response: {
        razorpay_payment_id?: string;
        razorpay_order_id?: string;
        razorpay_signature?: string;
      }) => {
        const paymentId = response.razorpay_payment_id || '';
        let invoiceNumber: string | undefined;

        try {
          const verifyRes = await fetch(COMMUNITY_APPS_SCRIPT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              paymentSuccess: true,
              action: 'verifyPayment',
              orderId,
              paymentId,
              razorpay_payment_id: paymentId,
              razorpay_order_id: response.razorpay_order_id || orderId,
              razorpay_signature: response.razorpay_signature || '',
              name: params.name,
              email: params.email,
              phone: fullPhone,
              countryCode: params.countryCode,
              isInternational,
              coupon,
              product: params.product,
              route: params.route,
              amount: serverAmount,
            }),
          });
          const verifyJson = await verifyRes.json();
          if (verifyJson && verifyJson.invoiceNumber) {
            invoiceNumber = verifyJson.invoiceNumber;
          }
        } catch {
          // Payment was captured; sheet reconciliation / email fallback handles any transient verify error.
        }

        params.onSuccess({
          paymentId: paymentId || 'CONFIRMED',
          orderId,
          invoiceNumber,
          amount: serverAmount,
        });
      },
      modal: {
        ondismiss: () => {
          params.onDismiss();
        },
      },
    });

    rzp.open();
  } catch {
    params.onError('Could not initialize Razorpay checkout. Please try again.');
  }
}
