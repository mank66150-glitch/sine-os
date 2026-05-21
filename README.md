# Sine OS - A Modern Operating System Interface

## Overview

Sine OS is a sleek, Windows 11-inspired operating system interface built with HTML, CSS, and JavaScript. It features a modern black theme with a glass-morphism design aesthetic.

## Features

### 🔐 Authentication System
- **Login Page**: Secure login with username and password
- **Account Creation**: Create new accounts with password confirmation
- **Remember Me**: Option to save username for quick login
- **Local Storage**: Passwords saved securely in browser localStorage

### 💻 Desktop Environment
- **Modern Taskbar**: Quick access to applications and system information
- **Start Menu**: Windows 11-style start menu with app shortcuts
- **Desktop Icons**: Double-click to launch applications
- **System Clock**: Real-time clock display in taskbar
- **Settings Panel**: Access user information and system settings

### 📱 Built-in Applications

#### Browser
- Navigate to any website
- Address bar with auto-https support
- Back, Forward, and Refresh navigation controls

#### Notepad
- Simple text editor
- Save notes as .txt files
- Clear all text functionality

#### Camera
- Access your device's camera
- Take photos and save as PNG
- Start/Stop camera controls

#### File Explorer
- Upload and store files
- Download stored files
- Delete unwanted files
- File browser with sidebar navigation

### 🎨 Design Features
- **Black Theme**: Modern dark interface for reduced eye strain
- **Glass-morphism**: Frosted glass effect on windows and menus
- **Smooth Animations**: Fluid transitions and visual effects
- **Responsive Design**: Adapts to different screen sizes
- **Draggable Windows**: Move windows around the desktop
- **Window Controls**: Minimize, maximize, and close windows

## File Structure

```
sine-os/
├── index.html       # Login page
├── desktop.html     # Main desktop interface
├── styles.css       # All styling (400+ lines)
├── auth.js          # Authentication logic
├── app.js           # Application logic and window management
└── README.md        # Documentation
```

## How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Create a new account or use a demo account
3. Log in to access the desktop

### Creating an Account
1. Click "Create a new account" on the login page
2. Enter your desired username and password
3. Confirm your password
4. Click "Create Account"

### Using Applications
- **Click** the Start button to see all apps
- **Double-click** desktop icons to launch apps
- **Click** taskbar icons for quick access
- **Drag** windows by their header to move them
- **Use** window controls to minimize/maximize/close

### File Management
1. Open File Explorer from the taskbar
2. Click "Upload File" to add files
3. Download files by clicking the Download button
4. Delete files by clicking the Delete button

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and flexbox
- **Vanilla JavaScript**: No frameworks, pure JS
- **LocalStorage API**: For persistent data storage
- **Canvas API**: For camera photo capture
- **MediaDevices API**: For camera access
- **File API**: For file upload/download functionality

### Browser Compatibility
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)

### Data Storage
All data is stored in the browser's localStorage:
- User accounts: `sineosusers`
- Uploaded files: `sineosfiles`
- Last logged-in user: `lastUser`
- Current user: `currentUser`

## Security Note

This is a demonstration project. For production use:
- Implement server-side authentication
- Use proper password hashing (bcrypt, argon2)
- Implement HTTPS
- Never store sensitive data in localStorage
- Use secure session management

## Future Enhancements

- [ ] Multiple user profiles
- [ ] Customizable themes
- [ ] Widget support
- [ ] System sounds
- [ ] Network connectivity simulation
- [ ] Email client
- [ ] Calculator app
- [ ] Settings customization
- [ ] Dark/Light theme toggle
- [ ] System notifications

## License

Free to use and modify for personal and educational purposes.

## Credits

Designed and developed as a modern OS interface concept inspired by Windows 11.

---

**Enjoy your Sine OS experience!** 🚀