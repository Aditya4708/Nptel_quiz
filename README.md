# NPTEL Exam Prep - Quiz Application

A modern, animated React-based web application for NPTEL exam preparation featuring multiple courses with week-by-week MCQs and correct answers.

## 📋 Project Overview

**NPTEL Exam Prep** is an interactive quiz platform built with React and Vite that helps students prepare for NPTEL (National Programme on Technology Enhanced Learning) exams. The application provides comprehensive multiple-choice question sets organized by week for four different courses.

### Courses Included

1. **AI for Management** (12 weeks)
   - Color: Purple (#a78bfa)
   - Focus: Artificial Intelligence concepts for business management

2. **Business Intelligence & Analytics** (12 weeks)
   - Color: Green (#34d399)
   - Focus: Data mining, analytics, customer analysis, and business insights

3. **Computer Networks & Internet Protocols** (11 weeks)
   - Color: Blue (#60a5fa)
   - Focus: Network fundamentals and protocols

4. **Patent Law & Intellectual Property** (12 weeks)
   - Color: Orange (#fb923c)
   - Focus: IP and patent law concepts

## 🚀 Features

### Frontend (React + Vite)
- **Beautiful UI**: Aurora background effects with smooth animations
- **Course Selection**: Browse all courses with progress tracking
- **Week Selector**: View available weeks with question counts
- **Quiz Display**: Clean, readable format with:
  - Question text
  - Multiple choice options (A-E)
  - Correct answer highlighted
  - Question numbering and counters

### Data Management
- Modular data structure: Each course has its own JS file
- Questions organized by week numbers
- Structured format: `{ q, opts, answer }` for each question
- Easy to extend and update

### Animations & Interactions
- Framer Motion animations for:
  - Page transitions
  - Card hover effects
  - Course selection flows
- Responsive scaling and smooth state transitions

## 📁 Project Structure

```
Nptel_quiz/
├── src/
│   ├── App.jsx              # Main app component with routing logic
│   ├── index.css            # Global styles with Aurora effects
│   ├── main.jsx             # React entry point
│   └── data/
│       ├── index.js         # Course configuration and exports
│       ├── ai.js            # AI Management questions (Weeks 1-12)
│       ├── bi.js            # Business Intelligence questions (Weeks 1-12)
│       ├── cnip.js          # Computer Networks questions (Weeks 1-11)
│       └── patent.js        # Patent Law questions (Weeks 1-12)
├── pdf_output/              # Extracted text from PDFs
│   ├── ai/                  # AI course text & page images
│   ├── bi/                  # BI course text & page images
│   ├── cnip/                # CNIP course text & page images
│   └── patent/              # Patent course text & page images
├── pdf_pages/               # PDF pages as PNG images
├── index.html               # HTML entry point
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠️ Technology Stack

### Frontend
- **React**: ^18.3.1 - UI library
- **Vite**: ^5.4.1 - Build tool and dev server
- **Framer Motion**: ^11.0.0 - Animation library
- **Lucide React**: ^0.383.0 - Icon library

### Build & Development
- **@vitejs/plugin-react**: ^4.3.1 - React plugin for Vite
- **@types/react**: ^18.3.1 - TypeScript types

## 📊 Data Format

Each question follows this structure:

```javascript
{
  q: "Question text here",
  opts: [
    "Option A",
    "Option B",
    "Option C",
    "Option D",
    "Option E (optional)"
  ],
  answer: "a" // or "b", "c", "d", "e"
}
```

Questions are organized by week:

```javascript
export const courseData = {
  1: [question1, question2, ...],
  2: [question1, question2, ...],
  // ... up to weeks 11 or 12
}
```

## 🎨 Styling

### Color Scheme
- **Dark Theme**: #0f0f1a background with #e8e8f0 text
- **Aurora Effects**: Animated gradient overlays
- **Course Colors**: Unique color for each course (used for highlights and progress bars)

### Typography
- **Font Stack**: DM Sans (body), Syne (headings)
- **Google Fonts**: Imported from googleapis.com

## 🔧 Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 📝 Python PDF Extraction Scripts

### `extract_pdf.py`
Extracts a single PDF into 2x resolution PNG images for archival.

### `extract_all_pdfs.py`
Batch converts multiple PDFs (BI, CNIP, Patent) into 2x resolution PNG pages.

### `extract_all_three.py`
Comprehensive extraction script that:
- Extracts full text from PDFs
- Saves page numbers and content
- Creates 2x resolution PNG images for each page
- Organizes output by course

**Usage**:
```bash
python extract_all_three.py
```

Requires: `PyMuPDF (fitz)` library

## 📚 Content Coverage

### Business Intelligence (12 weeks)
- **Week 1**: Data mining, two-sided markets, unstructured data, knowledge discovery
- **Week 2**: Data warehouse architecture, snowflake schema, data lakes vs warehouses
- **Week 3**: SQL commands, normalization, OLAP operations, data cubes
- **Week 4**: Customer lifecycle metrics (churn, CLV, survival analysis)
- **Week 5**: Regression, data quality, multicollinearity, bias-variance tradeoff
- **Week 6**: Classification, ROC curves, precision, recall metrics
- **Week 7**: Decision trees, pruning, Gini index, entropy
- **Week 8**: Tree splitting, hyperparameters, random forests

### AI for Management (12+ weeks)
- AI types (ANI, AGI, ASI)
- AI winter and evolutionary periods
- Porter's generic strategies
- Business models and platforms
- Network effects and unicorn companies

### Computer Networks & Internet Protocols (11+ weeks)
- Network fundamentals
- Protocol architecture
- Data transmission
- Network security

### Patent Law & Intellectual Property (12+ weeks)
- Patent fundamentals
- IP protection strategies
- Legal frameworks
- Licensing and enforcement

## 🎯 Usage

1. **Start the application**:
   ```bash
   npm run dev
   ```

2. **Select a course** from the dashboard

3. **Choose a week** with available questions

4. **Review questions** with answers highlighted

5. **Track progress** via completion indicators

## 📊 Progress Tracking

- Each course shows overall completion percentage
- Week buttons display question counts
- Disabled weeks (without data) show as grayed out
- Real-time progress updates

## 🔄 Data Updates

To add or update questions:

1. Edit the respective course file in `src/data/`
2. Add/modify questions in the week's array
3. Save the file
4. Changes reflect automatically in development mode
5. Rebuild for production with `npm run build`

## 🚀 Deployment

Build the project for production:

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [NPTEL Platform](https://nptel.ac.in)

## 🎓 Course Notes

Each course is designed to provide:
- Comprehensive exam coverage
- Real-world application examples
- Practice with immediate feedback
- Week-by-week structured learning

## 📝 Version History

- **v1.0.0** - Initial release with 4 courses and multi-week support
- Covers 12 weeks of AI Management, BI, and Patent Law
- Covers 11 weeks of Computer Networks

## ✨ Future Enhancements

- User authentication and progress saving
- Timed mock tests
- Performance analytics
- Search functionality
- Custom question filters
- Community contributions
- Mobile app version

## 📄 License

Educational use for NPTEL exam preparation.

## 👨‍💻 Development

To contribute or modify:

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Edit course data in `src/data/`
4. Update UI in `src/App.jsx` and `src/index.css`
5. Test changes locally
6. Build for production: `npm run build`

---

**Last Updated**: April 2026

For questions or contributions, please refer to the course material PDFs in the `pdf_output/` directory.
