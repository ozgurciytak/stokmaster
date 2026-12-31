# App Store Connect — Review Reply & Notes (StockMaster)

Bundle ID: `com.ozgurciytak.stokmaster`
Expo Project: https://expo.dev/accounts/ozgurciytak07/projects/stockmaster

Copy and paste the text below into **both**:
1. **App Store Connect → App Review Reply**
2. **App Store Connect → App Review Information → Notes**

Before submitting, replace `[ATTACH VIDEO OR INSERT LINK]` with your physical iPhone screen recording link/attachment, and verify the demo login credentials are active in your Supabase database.

---

```text
Hello App Review Team,

Thank you for your review and feedback. Please find the requested information for StockMaster (com.ozgurciytak.stokmaster) below:

1. Physical Device Screen Recording
- Screen recording captured on a physical iPhone running the latest iOS: [ATTACH VIDEO OR INSERT LINK]
- The recording begins from launching the app and demonstrates:
  - Login screen and Company Registration flow ("Şirket Kaydı Oluştur").
  - Owner Dashboard: total stock, critical stock alerts, and unit overview.
  - Units ("Birimler"): creating and managing warehouse/branch units and assigning managers.
  - Stocks ("Stoklar"): adding products, filtering, adjusting stock in/out, and deleting products.
  - Personnel ("Personel"): managing staff accounts.
  - Reports ("Raporlar"): visual charts and PDF report export/sharing.
  - Account ("Hesabım"): password update, notification settings, support tickets, subscription status, logout, and permanent Account Deletion ("Hesabımı Sil") with confirmation dialog.

2. App Purpose and Target Audience
- Purpose: StockMaster is a multi-branch inventory, warehouse unit, and personnel management app for small and medium-sized businesses (SMBs).
- Problem it solves: Helps business owners, unit managers, and warehouse staff track real-time stock quantities, record stock in/out movements, receive critical low-stock alerts, and export PDF inventory reports from their mobile devices.
- Target audience: SMB owners, warehouse managers, store supervisors, and inventory personnel.

3. Setup and Access Instructions
- No sample files are required.
- Demo Account (Owner):
  - Email: ozgur@test.com
  - Password: 123
- [If testing a different active company/personnel account in Supabase, add its credentials here.]
- New users can also register a company account directly via "Şirket Kaydı Oluştur" on the login screen and permanently delete their account at any time via "Hesabım" → "Hesabımı Sil".

4. External Services, Tools, and Platforms
- Supabase (https://supabase.com): Cloud database backend storing companies, units, personnel, products, stock movements, notifications, and support tickets.
- Expo / React Native (EAS Build): Mobile application framework and build pipeline.
- Local on-device storage: AsyncStorage & expo-sqlite for local caching and offline resilience.
- PDF export & sharing: expo-print and expo-sharing for generating and sharing inventory reports.
- AI services: None.
- User-generated public/social content: None (all inventory data is strictly scoped to the user's own company; there is no public feed, discovery, or cross-company social interaction).

5. Regional Differences
- The app functions consistently across all regions with no region-locked features or content differences.
- The current UI language is Turkish.

6. Regulated Industry / Protected Third-Party Material
- StockMaster is a general-purpose inventory management tool and does not operate in a regulated industry (no financial, medical, legal, or government services).
- No protected third-party trademarks or copyrighted media are used.

7. In-App Purchases
- In-App Purchases (StoreKit) are NOT implemented in this iOS build.
- On iOS, the Subscription Status screen displays the company's current plan and expiry date only, with no external payment links, bank transfer/IBAN instructions, or third-party checkout flows.

Thank you for your time and assistance. Please let us know if you need anything else.

Best regards,
StockMaster Team
```
