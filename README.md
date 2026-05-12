# Password Generator

A simple, elegant web application for generating secure random passwords. Built with vanilla HTML, CSS, and JavaScript as part of the Scrimba curriculum.

## Features

- **Random Password Generation**: Generate two random passwords simultaneously with a single click
- **Customizable Length**: Set password length between 8 and 20 characters
- **Comprehensive Character Set**: Includes uppercase letters, lowercase letters, numbers, and special characters
- **Clean UI**: Modern dark theme with green accents for better visibility

## Project Structure

```
password-generator/
├── index.html      # Main HTML structure
├── index.css       # Styling and layout
├── index.js        # Password generation logic
└── README.md       # This file
```

## How to Use

1. Open `index.html` in a web browser
2. (Optional) Adjust the password length using the input field (8-20 characters, default is 15)
3. Click the "Generate passwords" button to create two random passwords
4. The generated passwords will appear in the boxes below the button

## Technical Details

### HTML (`index.html`)
- Single-page structure with input field for password length
- Two output areas for displaying generated passwords
- Button to trigger password generation

### JavaScript (`index.js`)
- **Character Set**: Includes A-Z, a-z, 0-9, and special characters (~`!@#$%^&*()_-+={}[]|;:<>,.?/)
- **generatePasswords()**: Main function that creates two random passwords based on user-selected length
- Uses `Math.random()` to select random characters from the character set

### CSS (`index.css`)
- Dark theme background (#1F2937) with green accent colors (#10B981, #4ADF86)
- Responsive flexbox layout
- Interactive button with hover and active states
- Custom styled input field with focus states

## Character Set

The passwords can include:
- **Uppercase**: A-Z
- **Lowercase**: a-z
- **Numbers**: 0-9
- **Special Characters**: ~`!@#$%^&*()_-+={}[]|;:<>,.?/

## Browser Compatibility

Works in all modern browsers that support:
- ES6 JavaScript
- CSS Flexbox
- HTML5 input type="number"

## Future Enhancements

Potential improvements could include:
- Copy-to-clipboard functionality
- Password strength indicator
- Option to include/exclude specific character types
- Password history
- Dark/light theme toggle
