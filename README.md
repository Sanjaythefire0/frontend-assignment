# Quiz Application - Test Your Knowledge

A modern, interactive quiz application built with React, TypeScript, and Tailwind CSS. Features a pixel-perfect UI design with smooth animations, progress tracking, and an engaging user experience.

## 🎨 Features

- **Interactive Quiz Interface**: Multi-step quiz with smooth navigation
- **Progress Tracking**: Visual progress bar showing current question position
- **Answer Selection**: Click to select answers with visual feedback
- **Navigation Controls**: Previous/Next buttons with hover effects
- **Final Score Display**: Beautiful results screen with percentage score
- **Animated Elements**: 
  - Cat paw sticker with "Best of Luck!" message on the first question
  - Smooth page transitions using Framer Motion
  - Hover effects on interactive elements
- **Responsive Design**: Optimized for desktop viewing (1200-1280px width)
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and ARIA labels

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions
- **Vite** - Fast build tool and dev server

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Setup Steps

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## 🚀 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run TypeScript type checking and build validation

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FinalScore.tsx   # Results screen component
│   ├── Header.tsx       # Quiz title and subtitle
│   ├── NavigationButtons.tsx  # Prev/Next/Submit buttons
│   ├── OptionButton.tsx  # Answer option buttons
│   ├── ProgressBar.tsx  # Question progress indicator
│   └── QuestionCard.tsx # Question display card
├── data/
│   └── questions.ts     # Quiz questions and answers data
├── pages/
│   ├── QuizPage.tsx     # Main quiz interface
│   └── ResultPage.tsx  # Final score display
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports

public/
└── paw.gif             # Animated cat paw sticker
```

## 🎯 Usage

1. **Start the Quiz**: The quiz begins automatically when you load the page
2. **Answer Questions**: Click on any option to select your answer
3. **Navigate**: Use the Previous/Next buttons to move between questions
4. **Submit**: On the last question, click "Submit" to see your results
5. **Restart**: Click "Start Again" on the results page to retake the quiz

## 🎨 Design Features

- **Color Scheme**: 
  - Primary: Deep navy blue (`#1F4C6B`)
  - Background: Soft blue gradient
  - Accents: Light blue (`#E5F6FF`) for question cards
  - Pastel pink for decorative elements

- **Typography**:
  - Headings: DM Serif Display (elegant serif font)
  - Body: Inter (clean sans-serif font)

- **Animations**:
  - Smooth page transitions
  - Hover effects on buttons
  - Entrance animations for decorative elements
  - Progress bar updates

## 📝 Customization

### Adding Questions

Edit `src/data/questions.ts` to add or modify quiz questions:

```typescript
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Your question here?",
    options: ["Option 1", "Option 2", "Option 3"],
    correctIndex: 0
  },
  // Add more questions...
];
```

### Styling

The project uses Tailwind CSS with custom configuration in `tailwind.config.js`. You can modify:
- Colors in the `theme.extend.colors` section
- Font families in `theme.extend.fontFamily`
- Border radius and shadows in the theme configuration

## ♿ Accessibility

This project follows WCAG 2.1 AA accessibility guidelines:
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## 📄 License

This project is private and intended for educational/personal use.

## 👨‍💻 Development

Built with modern React best practices:
- Functional components with hooks
- TypeScript for type safety
- Component-based architecture
- Reusable UI components
- Smooth animations with Framer Motion

## 🐛 Troubleshooting

**Issue**: Dependencies not installing
- **Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Issue**: Port already in use
- **Solution**: Vite will automatically try the next available port, or specify a different port in `vite.config.ts`

**Issue**: Styles not loading
- **Solution**: Ensure Tailwind CSS is properly configured in `tailwind.config.js` and `postcss.config.js`

---

**Enjoy testing your knowledge! 🎓**

