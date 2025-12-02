# Dr. Pratibha - Elite Gynecology Clinic Website

A premium, fully animated, and responsive single-page web application designed for Dr. Pratibha, a leading Gynecologist in Al-Salmiya, Kuwait. The website reflects a luxury medical aesthetic with Kuwait-inspired design elements, smooth animations, and a patient-centric user experience.

## 🌟 Features

*   **Premium Aesthetic:** Designed with a "Kuwait Luxury" theme using soft gold accents, teal/mint medical tones, and subtle Arabic geometric patterns.
*   **Animated UI:** Smooth scroll animations, parallax effects, floating cards, and micro-interactions powered by `framer-motion`.
*   **Responsive Design:** Fully mobile-first layout that adapts seamlessly to all screen sizes.
*   **Interactive Components:**
    *   **Hero Section:** Features a confident doctor profile with majestic typography and trust indicators.
    *   **Services:** 3D tilt cards showcasing medical services.
    *   **Reviews:** A masonry-style testimonial grid with a dark premium theme and glassmorphism effects.
    *   **FAQ:** An elegant, editorial-style accordion layout with smooth expansion logic.
    *   **Map & Location:** A custom-styled Google Maps integration with interactive overlays.
    *   **Appointment Booking:** A clean, user-friendly form with validation and success states.
*   **Localization Ready:** Built with support for future Arabic translation in mind (RTL ready fonts).

## 🛠 Tech Stack

*   **Framework:** React 18+ (Vite)
*   **Styling:** Tailwind CSS (Custom config for Teal/Gold palettes)
*   **Animations:** Framer Motion (`framer-motion`)
*   **Icons:** Lucide React (`lucide-react`)
*   **Fonts:**
    *   *Playfair Display* (Headings/Display)
    *   *Inter* (Body text)
    *   *Tajawal* (Arabic support)

## 📂 Project Structure

```
├── components/          # Reusable UI Components
│   ├── About.tsx        # Doctor's bio and experience
│   ├── AppointmentForm.tsx # Booking form logic
│   ├── FAQ.tsx          # Accordion style FAQ section
│   ├── Footer.tsx       # Site footer
│   ├── GeometricPattern.tsx # Background SVG pattern
│   ├── Header.tsx       # Sticky navigation bar
│   ├── Hero.tsx         # Main landing area
│   ├── Location.tsx     # Map and contact info
│   ├── Reviews.tsx      # Patient testimonials
│   └── Services.tsx     # Medical services grid
├── types.ts             # TypeScript interfaces
├── App.tsx              # Main application layout
├── index.html           # Entry HTML
└── index.tsx            # React entry point
```

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/dr-pratibha-clinic.git
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
4.  **Build for production:**
    ```bash
    npm run build
    ```

## 🎨 Design Philosophy

The design focuses on **Trust, Elegance, and Care**.
*   **Trust:** High-quality imagery, verified badges, and transparent reviews.
*   **Elegance:** Serif typography, gold gradients, and plenty of whitespace.
*   **Care:** Soft colors, easy navigation, and reassuring micro-copy.

## 📄 License

This project is proprietary software custom-built for Dr. Pratibha's clinic.
