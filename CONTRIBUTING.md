<!-- 
@version v1.0.0
HYPER Starter Template Contributing Guidelines
-->
# Contributing to Hyper Starter Template

Thank you for your interest in contributing to the Hyper Starter Template! This document provides guidelines for contributing to this project.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/hyper-starter-template.git
   cd hyper-starter-template
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Fill in your environment variables
   ```
5. **Start development server**:
   ```bash
   npm run dev
   ```

## 🛠️ Development Workflow

### Branch Naming Convention
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring

### Commit Message Format
Follow conventional commits:
```
type(scope): description

Examples:
- feat(auth): add HYPER Connect integration
- fix(ui): resolve mobile layout issues
- docs(readme): update installation instructions
- refactor(components): simplify Button component
```

### Making Changes

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following our coding standards:
   - Use TypeScript for type safety
   - Follow existing code style and formatting
   - Add comments for complex logic
   - Update documentation if needed

3. **Test your changes**:
   ```bash
   npm run build  # Ensure build works
   npm run lint   # Check for linting errors
   ```

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: your descriptive commit message"
   ```

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request** on GitHub

## 📋 Pull Request Guidelines

### Before Submitting
- [ ] Code follows existing style conventions
- [ ] All tests pass locally
- [ ] Documentation is updated if needed
- [ ] PR description clearly explains the changes
- [ ] Screenshots included for UI changes

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
- [ ] Tested locally
- [ ] Works in both dev and production mode
- [ ] Mobile responsive (if UI change)

## Screenshots (if applicable)
[Add screenshots here]
```

## 🎨 Coding Standards

### File Organization
- Keep components under 300 lines
- Use clear, descriptive file names
- Group related functionality in folders
- Follow the existing folder structure

### TypeScript
- Always use TypeScript for new files
- Define proper interfaces and types
- Use strict type checking
- Avoid `any` types when possible

### React Components
- Use functional components with hooks
- Keep components focused and single-purpose
- Use proper prop typing
- Follow React best practices

### Styling
- Use TailwindCSS classes
- Follow the branding system patterns
- Ensure responsive design
- Test on multiple screen sizes

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment details**:
   - OS and version
   - Browser and version
   - Node.js version

2. **Steps to reproduce**:
   - Clear, numbered steps
   - Expected vs actual behavior
   - Screenshots if applicable

3. **Additional context**:
   - Error messages
   - Console logs
   - Network requests (if relevant)

## 💡 Feature Requests

For feature requests:

1. **Check existing issues** to avoid duplicates
2. **Provide clear use case** and rationale
3. **Consider implementation** complexity
4. **Think about breaking changes**

## 🏗️ Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/         # Custom React hooks
├── lib/           # Utilities and integrations
├── pages/         # Route components
├── config/        # Configuration files
└── types/         # TypeScript type definitions
```

## 🤝 Community Guidelines

- Be respectful and inclusive
- Help others learn and grow
- Provide constructive feedback
- Follow the code of conduct

## ❓ Questions?

- Open an issue for bug reports or feature requests
- Start a discussion for general questions
- Check existing documentation first

Thank you for contributing! 🚀