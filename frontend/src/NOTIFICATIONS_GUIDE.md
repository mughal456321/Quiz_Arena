# Notification System Guide

The notification system is now fully functional! This guide explains how to use it across your application.

## Features

✅ **Unread Count Badge** - Shows number of unread notifications on the bell icon
✅ **Animated Dropdown** - Smooth slide-down animation when clicking bell
✅ **Notification Types** - success, error, warning, info (with icons)
✅ **Auto-formatting** - Times displayed as "just now", "5m ago", "2h ago", etc.
✅ **Mark as Read** - Individual notifications mark as read on view
✅ **Clear All** - Button to clear all notifications
✅ **Dismiss Individual** - X button to remove single notifications
✅ **Dark Mode Support** - Fully styled for both light and dark themes

## Basic Usage

### Adding Notifications from Anywhere

```javascript
import { useNotificationStore } from "../store/notificationStore";

function MyComponent() {
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );

  const handleQuizComplete = () => {
    addNotification({
      title: "✨ Quiz Completed!",
      message: "You scored 85% on JavaScript Basics",
      type: "success", // 'success', 'error', 'warning', 'info'
    });
  };

  return <button onClick={handleQuizComplete}>Complete Quiz</button>;
}
```

### Using Sample Notifications Hook

For testing/development, import the sample notifications hook:

```javascript
import { useSampleNotifications } from "../hooks/useSampleNotifications";

function DashboardDemo() {
  const { addQuizCompleted, addAchievement, addBattleInvite } =
    useSampleNotifications();

  return (
    <div>
      <button onClick={addQuizCompleted}>Add Quiz Notification</button>
      <button onClick={addAchievement}>Add Achievement</button>
      <button onClick={addBattleInvite}>Add Battle Invite</button>
    </div>
  );
}
```

## Notification Types & Icons

| Type      | Icon             | Color  | Use Case                                       |
| --------- | ---------------- | ------ | ---------------------------------------------- |
| `success` | ✓ CheckCircle    | Green  | Quiz completed, achievement unlocked, level up |
| `error`   | ✗ AlertCircle    | Red    | Failed actions, connection errors              |
| `warning` | ⚠️ AlertTriangle | Yellow | Streak expiring, low resources                 |
| `info`    | ℹ️ Info          | Blue   | General information, invitations               |

## Integration Points

### When to Show Notifications

1. **Quiz Completion** → Quiz.jsx

   ```javascript
   // After quiz submission
   addNotification({
     title: `${score >= 80 ? "✨" : ""} Quiz Complete!`,
     message: `Score: ${score}%`,
     type: score >= 80 ? "success" : "info",
   });
   ```

2. **Battle Events** → Battle.jsx

   ```javascript
   // Battle won
   addNotification({
     title: "⚔️ Victory!",
     message: `You defeated ${opponentName}`,
     type: "success",
   });
   ```

3. **Achievements** → Dashboard.jsx

   ```javascript
   // New achievement
   addNotification({
     title: "🏆 Achievement Unlocked!",
     message: achievementName,
     type: "success",
   });
   ```

4. **Socket Events** → socket/index.js
   ```javascript
   // Handle real-time notifications
   socket.on("notification", (data) => {
     addNotification(data);
   });
   ```

## Store API

```javascript
import { useNotificationStore } from "../store/notificationStore";

const {
  notifications, // Array of all notifications
  unreadCount, // Number of unread notifications
  addNotification, // Add new notification
  markAsRead, // Mark single notification as read
  markAllAsRead, // Mark all as read
  deleteNotification, // Remove specific notification
  clearNotifications, // Clear all notifications
} = useNotificationStore();
```

## Layout Component Integration

The notification dropdown is already integrated in `Layout.jsx`:

- **Bell Icon** - Shows unread count badge
- **Dropdown** - Opens on click, closes on outside click
- **Responsive** - Works perfectly on mobile and desktop
- **Theme Support** - Dark/light mode compatible

## Testing

### Quick Test Steps

1. Click the bell icon in the top right
2. You should see the notification dropdown
3. Use the sample notification hooks to add test notifications
4. Try marking as read, clearing notifications
5. Test in both light and dark mode

### Sample Notification Code for Dashboard

For development/testing, temporarily add this to Dashboard.jsx:

```jsx
import { useSampleNotifications } from "../services/useSampleNotifications";

export default function Dashboard() {
  const { addQuizCompleted, addAchievement } = useSampleNotifications();

  return (
    <div>
      {/* Existing dashboard content */}

      {/* Temporary test buttons */}
      <div className="mb-4 gap-2 flex">
        <button
          onClick={addQuizCompleted}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Test Quiz Notification
        </button>
        <button
          onClick={addAchievement}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Test Achievement
        </button>
      </div>
    </div>
  );
}
```

## Features to Add Later

- Backend integration: Fetch notifications from API on login
- Socket.io integration: Real-time notifications from other users
- Notification persistence: Save to localStorage or database
- Notification filtering: Filter by type or read status
- Sound/Desktop notifications: Browser notifications API
- Notification preferences: User can control what notifications to receive

## Files Added

- `src/store/notificationStore.js` - Zustand notifications state management
- `src/components/NotificationDropdown.jsx` - Dropdown UI component
- `src/hooks/useSampleNotifications.js` - Sample notifications hook
- Updated `src/components/Layout.jsx` - Integrated bell icon functionality

## Notes

- Notifications auto-clear after 20 items (keeps last 20)
- Times are formatted relative ("5m ago", "2h ago")
- Badge shows "99+" for 100+ unread notifications
- Dropdown closes when clicking outside
- All styling uses your dark/light mode system
