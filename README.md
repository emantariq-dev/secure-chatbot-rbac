# Secure Chatbot with Role-Based Access Control (RBAC)

A security-focused full-stack e-commerce chatbot demonstrating secure authentication, role-based authorization, session management, and application-level security controls.

---

## 🔹 Description

This project implements a **Secure E-commerce Chatbot** with **Role-Based Access Control (RBAC)** using a full-stack architecture.

Designed with a **security-first approach**, the application integrates multiple authentication, authorization, and application-level security mechanisms to protect user interactions and sensitive information.

### Security Highlights

- Multi-Factor Authentication (MFA)
- Role-Based Authorization (RBAC)
- Secure Session Management using JWT
- Password Hashing and Token Revocation
- Input Sanitization and Output Masking
- HTTPS Enforcement
- Prompt Injection and Cross-Site Scripting (XSS) Protection
- Tamper-Evident Audit Logging
- Anomaly Detection and Rate Limiting

The project demonstrates how secure software engineering principles can be applied to protect **sensitive data, user sessions, and system integrity** in real-world web applications.

---

## 🔹 Application Screenshots

The following screenshots showcase the application's main interfaces and functionality for Customer and Admin users.

### 1. Customer Registration & Login

<table>
  <tr>
    <td width="50%" align="center">
      <b>Customer Registration</b>
      <br><br>
      <img src="screenshots/register-customer.PNG" width="100%" alt="Customer Registration">
    </td>
    <td width="50%" align="center">
      <b>Customer Login</b>
      <br><br>
      <img src="screenshots/login-customer.PNG" width="100%" alt="Customer Login">
    </td>
  </tr>
</table>

### 2. Customer Chat Interface

<p align="center">
  <img src="screenshots/customer-chat.PNG" width="90%" alt="Customer Chat Interface">
</p>

### 3. Admin Dashboard

<p align="center">
  <img src="screenshots/Admin-dashboard.PNG" width="90%" alt="Admin Dashboard">
</p>

---

## 🔹 Security Implementation Screenshots

This section showcases the security controls implemented in the application, covering authentication, access control, session security, data protection, attack prevention, and security monitoring.

### 1. Authentication and Multi-Factor Authentication (MFA)

Demonstrates OTP-based email verification as an additional authentication layer to strengthen account security.

<p align="center">
  <img src="security-controls/authentication-mfa-1.PNG" width="85%" alt="Authentication and MFA">
</p>

### 2. Role-Based Access Control (RBAC)

Demonstrates role-based permissions and access restrictions, ensuring that Admin and Customer users can only access authorized resources and functionality.

<table>
  <tr>
    <td width="50%" align="center">
      <b>RBAC Implementation</b>
      <br><br>
      <img src="security-controls/rbac-1.PNG" width="100%" alt="RBAC Implementation">
    </td>
    <td width="50%" align="center">
      <b>RBAC Access Control</b>
      <br><br>
      <img src="security-controls/rbac-2.PNG" width="100%" alt="RBAC Access Control">
    </td>
  </tr>
</table>

### 3. JWT Enforcement

Demonstrates JWT-based authentication, token validation, and session verification to protect authenticated application resources.

<p align="center">
  <img src="security-controls/jwt-enforcement-1.PNG" width="90%" alt="JWT Enforcement">
</p>

### 4. Token Revocation

Demonstrates the token revocation mechanism for invalidating authentication tokens and preventing their continued use.

<p align="center">
  <img src="security-controls/token-revocation-1.PNG" width="90%" alt="Token Revocation">
</p>

### 5. Password Hashing

Demonstrates secure password hashing using bcrypt to protect user credentials during storage.

<p align="center">
  <img src="security-controls/password-hashing-1.PNG" width="90%" alt="Password Hashing">
</p>

### 6. HTTPS Enforcement

Demonstrates HTTPS configuration, enforcement, and verification to secure communication between the client and server.

<table>
  <tr>
    <td width="50%" align="center">
      <b>HTTPS Enforcement</b>
      <br><br>
      <img src="security-controls/https-enforcement-1.PNG" width="100%" alt="HTTPS Enforcement">
    </td>
    <td width="50%" align="center">
      <b>HTTPS Configuration</b>
      <br><br>
      <img src="security-controls/https-enforcement-2.PNG" width="100%" alt="HTTPS Configuration">
    </td>
  </tr>
</table>

**HTTPS Verification**

<p align="center">
  <img src="security-controls/https-enforcement-3.PNG" width="85%" alt="HTTPS Verification">
</p>

### 7. PII Redaction and Sensitive Data Protection

