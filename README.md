# 🎉 Birthday Surprise

A beautiful, interactive React application to celebrate birthdays in a fun and memorable way!

## ✨ Features

- 🔐 **Login Page** - Personalized entry with secret code verification
- 👋 **Welcome Page** - Animated greeting with typewriter effect
- 🎮 **Funny Tasks** - Three engaging challenges to unlock the birthday wish
- 🖼️ **Memories Gallery** - Beautiful timeline of special moments
- 🎊 **Final Birthday Wish** - Confetti animations and heartfelt message
- 📱 **Fully Responsive** - Works perfectly on all devices
- ✨ **Smooth Animations** - Built with Framer Motion

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Birthday Wish"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and go to `http://localhost:5173`

## 🎮 How to Use

1. **Login** - Enter your name and the secret code: `birthday`
2. **Welcome** - Get personalized greeting
3. **Complete Tasks** - Solve three fun challenges:
   - Answer a funny question
   - Click the heart challenge
   - Guess the birth year
4. **View Memories** - Browse through special moments
5. **Final Wish** - See the birthday message with confetti!

## 📁 Project Structure

```
src/
├── components/
│   ├── Login.jsx
│   ├── Login.css
│   ├── Welcome.jsx
│   ├── Welcome.css
│   ├── Tasks.jsx
│   ├── Tasks.css
│   ├── Memories.jsx
│   ├── Memories.css
│   ├── FinalWish.jsx
│   └── FinalWish.css
├── App.jsx
├── App.css
├── main.jsx
├── index.css
└── assets/
```

## 🛠️ Technologies Used

- **React** - UI library
- **React Router** - Navigation
- **Framer Motion** - Animations
- **React Confetti** - Confetti effects
- **Vite** - Build tool

## 🎨 Design Features

- Pastel color gradient background
- Rounded cards and buttons
- Cute emojis throughout
- Smooth page transitions
- Mobile-first responsive design
- Hover and tap animations

## 🎯 Customization

### Change the Secret Code

Edit `src/components/Login.jsx`:
```javascript
const correctCode = 'birthday' // Change this
```

### Customize Birthday Message

Edit `src/components/FinalWish.jsx`:
```javascript
const fullMessage = `Your custom message here...`
```

### Modify Memories

Edit `src/components/Memories.jsx` to add custom memories with different emojis, dates, and captions.

### Adjust Task Content

Edit `src/components/Tasks.jsx` to create different challenges and questions.

## 📦 Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 🎁 Bonus Features

- Confetti animation on final page
- Typewriter effect for messages
- Floating hearts and emojis
- Smooth page transitions
- Interactive click challenges
- Memory modal popups

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 💝 License

This project is open source and available for personal use.

## 🙌 Contributing

Feel free to fork and customize this project for your own birthday celebrations!

---

**Made with ❤️ for celebrating special people** 🎂✨
