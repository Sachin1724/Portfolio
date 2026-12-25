# 📱 INVO Pocket — Technical & Security Architecture Report

INVO Pocket is a high-performance, offline-first quotation and invoice management application built with **Flutter**. Designed for modern business owners, it enables professional invoice generation, client tracking, and payment logging with **state-of-the-art security** and zero-knowledge data privacy.

---

## 🏛️ System Architecture Overview

INVO Pocket is engineered with a hybrid local-first cloud architecture. The master data resides fully encrypted on the user's device and can be backed up to the cloud securely on demand.

```mermaid
graph TD
    UI[Flutter UI / Riverpod States] --> SQL[Encrypted Local DB - SQLCipher]
    UI --> PDF[Dynamic PDF & Excel Exporters]
    UI --> Auth[Google / Firebase Auth]
    SQL --> Backup[JSON Export / Import]
    SQL --> Sync[Sync Service]
    Auth --> Sync
    Sync -->|On-Device Encrypted Payloads| Cloud[Cloud Firestore]
```

---

## 🔒 Security & Data Encryption (How it Works)

Security is the cornerstone of INVO Pocket. The application implements two distinct layers of encryption to ensure that the user's financial details, client lists, and pricing remain strictly confidential.

### 1. Local Database Security (SQLCipher AES-256)
Instead of a standard, open-text SQLite database, INVO Pocket employs **SQLCipher** to fully encrypt the database on the device's storage.
* **Hardware-Backed Key Generation**: When the app starts, it generates or retrieves a unique encryption key using the device's secure hardware enclave (Android Keystore / iOS Keychain) via the `SecureStorageService`.
* **Full Database Encryption**: Every single row, column, index, and query in the SQLite database (`quotebook_secure.db`) is encrypted using **AES-256**. If the device is rooted or the storage card is stolen, the raw database files cannot be read or decrypted.

### 2. Cloud Sync Security (Zero-Knowledge On-Device Encryption)
When a user backs up their data to the cloud (Google Cloud Firestore), the data is **never** sent in plain text.
* **Key Derivation Function**: The application derives a unique 32-byte AES encryption key on the device. This key is derived from the user's authenticated Firebase `uid` combined with a cryptographically secure salt, hashed via **SHA-256**.
* **On-Device AES-CBC Encryption**: Before transmitting any data over the network, the local sync payload is serialized into JSON and encrypted on-device using **AES-CBC**.
* **Zero-Knowledge Storage**: The cloud database only stores the resulting encrypted Base64 strings. Neither the hosting provider, database administrators, nor any external party can read your data. The cloud only holds secure blobs that can only be decrypted back on your logged-in device.
* **Document Security**: Firestore document keys are bound to the user's authenticated email, secured by strict Firestore Security Rules.

### 3. Application Access (Biometric App Lock)
* Integrated with the native **Local Auth** APIs, the app can request a fingerprint or facial recognition check (Biometric Authentication) before allowing entry to the dashboard, preventing unauthorized physical access to the device.

---

## 💼 Core Features & Functionality

### 1. Invoices & Quotations Management
* **Drafting and Tracking**: Create professional business invoices and quotations dynamically.
* **Linked Workflows**: Seamlessly turn quotations into formal invoices in one tap.
* **Line Items & Indian Tax Compliance (GST)**:
  * Full integration of **HSN/SAC Codes** for individual line items.
  * Native calculation toggles for **CGST**, **SGST**, and **IGST** depending on whether the sale is intra-state or inter-state.
  * Sequential numbering of items, ignoring decorative classification rows.

### 2. Live GST Reports & Exports
* **Live Calculation Dashboard**: The app aggregates invoice totals in real-time, calculating exact Taxable Values, CGST, SGST, IGST, and Total Taxes for any selected month.
* **Clean Folder Organization**: When exporting the GST Report to Excel, the app:
  * Creates a dedicated `/Documents/Invopocket/GST/` directory in the public device storage.
  * Formats files clean of random timestamps, saving them by name (e.g., `GST_Report_June_2026.xlsx`).
* **Multi-Sheet Excel Structure**: The exported spreadsheet divides data logically into an overall **Invoices** list and a comprehensive **Line Items** breakdown sheet.

### 3. Dynamic PDF Generation with UPI QR Integration
* **Unicode Currency Formatting**: Renders custom Google Fonts (like Roboto) dynamically inside the PDF engine to correctly print international currency symbols (₹, $, etc.) without layout breakage or missing glyphs.
* **Dynamic UPI QR Code**: If a UPI ID is configured in the business settings, the PDF generator compiles a payment link (`upi://pay?pa=...&am=...`) and draws a dynamic QR code onto the invoice. Clients scanning the PDF printed sheet or screen with any payment app (GPay, PhonePe, Paytm) are immediately prompted to pay the exact invoice amount to your configured account.

### 4. Client & Payment Registries
* **Client Portfolio**: Tracks client records, phone numbers, billing addresses, and notes.
* **Soft Delete Mechanism**: Invoices, quotations, and clients use a soft-delete field (`deletedAt`). Items go into a "Recently Deleted" bin, allowing full recovery or permanent deletion.
* **Payment Logs**: Record partial or full payments (via Cash, Card, UPI, etc.) against open invoices, feeding the **Pending Payments Dashboard** to track outstanding accounts receivable.

### 5. Profile Portability via Transfer QR
* Tapping profile transfer generates a custom QR code containing your serialized profile JSON (prefixed with `INVOPOCKET_PROFILE:`). Scanning this QR on another device instantly sets up your business profile, bank accounts, logo configurations, and terms.

---

## 🛠️ Data Storage Structure (Local File System)

When INVO Pocket exports files, it respects scoped storage limits and organizes files in the public user space for easy file explorer sharing:

* **Documents Folder**: `/storage/emulated/0/Documents/Invopocket/` (Contains generated PDF invoices and quotations).
* **GST Folder**: `/storage/emulated/0/Documents/Invopocket/GST/` (Contains monthly GST Excel exports).
* **App Sandbox**: Encrypted SQLite DB, cached logos, and digital signature vectors are stored inside isolated app-specific directories (`path_provider`), secured by sandboxing privileges.
