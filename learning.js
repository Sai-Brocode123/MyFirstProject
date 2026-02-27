// import { useState, useEffect } from 'react';

// const DarkModeExample = () => {
//   const [darkMode, setDarkMode] = useState(() => {
//     // Check localStorage for saved preference
//     const saved = localStorage.getItem('darkMode');
//     if (saved !== null) return JSON.parse(saved);
    
//     // Fall back to system preference
//     return window.matchMedia('(prefers-color-scheme: dark)').matches;
//   });

//   // Apply theme changes
//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.setAttribute('data-theme', 'dark');
//     } else {
//       document.documentElement.setAttribute('data-theme', 'light');
//     }
//     localStorage.setItem('darkMode', JSON.stringify(darkMode));
//   }, [darkMode]);

//   // Listen for system preference changes
//   useEffect(() => {
//     const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
//     const handleChange = (e) => {
//       setDarkMode(e.matches);
//     };
//     mediaQuery.addEventListener('change', handleChange);
//     return () => mediaQuery.removeEventListener('change', handleChange);
//   }, []);

//   return (
//     <div className="container">
//       <button 
//         onClick={() => setDarkMode(!darkMode)} 
//         className="toggle-btn"
//         aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
//       >
//         {darkMode ? (
//           <>
//             <span className="icon">🌙</span>
//             <span>Light Mode</span>
//           </>
//         ) : (
//           <>
//             <span className="icon">☀️</span>
//             <span>Dark Mode</span>
//           </>
//         )}
//       </button>

//       <div className="card">
//         <h1>Dark Mode in React</h1>
//         <p>This component demonstrates a complete dark mode implementation in React with:</p>
//         <ul>
//           <li>Toggle button with icons</li>
//           <li>System preference detection</li>
//           <li>Local storage persistence</li>
//           <li>Smooth transitions</li>
//         </ul>
        
//         <img 
//           src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
//           alt="Technology" 
//           className="example-image"
//         />
        
//         <h2>How it works:</h2>
//         <p>The theme state is managed with React's useState hook. The useEffect hook applies the theme class to the document element and saves the preference to localStorage.</p>
//       </div>

//       <style jsx>{`
//         :root {
//           --bg-color: #ffffff;
//           --text-color: #333333;
//           --card-bg: #f5f5f5;
//           --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//         }

//         [data-theme="dark"] {
//           --bg-color: #121212;
//           --text-color: #f1f1f1;
//           --card-bg: #1e1e1e;
//           --shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
//         }

//         .container {
//           font-family: Arial, sans-serif;
//           background-color: var(--bg-color);
//           color: var(--text-color);
//           transition: background-color 0.3s ease, color 0.3s ease;
//           margin: 0;
//           padding: 20px;
//           min-height: 100vh;
//         }

//         .toggle-btn {
//           background: var(--card-bg);
//           border: none;
//           padding: 10px 15px;
//           border-radius: 20px;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           font-weight: bold;
//           color: var(--text-color);
//           box-shadow: var(--shadow);
//           transition: all 0.3s ease;
//         }

//         .card {
//           background: var(--card-bg);
//           border-radius: 10px;
//           padding: 20px;
//           margin: 20px 0;
//           box-shadow: var(--shadow);
//           transition: all 0.3s ease;
//         }

//         .example-image {
//           width: 100%;
//           border-radius: 8px;
//           margin-top: 15px;
//         }

//         .icon {
//           font-size: 1.2rem;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DarkModeExample;