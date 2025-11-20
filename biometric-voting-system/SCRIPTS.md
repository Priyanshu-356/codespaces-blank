# Available Scripts

## Development

### `npm start`
Runs the app in development mode.
- Opens [http://localhost:3000](http://localhost:3000) in your browser
- The page reloads when you make changes
- You will see build errors and lint warnings in the console

### `npm test`
Launches the test runner in interactive watch mode
- See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information

### `npm run build`
Builds the app for production to the `build` folder
- Correctly bundles React in production mode and optimizes the build for the best performance
- The build is minified and the filenames include hashes
- Your app is ready to be deployed!

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can eject at any time. This command will remove the single build dependency from your project.

## Troubleshooting

### Clear Cache and Reinstall
```bash
npm cache clean --force
npm install
npm start
```

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

Or kill the process on port 3000:
```bash
# On Mac/Linux
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Not Updating
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

## Environment Variables

Create a `.env` file in the project root:

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_DEBUG=true
```

Access in your code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Debugging

### Browser DevTools
1. Open Developer Tools (F12 or right-click → Inspect)
2. Check Console tab for errors
3. Use React DevTools extension
4. Check Network tab for API calls

### React DevTools
Install from Chrome/Firefox extension store:
- https://github.com/facebook/react/tree/main/packages/react-devtools

### Console Logging
```javascript
console.log('Variable:', variable);
console.warn('Warning:', warning);
console.error('Error:', error);
```

## Code Style

### Recommended Prettier Configuration
Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

### ESLint Rules
Already configured in `package.json`:
- React recommended rules
- Hooks rules
- Accessibility rules

## Git Workflow

### Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Biometric voting system prototype"
```

### Common Commands
```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Your commit message"

# Create branch
git checkout -b feature/feature-name

# Switch branch
git checkout main

# Merge branch
git merge feature/feature-name
```

## Deployment

### Vercel (Recommended for React)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Upload 'build' folder to your server
```

## Performance Tips

1. **Code Splitting**
   ```javascript
   const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
   ```

2. **Memoization**
   ```javascript
   const Component = React.memo(MyComponent);
   ```

3. **useCallback Hook**
   ```javascript
   const handleClick = useCallback(() => {
     // Handler
   }, [dependencies]);
   ```

4. **useMemo Hook**
   ```javascript
   const value = useMemo(() => {
     return expensiveCalculation();
   }, [dependencies]);
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

For older browser support, configure `.env`:
```
REACT_APP_BROWSERSLIST_PRODUCTION=">0.2%, not dead, not op_mini all"
```

## Common Issues & Solutions

### Issue: "Cannot find module"
**Solution:** 
```bash
npm install
npm start
```

### Issue: Styles not applying
**Solution:** Check file path and CSS import:
```javascript
import './path/to/file.css';
```

### Issue: Component not rendering
**Solution:** 
- Check React DevTools
- Look for console errors
- Verify route configuration
- Check component export/import

### Issue: State not updating
**Solution:**
```javascript
// Wrong
state.property = newValue;

// Correct
setState({ ...state, property: newValue });
```

## Quick Reference

| Task | Command |
|------|---------|
| Start dev server | `npm start` |
| Build for production | `npm run build` |
| Run tests | `npm test` |
| Install dependency | `npm install package-name` |
| Remove dependency | `npm uninstall package-name` |
| Check outdated packages | `npm outdated` |
| Update packages | `npm update` |
| Clear cache | `npm cache clean --force` |

---

Happy coding! 🚀
