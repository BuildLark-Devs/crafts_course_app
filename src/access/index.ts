/**
 * The gate's own layer: who may come in, and nothing about what they find inside.
 *
 * It imports `src/core` only, and rule R9 in .dependency-cruiser.cjs refuses anything else. A gate
 * that knew what a lesson was would be a gate with an opinion about what it is admitting people to,
 * and the whole of what constitution v2.0.0 permits is that it admits or refuses.
 */

export type { Clock } from './clock';
export { systemClock } from './clock';
export {
  CODE_ALPHABET,
  CODE_LENGTH,
  CODE_LIFETIME_MS,
  type CodeRedemption,
  type CodeRequest,
  generateCode,
  hashCode,
  ISSUANCE_WINDOW_MS,
  MAX_ATTEMPTS,
  MAX_CODES_PER_WINDOW,
  redeemCode,
  requestCode,
} from './code';
export type { EmailMessage, Emailer } from './email';
export {
  accessClock,
  accessEmailer,
  accessStore,
  configureAccess,
} from './runtime';
export { forgetBuyer, grantEntitlement, type Purchase } from './entitlement';
export { isPublicPath, refusalTarget } from './paths';
export {
  CREDENTIAL_NAMES,
  CredentialAbsent,
  emailKey,
  type Environment,
  eventsSecret,
  integritySecret,
  publicKey,
  purchaseConfigured,
} from './credentials';
export {
  type EventSignature,
  eventChecksum,
  eventIsAuthentic,
  integritySignature,
} from './signature';
export {
  type Handled,
  handleTransactionEvent,
  type TransactionEvent,
} from './purchase';
export {
  APPROVED,
  CHECKOUT_URL,
  CHECKSUM_HEADER,
  PRODUCTION_ENVIRONMENT,
  TRANSACTION_EVENT,
} from './wompi';
export {
  type Admission,
  admit,
  closeSession,
  newSessionId,
  openSession,
  type Refusal,
  type SignIn,
} from './session';
export type {
  AccessStore,
  EntitlementRecord,
  PurchaseProof,
  SignInCodeRecord,
} from './store';
