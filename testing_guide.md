# Complete API Testing Guide — Cosmos Payment Gateway

> Base URL: `http://localhost:5000`

---

## Step 1: Health Check

```
GET http://localhost:5000/health
```

**Expected Response:**
```json
{ "status": "ok", "timestamp": "2026-03-14T..." }
```

---

## Step 2: Merchant Registration

```
POST http://localhost:5000/api/merchant/register
Content-Type: application/json

{
  "email": "merchant@example.com",
  "password": "Test@1234",
  "name": "John Doe",
  "businessName": "Acme Store",
  "businessUrl": "https://acmestore.com",
  "phone": "+919876543210"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Merchant registered successfully. Please complete Stripe Connect onboarding.",
  "data": {
    "merchant": {
      "id": "...",
      "email": "merchant@example.com",
      "name": "John Doe",
      "businessName": "Acme Store",
      "status": "pending",
      "role": "merchant",
      "isOnboarded": false
    },
    "token": "eyJhbGciOiJI...",
    "nextStep": "POST /api/connect/create to set up payment receiving"
  }
}
```

> [!IMPORTANT]
> Save the `token` value — you'll need it for all JWT-authenticated requests below.

---

## Step 3: Merchant Login

```
POST http://localhost:5000/api/merchant/login
Content-Type: application/json

{
  "email": "merchant@example.com",
  "password": "Test@1234"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "merchant": { ... },
    "token": "eyJhbGciOiJI..."
  }
}
```

---

## Step 4: Create Stripe Connect Account

> [!NOTE]
> All requests from here need the JWT token from Step 2/3 in the `Authorization` header.

```
POST http://localhost:5000/api/connect/create
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "country": "US",
  "businessType": "individual"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Connected account created. Please complete onboarding.",
  "data": {
    "accountId": "acct_1XXXXXXXXXXXXX",
    "status": "pending"
  }
}
```

---

## Step 5: Get Onboarding Link

```
POST http://localhost:5000/api/connect/onboarding-link
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Onboarding link generated",
  "data": {
    "url": "https://connect.stripe.com/setup/s/...",
    "expiresAt": "2026-03-14T..."
  }
}
```

> [!IMPORTANT]
> Open the `url` in your browser and complete the Stripe onboarding flow. Use test data:
> - SSN last 4: `0000`
> - Routing: `110000000`, Account: `000123456789`
> - Use any test values for address, DOB, etc.

---

## Step 6: Check Connect Account Status

```
GET http://localhost:5000/api/connect/status
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "hasAccount": true,
    "accountId": "acct_1XXXXXXXXXXXXX",
    "status": "completed",
    "canReceivePayments": true,
    "chargesEnabled": true,
    "payoutsEnabled": true
  }
}
```

> [!NOTE]
> If `status` is not `completed`, run `POST /api/connect/refresh` to sync from Stripe, then check again.

---

## Step 7: Refresh Account (if needed)

```
POST http://localhost:5000/api/connect/refresh
Authorization: Bearer <JWT_TOKEN>
```

---

## Step 8: Get Merchant Profile

```
GET http://localhost:5000/api/merchant/profile
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "merchant": {
      "id": "...",
      "email": "merchant@example.com",
      "businessName": "Acme Store",
      "status": "active",
      "isOnboarded": true,
      "stripeConnectedAccountId": "acct_1XXX...",
      "stats": { "totalRevenue": 0, "totalTransactions": 0 }
    },
    "connectedAccount": {
      "chargesEnabled": true,
      "payoutsEnabled": true,
      "canReceivePayments": true
    }
  }
}
```

---

## Step 9: Update Merchant Profile (set webhook URL + settings)

```
PUT http://localhost:5000/api/merchant/profile
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "webhookUrl": "https://webhook.site/your-unique-url",
  "settings": {
    "defaultCurrency": "usd",
    "escrowEnabledByDefault": false,
    "autoReleaseAfterDays": 7,
    "successUrl": "https://acmestore.com/success",
    "cancelUrl": "https://acmestore.com/cancel"
  }
}
```

