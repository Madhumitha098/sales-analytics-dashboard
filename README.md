# 🧩 Real-Time Sales Analytics Dashboard – OWL Component (GW Products Assessment)

This project is a front-end simulation of a real-time sales analytics dashboard built using Odoo’s OWL (Odoo Web Library) component structure. It is designed as part of the assessment for the **Odoo Front-End + OWL/Dashboard Specialist** position at GW Products.

## 📌 Objective

To design a modular, offline-capable, real-time dashboard component that:
- Embeds into the Sale Order List view
- Displays **Revenue vs. COGS per Product Category**
- Updates automatically when orders are confirmed or delivered
- Supports **drag-and-drop** customization of KPI widgets
- Works offline using **IndexedDB or localStorage**

## 🧱 Architecture Overview

- **Dashboard Component**: Root OWL component rendering KPI widgets.
- **KPIWidget**: Child component showing revenue, cost, and margin.
- **SalesDataService**: Fetches and processes live sales data.
- **OfflineCacheService**: Provides fallback and local persistence.

## 🧠 Features

- Lightweight OWL-style component architecture (simulated in JS)
- Data abstraction using a service layer
- Modular folder structure for reusability
- Offline support using localStorage (mocked)
- Basic drag-and-drop layout preservation (described in approach)

## 📂 Project Structure

## 🛠️ Tech Simulated

- JavaScript (ES6)
- OWL Component Pattern (Simulated)
- HTML5 / CSS3
- LocalStorage (as IndexedDB fallback)

## 🚀 Notes

This is a functional **mock/simulation**, not a full Odoo module. It is meant to demonstrate **design thinking**, **UI architecture**, and **real-world tradeoffs** in a time-limited challenge setting.

## 📬 Contact

**Madhumitha Bascarane**  
Sunnyvale, CA, USA  
📧 mbascarane20@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/madhumitha-bascarane)