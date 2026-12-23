/* Configuration for AI Vision Board 2027 Masterclass */
window.SITE = {
  // Google Apps Script Web App endpoint (creates Razorpay order + logs to "Vision Board 2027" sheet)
  formEndpoint: 'https://script.google.com/macros/s/AKfycby0fX7tjbOciJbg0Mw1SRMhlazBe4FG1Ko-f5mIFCW6Y7zGKHGZjdUZQKXclfye1FzegA/exec',

  // AI Vision Board WhatsApp Community invite link (fallback if endpoint doesn't return one)
  whatsappCommunityUrl: 'https://chat.whatsapp.com/C2D275o4Bkm0oyaccyR73J',

  // Shown in the form and on the payment button. Prices include 18% GST.
  session: {
    fee: '₹99',
    toolkit: '₹499'
  },

  // Support contacts
  whatsapp: '917558133039',
  phoneDisplay: '+91 75581 33039',
  email: 'support@techtycoon.in',

  privacyUrl: '/privacy-policy'
};
