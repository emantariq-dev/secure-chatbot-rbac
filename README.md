# Secure Chatbot with Role-Based Access Control (RBAC)

---

## 🔹 Description

This project implements a **Secure E-commerce Chatbot** with **Role-Based Access Control (RBAC)** using a full-stack architecture.

The system is designed with a **security-first approach**, integrating:

- Multi-Factor Authentication (MFA)
- Role-based authorization (RBAC)
- Secure session management (JWT)
- Password hashing and token revocation
- Input sanitization & output masking
- HTTPS enforcement
- Prompt injection and XSS protection
- Tamper-evident audit logging
- Anomaly detection and rate limiting

It demonstrates how secure software design principles can be applied to protect **sensitive data, user sessions, and system integrity** in real-world applications.

---

## 🔹 Application Screenshots

### 1. Customer Registration

![Customer Registration](screenshots/register-customer.PNG)

### 2. Customer Login

![Customer Login](screenshots/login-customer.PNG)

### 3. Customer Chat Interface

![Customer Chat Interface](screenshots/customer-chat.PNG)

### 4. Admin Dashboard

![Admin Dashboard](screenshots/Admin-dashboard.PNG)

---

## 🔹 Security Implementation Screenshots

This section showcases the security controls implemented in the application, covering authentication, access control, session security, data protection, attack prevention, and security monitoring.

### 1. Authentication and Multi-Factor Authentication (MFA)

Demonstrates OTP-based email verification as an additional authentication layer.

![Authentication and MFA](security-controls/authentication-mfa-1.PNG)

### 2. Role-Based Access Control (RBAC)

Demonstrates role-based permissions and access restrictions for Admin and Customer users.

![RBAC Implementation](security-controls/rbac-1.PNG)

![RBAC Access Control](security-controls/rbac-2.PNG)

### 3. JWT Enforcement

Demonstrates JWT-based authentication and session validation.

![JWT Enforcement](security-controls/jwt-enforcement-1.PNG)

### 4. Token Revocation

Demonstrates the token revocation mechanism.

![Token Revocation](security-controls/token-revocation-1.PNG)

### 5. Password Hashing

Demonstrates password hashing for secure credential storage.

![Password Hashing](security-controls/password-hashing-1.PNG)

### 6. HTTPS Enforcement

Demonstrates the implementation and verification of HTTPS enforcement.

![HTTPS Enforcement](security-controls/https-enforcement-1.PNG)

![HTTPS Configuration](security-controls/https-enforcement-2.PNG)

![HTTPS Verification](security-controls/https-enforcement-3.PNG)

### 7. PII Redaction and Sensitive Data Protection

Demonstrates the redaction and protection of personally identifiable information (PII) and sensitive data.

![PII Redaction](security-controls/pii-redaction-1.PNG)

![Sensitive Data Protection](security-controls/pii-redaction-2.PNG)

### 8. Prompt Injection Defense

Demonstrates protection against prompt injection attempts targeting the chatbot.

![Prompt Injection Defense](security-controls/prompt-injection-1.PNG)

![Prompt Injection Protection](security-controls/prompt-injection-2.PNG)

### 9. Cross-Site Scripting (XSS) Protection

Demonstrates protection against cross-site scripting (XSS) attacks.

![XSS Protection](security-controls/xss-protection-1.PNG)

### 10. Rate Limiting

Demonstrates request rate limiting and protection against excessive or repeated requests.

![Rate Limiting](security-controls/rate-limiting-1.PNG)

![Rate Limiting Implementation](security-controls/rate-limiting-2.PNG)

### 11. Tamper-Evident Hash-Chained Audit Logs

Demonstrates hash-chained audit logging using SHA-256 to support log integrity and tamper detection.

![Hash-Chained Audit Logs](security-controls/hash-chained-logs-1.PNG)

### 12. Anomaly Detection

Demonstrates suspicious activity detection and security alerting.

![Anomaly Detection](security-controls/anomaly-detection-1.PNG)

![Anomaly Detection Monitoring](security-controls/anomaly-detection-2.PNG)

---

## 🔹 Features

- **Authentication with MFA (OTP-based login)**
- **JWT-based session management**
- **Role-Based Access Control (Admin / Customer)**
- **Secure Chat Interface**
- **Password Hashing**
- **Token Revocation**
- **PII Masking & Sensitive Data Protection**
- **Prompt Injection & XSS Protection**
- **HTTPS Enforcement**
- **Rate Limiting & Brute-force Protection**
- **Tamper-Evident Hash-Chained Audit Logs**
- **Anomaly Detection & Alerting**
- **Admin Dashboard for Logs & Monitoring**

---

## 🔹 Tech Stack

### Backend

- Node.js
- Express.js
- SQLite
- JWT (jsonwebtoken)
- bcrypt
- Nodemailer

### Frontend

- React.js

### Security Mechanisms

- MFA (OTP via Email)
- RBAC (Role-based access)
- JWT Authentication and Token Revocation
- Password Hashing
- HTTPS enforcement
- Input sanitization
- Output masking
- Prompt Injection and XSS Protection
- Rate Limiting
- Hash-chained logging (SHA-256)
- Anomaly Detection

---

## 🔹 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
cd secure-chatbot-rbac
cd backend
npm install
```