Demonstrates the redaction and protection of Personally Identifiable Information (PII) and other sensitive data to minimize unnecessary data exposure.

<table>
  <tr>
    <td width="50%" align="center">
      <b>PII Redaction</b>
      <br><br>
      <img src="security-controls/pii-redaction-1.PNG" width="100%" alt="PII Redaction">
    </td>
    <td width="50%" align="center">
      <b>Sensitive Data Protection</b>
      <br><br>
      <img src="security-controls/pii-redaction-2.PNG" width="100%" alt="Sensitive Data Protection">
    </td>
  </tr>
</table>

### 8. Prompt Injection Defense

Demonstrates security controls designed to identify and defend against prompt injection attempts targeting the chatbot.

<table>
  <tr>
    <td width="50%" align="center">
      <b>Prompt Injection Defense</b>
      <br><br>
      <img src="security-controls/prompt-injection-1.PNG" width="100%" alt="Prompt Injection Defense">
    </td>
    <td width="50%" align="center">
      <b>Prompt Injection Protection</b>
      <br><br>
      <img src="security-controls/prompt-injection-2.PNG" width="100%" alt="Prompt Injection Protection">
    </td>
  </tr>
</table>

### 9. Cross-Site Scripting (XSS) Protection

Demonstrates protection mechanisms against Cross-Site Scripting (XSS) attacks through secure input handling and validation.

<p align="center">
  <img src="security-controls/xss-protection-1.PNG" width="85%" alt="XSS Protection">
</p>

### 10. Rate Limiting

Demonstrates request rate limiting to control excessive or repeated requests and help mitigate abuse and brute-force attempts.

<table>
  <tr>
    <td width="50%" align="center">
      <b>Rate Limiting</b>
      <br><br>
      <img src="security-controls/rate-limiting-1.PNG" width="100%" alt="Rate Limiting">
    </td>
    <td width="50%" align="center">
      <b>Rate Limiting Implementation</b>
      <br><br>
      <img src="security-controls/rate-limiting-2.PNG" width="100%" alt="Rate Limiting Implementation">
    </td>
  </tr>
</table>

### 11. Tamper-Evident Hash-Chained Audit Logs

Demonstrates SHA-256-based hash-chained audit logging to maintain log integrity and support the detection of unauthorized modifications.

<p align="center">
  <img src="security-controls/hash-chained-logs-1.PNG" width="90%" alt="Hash-Chained Audit Logs">
</p>

### 12. Anomaly Detection

Demonstrates suspicious activity detection and security alerting to support security monitoring and identification of potentially abnormal behavior.

<table>
  <tr>
    <td width="50%" align="center">
      <b>Anomaly Detection</b>
      <br><br>
      <img src="security-controls/anomaly-detection-1.PNG" width="100%" alt="Anomaly Detection">
    </td>
    <td width="50%" align="center">
      <b>Anomaly Detection Monitoring</b>
      <br><br>
      <img src="security-controls/anomaly-detection-2.PNG" width="100%" alt="Anomaly Detection Monitoring">
    </td>
  </tr>
</table>

---

## 🔹 Features

- **Multi-Factor Authentication (MFA):** OTP-based email verification.
- **JWT-Based Session Management:** Authentication and session validation.
- **Role-Based Access Control (RBAC):** Separate permissions for Admin and Customer users.
- **Secure Chat Interface:** Authenticated chatbot interactions.
- **Password Hashing:** Secure credential storage using bcrypt.
- **Token Revocation:** Invalidation of authentication tokens.
- **PII Masking and Sensitive Data Protection:** Protection of sensitive user information.
- **Prompt Injection and XSS Protection:** Application-level attack prevention.
- **HTTPS Enforcement:** Secure client-server communication.
- **Rate Limiting and Brute-Force Protection:** Control of excessive requests.
- **Tamper-Evident Hash-Chained Audit Logs:** SHA-256-based log integrity verification.
- **Anomaly Detection and Alerting:** Identification of suspicious activity.
- **Admin Dashboard:** Centralized access to audit logs and security monitoring.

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

- Multi-Factor Authentication (MFA) – OTP via Email
- Role-Based Access Control (RBAC)
- JWT Authentication and Token Revocation
- Password Hashing
- HTTPS Enforcement
- Input Sanitization and Validation
- Output Masking and PII Protection
- Prompt Injection and XSS Protection
- Rate Limiting
- Hash-Chained Audit Logging (SHA-256)
- Anomaly Detection and Alerting

---

## 🔹 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
cd secure-chatbot-rbac
```

### 2️⃣ Navigate to Backend

```bash
cd backend
```

### 3️⃣ Install Dependencies

```bash
npm install
```

---

