# Secure Chatbot with Role-Based Access Control (RBAC)

<p align="center">
  A security-focused full-stack e-commerce chatbot demonstrating secure authentication, role-based authorization, session management, and application-level security controls.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-Framework-000000?logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/React.js-Frontend-61DAFB?logo=react&logoColor=black" alt="React.js">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/Security--Focused-Application-blue" alt="Security Focused">
</p>

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Application Preview](#-application-preview)
- [Security Implementation](#-security-implementation)
- [Installation and Setup](#-installation-and-setup)

---

## 📌 About the Project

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

The project demonstrates how secure software engineering principles can be applied to protect **sensitive data, user sessions, and system integrity** in web applications.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| **Multi-Factor Authentication** | OTP-based email verification |
| **JWT Authentication** | Secure session management and token validation |
| **Role-Based Access Control** | Separate permissions for Admin and Customer users |
| **Secure Chat Interface** | Authenticated chatbot interactions |
| **Password Hashing** | Secure credential storage using bcrypt |
| **Token Revocation** | Invalidation of authentication tokens |
| **PII Protection** | Sensitive information masking and redaction |
| **Prompt Injection Defense** | Protection against malicious chatbot inputs |
| **XSS Protection** | Secure input handling and validation |
| **HTTPS Enforcement** | Secure client-server communication |
| **Rate Limiting** | Control of excessive and repeated requests |
| **Audit Logging** | SHA-256 hash-chained logs for integrity verification |
| **Anomaly Detection** | Suspicious activity identification and alerting |
| **Admin Dashboard** | Centralized audit logs and security monitoring |

---

## 🛠️ Technology Stack

### Backend
- Node.js
- Express.js
- SQLite
- JWT (jsonwebtoken)
- bcrypt
- Nodemailer

### Frontend
- React.js

### Security Technologies and Mechanisms
- Multi-Factor Authentication (MFA)
- Role-Based Access Control (RBAC)
- JWT Authentication and Token Revocation
- Password Hashing
- HTTPS Enforcement
- Input Sanitization and Validation
- Output Masking and PII Protection
- Prompt Injection and XSS Protection
- Rate Limiting
- SHA-256 Hash-Chained Audit Logging
- Anomaly Detection and Alerting

---

## 🖥️ Application Preview

The following screenshots showcase the application's main interfaces and functionality for Customer and Admin users.

### Customer Registration and Login

<p align="center">
  <img src="screenshots/register-customer.PNG" width="48%" alt="Customer Registration">
  &nbsp;
  <img src="screenshots/login-customer.PNG" width="48%" alt="Customer Login">
</p>

<p align="center">
  <sub>Customer Registration</sub>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <sub>Customer Login</sub>
</p>

### Customer Chat Interface

<p align="center">
  <img src="screenshots/customer-chat.PNG" width="85%" alt="Customer Chat Interface">
</p>

<p align="center">
  <sub>Secure Customer Chat Interface</sub>
</p>

### Admin Dashboard

<p align="center">
  <img src="screenshots/Admin-dashboard.PNG" width="85%" alt="Admin Dashboard">
</p>

<p align="center">
  <sub>Administrative Dashboard and Monitoring</sub>
</p>

---

## 🔐 Security Implementation

This section presents the security controls implemented in the application, covering authentication, authorization, session security, data protection, attack prevention, and security monitoring.

### 1. Authentication and Multi-Factor Authentication (MFA)

Implements OTP-based email verification as an additional authentication layer to strengthen account security.

<p align="center">
  <img src="security-controls/authentication-mfa-1.PNG" width="80%" alt="Authentication and MFA">
</p>

### 2. Role-Based Access Control (RBAC)

Implements role-based permissions and access restrictions, ensuring that Admin and Customer users can only access authorized resources and functionality.

<p align="center">
  <img src="security-controls/rbac-1.PNG" width="48%" alt="RBAC Implementation">
  &nbsp;
  <img src="security-controls/rbac-2.PNG" width="48%" alt="RBAC Access Control">
</p>

### 3. JWT Authentication and Enforcement

Demonstrates JWT-based authentication, token validation, and session verification to protect authenticated application resources.

<p align="center">
  <img src="security-controls/jwt-enforcement-1.PNG" width="80%" alt="JWT Enforcement">
</p>

### 4. Token Revocation

Demonstrates the token revocation mechanism for invalidating authentication tokens and preventing their continued use.

<p align="center">
  <img src="security-controls/token-revocation-1.PNG" width="80%" alt="Token Revocation">
</p>

### 5. Password Hashing

Demonstrates secure password hashing using bcrypt to protect user credentials during storage.

<p align="center">
  <img src="security-controls/password-hashing-1.PNG" width="80%" alt="Password Hashing">
</p>

### 6. HTTPS Enforcement

Demonstrates HTTPS configuration, enforcement, and verification to secure communication between the client and server.

<p align="center">
  <img src="security-controls/https-enforcement-1.PNG" width="48%" alt="HTTPS Enforcement">
  &nbsp;
  <img src="security-controls/https-enforcement-2.PNG" width="48%" alt="HTTPS Configuration">
</p>

<p align="center">
  <sub>HTTPS Enforcement and Configuration</sub>
</p>

<p align="center">
  <img src="security-controls/https-enforcement-3.PNG" width="80%" alt="HTTPS Verification">
</p>

### 7. PII Redaction and Sensitive Data Protection

Demonstrates the redaction and protection of Personally Identifiable Information (PII) and other sensitive data to minimize unnecessary data exposure.

<p align="center">
  <img src="security-controls/pii-redaction-1.PNG" width="48%" alt="PII Redaction">
  &nbsp;
  <img src="security-controls/pii-redaction-2.PNG" width="48%" alt="Sensitive Data Protection">
</p>

### 8. Prompt Injection Defense

Demonstrates security controls designed to identify and defend against prompt injection attempts targeting the chatbot.

<p align="center">
  <img src="security-controls/prompt-injection-1.PNG" width="48%" alt="Prompt Injection Defense">
  &nbsp;
  <img src="security-controls/prompt-injection-2.PNG" width="48%" alt="Prompt Injection Protection">
</p>

### 9. Cross-Site Scripting (XSS) Protection

Demonstrates protection mechanisms against Cross-Site Scripting (XSS) attacks through secure input handling and validation.

<p align="center">
  <img src="security-controls/xss-protection-1.PNG" width="80%" alt="XSS Protection">
</p>

### 10. Rate Limiting

Demonstrates request rate limiting to control excessive or repeated requests and help mitigate abuse and brute-force attempts.

<p align="center">
  <img src="security-controls/rate-limiting-1.PNG" width="48%" alt="Rate Limiting">
  &nbsp;
  <img src="security-controls/rate-limiting-2.PNG" width="48%" alt="Rate Limiting Implementation">
</p>

### 11. Tamper-Evident Hash-Chained Audit Logs

Demonstrates SHA-256-based hash-chained audit logging to maintain log integrity and support the detection of unauthorized modifications.

<p align="center">
  <img src="security-controls/hash-chained-logs-1.PNG" width="85%" alt="Hash-Chained Audit Logs">
</p>

### 12. Anomaly Detection

Demonstrates suspicious activity detection and security alerting to support security monitoring and identification of potentially abnormal behavior.

<p align="center">
  <img src="security-controls/anomaly-detection-1.PNG" width="48%" alt="Anomaly Detection">
  &nbsp;
  <img src="security-controls/anomaly-detection-2.PNG" width="48%" alt="Anomaly Detection Monitoring">
</p>

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
```

### 2. Navigate to the Project Directory

```bash
cd secure-chatbot-rbac
```

### 3. Navigate to Backend

```bash
cd backend
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Application

Check the available scripts in `backend/package.json`:

```bash
npm run
```

Execute the appropriate development or start script configured in the project.

---

<p align="center">
  <b>Secure Application Development | Authentication | Access Control | Web Application Security</b>
</p>
