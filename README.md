# LC Traker — Cloud LC Costing, AIT & Ledger System

A single-page web application for managing Letter of Credit (LC) imports, Landed Costing (In-House & Out-House, Flat & Split Rate), Cargo Quantity Calculator, AIT Tax Year Statements, Ledger, Members & Pending Approvals, and LC Lifecycle Reminders.

## Features
1. **Search**: Search by LC Number, B/E Number, Party, or Bank with full LC record preview and 3-Page Print / Bill Mode.
2. **Input**: Complete LC data entry (3 Invoice Numbers, ETA, ETD, Total Container, Total Pallets, Shipping Line, BL Number, Item-wise Size & QTY.MT, and LC-wise PDF storage).
3. **Costing**: 4 accurate calculators (In-House Flat/Split & Out-House Flat/Split) + Custom Size + Glassine (17 GSM) template + Cargo Quantity Calculator (80–180 GSM Ream, others PKT).
4. **AIT**: Tax Year-wise (July–June) AIT Amount Statement (A4 Portrait) & AIT Costing Report (A4 Landscape).
5. **Ledger**: Party-wise debit/credit tracking.
6. **Members**: Admin (`sifatz051`) can create Member accounts; Member LC entries go to Pending Applications for Admin approval.
7. **Reminders**: Automatic alerts for Bank Document Release (1 day before ETA), Costing due (within 2 weeks of ETA), and Customised Reminders.

## Deploy to GitHub Pages
1. Upload all files in this `Main` folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**, choose `main` branch and `/ (root)` folder, then click **Save**.
4. Your app will be live at `https://<username>.github.io/<repo-name>/`.

## Deploy to Vercel or Netlify
- **Vercel**: Import the GitHub repository; `vercel.json` is already configured.
- **Netlify**: Drag & drop the `Main` folder or connect the GitHub repo; `netlify.toml` is already configured.
