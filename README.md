# DatKham – Đặt khám bệnh viện toàn quốc

A Vietnamese hospital appointment aggregator platform. Patients can search hospitals, view details, and navigate directly to official booking pages.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Navigate to the project folder
cd datkham

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
datkham/
├── components/
│   ├── Header.js          # Sticky navigation header
│   ├── Footer.js          # Site footer
│   ├── HospitalCard.js    # Hospital card (grid item)
│   └── SearchBar.js       # Reusable search input
├── data/
│   └── hospitals.json     # Hospital data (add more here!)
├── pages/
│   ├── _app.js            # App wrapper
│   ├── index.js           # Homepage with search + hero
│   ├── hospitals.js       # Full hospital listing + filters
│   ├── hospital/
│   │   └── [id].js        # Hospital detail page
│   └── 404.js             # Custom 404
├── styles/
│   └── globals.css        # Tailwind + custom styles
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## ➕ Adding Hospitals

Edit `data/hospitals.json`. Each hospital follows this schema:

```json
{
  "id": "unique-slug",           // URL slug (no spaces)
  "name": "Tên bệnh viện",
  "city": "Thành phố",
  "address": "Địa chỉ đầy đủ",
  "description": "Mô tả ngắn",
  "specialties": ["Chuyên khoa 1", "Chuyên khoa 2"],
  "booking_link": "https://...", // Official booking URL
  "type": "Công lập",            // "Công lập" | "Tư nhân" | "Quân đội"
  "beds": 1000                   // Number of beds (optional)
}
```

---

## 🏗️ Build for Production

```bash
npm run build
npm start
```

---

## 📌 Pages

| Route               | Description                  |
|---------------------|------------------------------|
| `/`                 | Homepage – hero + search     |
| `/hospitals`        | Full list with filters        |
| `/hospital/[id]`    | Hospital detail + booking CTA |

---

## 🎨 Design

- **Colors**: Teal + Sky (medical, clean)
- **Font**: Be Vietnam Pro (Google Fonts)
- **Mobile-first** responsive layout
- Smooth CSS animations on card load

---

## 📦 Tech Stack

- **Next.js 14** (Pages Router)
- **React 18**
- **Tailwind CSS 3**
- **Static JSON** data (no database needed for MVP)
