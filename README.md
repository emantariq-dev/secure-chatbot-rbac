# Secure Chatbot with Role-Based Access Control (RBAC)

<p align="center">
  A security-focused full-stack e-commerce chatbot built with secure authentication, role-based authorization, session management, and application-level security controls.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/React.js-61DAFB?logo=react&logoColor=black" alt="React.js">
  <img src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## Contents

- [Overview](#overview)
- [Core Features](#core-features)
- [Technology Stack](#technology-stack)
- [Application Preview](#application-preview)
- [Security Implementation](#security-implementation)
- [Getting Started](#getting-started)

---

## Overview

**Secure Chatbot with Role-Based Access Control (RBAC)** is a full-stack e-commerce chatbot application developed with a security-first approach.

The application integrates authentication, authorization, session security, and data protection mechanisms to safeguard user interactions and restrict access to protected resources.

It supports two user roles — **Admin** and **Customer** — with role-specific access permissions and a dedicated administrative dashboard for security monitoring.

The project focuses on demonstrating practical implementation of web application security controls, including:

- Multi-Factor Authentication (MFA) through email-based OTP verification
- Role-Based Access Control (RBAC)
- JWT-based authentication and session management
- Password hashing and token revocation
- Personally Identifiable Information (PII) redaction
- HTTPS enforcement
- Prompt injection and Cross-Site Scripting (XSS) protection
- Rate limiting
- SHA-256 hash-chained audit logging
- Anomaly detection and security monitoring

---

## Core Features

| Category | Functionality |
|---|---|
| Authentication | Email-based OTP verification and JWT authentication |
| Authorization | Role-specific access control for Admin and Customer users |
| Session Security | JWT validation and token revocation |
| Credential Protection | Password hashing using bcrypt |
| Chatbot Security | Prompt injection protection and secure input handling |
| Data Protection | PII redaction and sensitive information masking |
| Communication Security | HTTPS enforcement |
| Request Protection | Rate limiting and XSS protection |
| Audit and Monitoring | SHA-256 hash-chained logs and anomaly detection |
| Administration | Admin dashboard for security monitoring and audit visibility |

---

## Technology Stack

**Backend**
- Node.js
- Express.js
- SQLite
- JSON Web Tokens (jsonwebtoken)
- bcrypt
- Nodemailer

**Frontend**
- React.js

**Security**
- Multi-Factor Authentication
- Role-Based Access Control
- JWT Authentication and Token Revocation
- Password Hashing
- Input Sanitization and Validation
- PII Redaction and Output Masking
- HTTPS Enforcement
- Prompt Injection and XSS Protection
- Rate Limiting
- SHA-256 Hash-Chained Audit Logging
- Anomaly Detection

---

## Application Preview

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

## Security Implementation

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

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
```

### Navigate to the Project

```bash
cd secure-chatbot-rbac
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Run the Application

To view the available scripts:

```bash
npm run
```

Execute the appropriate development or start script configured in `backend/package.json`.

---

<p align="center">
  <b>Application Security | Secure Authentication | Access Control | Full-Stack Development</b>
</p>
