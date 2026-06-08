
export type PaymentMethod =
  | { type: 'credit-card'; cardNumber: string; expiry: string; }
  | { type: 'paypal'; email: string; };

export function processPayment(payment: PaymentMethod) : string{
    switch (payment.type) {
        case 'credit-card':
            return `Processing credit card payment with card number ${payment.cardNumber}`;
        case 'paypal':
            return `Processing PayPal payment for email ${payment.email}`;
        default:
            throw new Error('Unsupported payment method');
    }       
}