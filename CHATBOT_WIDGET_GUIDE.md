# Chatbot Widget - Complete Integration Guide

A beautiful, responsive AI chatbot widget that can be embedded on any website. Features a professional cyan and dark slate design perfectly suited for transportation and logistics companies.

## Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Professional UI**: Modern design with smooth animations and transitions
- **Named Assistant**: Meet Jordan, your support assistant
- **Smart Responses**: Context-aware responses based on user queries
- **Easy Integration**: Can be embedded with minimal code
- **No Dependencies**: Standalone HTML/CSS/JavaScript version available
- **Minimizable Window**: Users can minimize the chat interface
- **Live Status**: Green online indicator and message timestamps
- **Full Accessibility**: ARIA labels and keyboard support

## Integration Methods

### Method 1: React Component (Recommended for React apps)

If your website uses React, import the component directly:

```tsx
import ChatBot from './components/ChatBot';

function App() {
  return (
    <div>
      {/* Your page content */}
      <ChatBot />
    </div>
  );
}
```

The component uses:
- React hooks for state management
- Tailwind CSS for styling
- Lucide React for icons
- TypeScript for type safety

### Method 2: Standalone HTML Embed (Any website)

For non-React websites, use the standalone version at `public/chatbot-embed.html`.

#### Option A: Direct File Reference
```html
<!-- Add before closing </body> tag -->
<iframe src="https://yourdomain.com/chatbot-embed.html"
        style="display: none;"></iframe>
```

#### Option B: Copy & Paste Integration
1. Open `public/chatbot-embed.html`
2. Copy all content from the `<style>` tags for the chatbot widget
3. Copy the HTML for the chatbot widget and FAB button
4. Copy all JavaScript from the script tag
5. Paste into your website template

#### Option C: Self-Hosted Script (Coming Soon)
Build the React component as a web component for universal embedding.

## Customization

### Change Bot Name

**In React Component** (`src/components/ChatBot.tsx`):
```tsx
<h3 className="text-white font-semibold text-lg">Your Bot Name</h3>
<p className="text-cyan-400 text-xs">Your Title</p>
```

**In Standalone HTML** (`public/chatbot-embed.html`):
```html
<div class="chatbot-header-info">
  <h3>Your Bot Name</h3>
  <p>Your Title</p>
</div>
```

### Change Welcome Message

**React Component**:
```tsx
const [messages, setMessages] = useState<Message[]>([
  {
    id: '1',
    text: "Your custom welcome message here!",
    sender: 'bot',
    timestamp: new Date(),
  },
]);
```

**Standalone HTML**:
```html
<div class="chatbot-message bot">
  <div class="chatbot-bubble">
    <div>Your welcome message here</div>
    <div class="chatbot-time" id="initial-time"></div>
  </div>
</div>
```

### Customize Colors

**Primary Cyan**:
- React: Change `cyan-500`, `cyan-600`, `cyan-400` Tailwind classes
- HTML: Change `#06b6d4`, `#0891b2` hex values

**Dark Slate**:
- React: Change `slate-900`, `slate-800`, `slate-700` Tailwind classes
- HTML: Change `#1e293b`, `#0f172a`, `#334155` hex values

### Modify Bot Responses

**React Component** - Edit `getBotResponse()` function:
```tsx
const getBotResponse = (userInput: string): string => {
  const input = userInput.toLowerCase();

  if (input.includes('your_keyword')) {
    return "Your custom response here";
  }

  return "Default response";
};
```

**Standalone HTML** - Edit `getBotResponse()` function in the script section:
```javascript
function getBotResponse(input) {
  const lower = input.toLowerCase();

  if (lower.includes('your_keyword')) {
    return "Your custom response here";
  }

  return "Default response";
}
```

## Responsive Behavior

The widget adapts to all screen sizes:

- **Mobile (<480px)**: Full width minus padding, stacks appropriately
- **Tablet (480px-768px)**: 420px width, responsive height
- **Desktop (>768px)**: Fixed 420px × 600px dimensions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## API Integration (Future)

To connect to a real AI backend (OpenAI, Claude, etc.):

1. Replace the `getBotResponse()` function with an API call
2. Add loading states while waiting for responses
3. Example:

```typescript
const response = await fetch('your-api-endpoint', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: userInput })
});

const data = await response.json();
return data.reply;
```

## Deployment

### For React Apps
1. Deploy your app normally
2. ChatBot component will load automatically

### For Standalone HTML
1. Upload `chatbot-embed.html` to your server
2. Embed using one of the methods above
3. Or use as a self-contained landing page

## SEO & Analytics

To track chatbot interactions, add:

```javascript
// Track message sent
if (window.gtag) {
  gtag('event', 'chatbot_message_sent', {
    message_text: text
  });
}
```

## Performance Notes

- Component uses React.memo patterns for optimization
- Animations use CSS transforms (GPU accelerated)
- Lightweight with minimal dependencies
- Message history stored in component state only

## Troubleshooting

**Widget not appearing?**
- Check z-index values (should be >9999)
- Ensure CSS is loaded correctly
- Verify JavaScript is enabled

**Styling conflicts?**
- Use the React component for better isolation
- For HTML, wrap in a unique namespace to avoid conflicts

**Mobile scrolling issues?**
- Check viewport meta tag is present
- Ensure parent container allows overflow

## File Structure

```
src/
  components/
    ChatBot.tsx          # React component (recommended)
  App.tsx                # Demo page
public/
  chatbot-embed.html     # Standalone version for any website
```

## License & Support

Free to customize and deploy for your business needs.

For questions or customization requests, refer to the component source code or documentation.