> [!TIP]
> Use [https://webhook.site](https://webhook.site) to get a free test URL and see incoming webhooks live.

---

## Step 10: Generate API Key

```
POST http://localhost:5000/api/merchant/api-keys
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "mode": "live",
  "label": "My App Key"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "API key generated. Save this key — it will not be shown again.",
  "data": {
    "key": "pk_live_a1b2c3d4e5f6...",
    "details": {
      "id": "...",
      "label": "My App Key",
      "mode": "live",
      "maskedKey": "pk_live_...f6g7",
      "isActive": true
    }
  }
}
```

> [!CAUTION]
> **Save the `key` value immediately!** It will NEVER be shown again. This is the key you'll use for checkout API calls.

---

## Step 11: List API Keys

```
GET http://localhost:5000/api/merchant/api-keys
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "keys": [
      {
        "id": "...",
        "label": "My App Key",
        "maskedKey": "pk_live_...f6g7",
        "isActive": true,
        "usageCount": 0
      }
    ]
  }
}
```

---

## Step 12: Create Checkout Session (Simple Amount)

> [!NOTE]
> From here, use the **API Key** (not JWT) for authentication via `x-api-key` header.

```
POST http://localhost:5000/api/checkout/sessions
x-api-key: pk_live_a1b2c3d4e5f6...
Content-Type: application/json

{
  "amount": 49.99,
  "currency": "usd",
  "customerEmail": "buyer@gmail.com",
  "customerName": "Jane Smith",
  "successUrl": "https://acmestore.com/success?session_id={CHECKOUT_SESSION_ID}",
  "cancelUrl": "https://acmestore.com/cancel",
  "escrowEnabled": false,
  "metadata": {
    "orderId": "ORD-12345",
    "productName": "Premium Widget"
  }
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Checkout session created",
  "data": {
    "sessionId": "cs_a1b2c3d4...",
    "checkoutUrl": "https://checkout.stripe.com/c/pay/...",
    "expiresAt": "2026-03-14T..."
  }
}
```

> **Open `checkoutUrl` in browser → Pay with test card `4242 4242 4242 4242`, any future exp, any CVC, any zip.**

---

## Step 13: Create Checkout Session (With Line Items)

```
POST http://localhost:5000/api/checkout/sessions
x-api-key: pk_live_a1b2c3d4e5f6...
Content-Type: application/json

{
  "lineItems": [
    {
      "name": "Premium T-Shirt",
      "description": "Black cotton T-shirt, size L",
      "quantity": 2,
      "unitAmount": 29.99
    },
    {
      "name": "Shipping",
      "description": "Express delivery",
      "quantity": 1,
      "unitAmount": 5.00
    }
  ],
  "currency": "usd",
  "customerEmail": "buyer@gmail.com",
  "customerName": "Jane Smith",
  "successUrl": "https://acmestore.com/success",
  "cancelUrl": "https://acmestore.com/cancel",
  "escrowEnabled": false
}
```

---

## Step 14: Create Checkout Session (With Escrow)

```
POST http://localhost:5000/api/checkout/sessions
x-api-key: pk_live_a1b2c3d4e5f6...
Content-Type: application/json

{
  "amount": 150.00,
  "currency": "usd",
  "customerEmail": "buyer@gmail.com",
  "customerName": "Jane Smith",
  "successUrl": "https://acmestore.com/success",
  "cancelUrl": "https://acmestore.com/cancel",
  "escrowEnabled": true,
  "metadata": {
    "orderId": "ORD-99999",
    "productName": "Freelance Logo Design"
  }
}
```

> [!NOTE]
> When `escrowEnabled: true`, funds are held on the platform after payment. An [Escrow](file:///c:/Users/ADMIN/Desktop/Cosmos-Backend/src/controllers/escrowController.js#316-388) record is auto-created with buyer auto-approved. The merchant must approve release via `/api/escrow/:escrowId/approve`.

---

## Step 15: Get Checkout Session Status

```
GET http://localhost:5000/api/checkout/sessions/cs_a1b2c3d4...
x-api-key: pk_live_a1b2c3d4e5f6...
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "sessionId": "cs_a1b2c3d4...",
    "status": "complete",
    "amount": 49.99,
    "currency": "usd",
    "customer": { "email": "buyer@gmail.com", "name": "Jane Smith" },
    "escrowEnabled": false,
    "escrowId": null,
    "platformFee": 2.50,
    "merchantReceives": 47.49,
    "completedAt": "2026-03-14T..."
  }
}
```

---

## Step 16: List All Checkout Sessions

```
GET http://localhost:5000/api/checkout/sessions?status=complete&page=1&limit=10
x-api-key: pk_live_a1b2c3d4e5f6...
```

**Query Parameters:**
| Param | Values | Description |
|---|---|---|
| `status` | [open](file:///c:/Users/ADMIN/Desktop/Cosmos-Backend/src/services/escrowService.js#407-458), `complete`, `expired`, `refunded` | Filter by status |
| `page` | 1, 2, ... | Page number |
| `limit` | 1-100 | Items per page |

---

## Step 17: Expire a Checkout Session

```
POST http://localhost:5000/api/checkout/sessions/cs_a1b2c3d4.../expire
x-api-key: pk_live_a1b2c3d4e5f6...
```

> Only works on sessions with `status: "open"`.

---

## Step 18: Escrow Approve Release (for escrow-enabled sessions)

After an escrow-checkout payment completes, check the checkout session to get `escrowId`, then:

```
POST http://localhost:5000/api/escrow/<ESCROW_ID>/approve
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "notes": "Service delivered successfully"
}
```

> The buyer (consumer) is auto-approved at payment time. Once the merchant (seller) approves, funds are automatically released to the merchant's Stripe account.

---

## Step 19: Get Escrow Details

```
GET http://localhost:5000/api/escrow/<ESCROW_ID>
Authorization: Bearer <JWT_TOKEN>
```

---

## Step 20: Merchant Dashboard

```
GET http://localhost:5000/api/merchant/dashboard
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalRevenue": 47.49,
      "totalTransactions": 1,
      "totalEscrows": 0,
      "totalRefunds": 0
    },
    "escrowStats": { "active": 0, "released": 0, "disputed": 0 },
    "recentSessions": [ ... ]
  }
}
```

---

## Step 21: Test Webhook Delivery

```
POST http://localhost:5000/api/merchant/webhook-test
Authorization: Bearer <JWT_TOKEN>
```

> Sends a `test.ping` event to the merchant's configured `webhookUrl`. Check on webhook.site.

---

## Step 22: Revoke API Key

```
DELETE http://localhost:5000/api/merchant/api-keys/<KEY_ID>
Authorization: Bearer <JWT_TOKEN>
```

---

## Step 23: Admin Login

```
POST http://localhost:5000/api/admin/login
Content-Type: application/json

{
  "email": "admin@cosmos.com",
  "password": "<ADMIN_PASSWORD>"
}
```

---

## Step 24: Admin Dashboard

```
GET http://localhost:5000/api/admin/dashboard
Authorization: Bearer <ADMIN_JWT_TOKEN>
```

---

## Step 25: Admin — List All Merchants

```
GET http://localhost:5000/api/admin/merchants?page=1&limit=20&status=active
Authorization: Bearer <ADMIN_JWT_TOKEN>
```

---

## Stripe Webhook Testing (CLI)

To test webhooks locally, install [Stripe CLI](https://stripe.com/docs/stripe-cli) and run:

```bash
stripe listen --forward-to localhost:5000/webhooks/stripe/checkout
```

This will forward all Stripe events to your local checkout webhook endpoint. Copy the webhook signing secret it shows and add it to [.env](file:///c:/Users/ADMIN/Desktop/Cosmos-Backend/.env):

```
STRIPE_CHECKOUT_WEBHOOK_SECRET=whsec_xxxxx
```

Then trigger test events:
```bash
stripe trigger checkout.session.completed
```

---

## Stripe Test Cards

| Card Number | Scenario |
|---|---|
| `4242 4242 4242 4242` | ✅ Succeeds |
| `4000 0000 0000 3220` | ⚠️ Requires 3D Secure |
| `4000 0000 0000 9995` | ❌ Declines (insufficient funds) |
| `4000 0000 0000 0002` | ❌ Declines (generic) |

> Use any future expiry date, any 3-digit CVC, any zip code.

---

## Error Responses

All endpoints return errors in this format:
```json
{
  "success": false,
  "error": "Descriptive error message"
}
```

Common HTTP status codes:
| Code | Meaning |
|---|---|
| 400 | Bad request / validation error |
| 401 | Missing or invalid auth (JWT or API key) |
| 403 | Forbidden (account not active, not admin, etc.) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email) |
| 500 | Server error |
