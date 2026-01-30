# Implement view transactions list and invoice with download pdf, view details

## Transactions list

- Users can export transactions list into .xlsx
- Users can filter by email, order reference

### Payment management

### Table

- Columns: order ref, date, contact, application items, status, payment, invoice

- P/s:
  - payment columns should show: price, type charge (credit card, ...)
  - status: paid, failed (reason icon)
  - invoice: show link url (redirect to invoice page) and status.

## Invoice view

- User can detail invoice and download invoice pdf

### Information view

- Invoice status
- Price
- View detail button
- Invoice number
- Payment date
- Payment method
- Download button

### Sheet details

- Title Paid with date
- Summary
  - To email
  - From
  - Invoice: # number
  - Memo
- Items
  - Date
  - Name
  - Quantity
  - Price
- Total due
- Amount paid
- Amount remaining
