# react-native-super-modal

High-performance, accessible, production-ready modal system for React Native. Built to outperform traditional solutions with a clean API, full accessibility, and predictable lifecycle.

## Features

- **Programmatic open/close** – Controlled via `visible` and `onClose`
- **Animations** – Fade, slide (top/bottom), scale, or none
- **Backdrop** – Configurable opacity and color; optional close on press
- **Swipe to dismiss** – For bottom/top positioned modals
- **Keyboard aware** – Modal shifts with keyboard
- **Lazy rendering** – Mount only when visible; unmount after close animation
- **Portal** – Renders above app root (uses RN `Modal`)
- **Nested stacking** – Multiple modals with correct z-index
- **Hardware back** – Android back button closes modal
- **Auto-dismiss** – Optional timeout
- **Accessibility** – Dialog role, focus trapping, screen reader support

## Installation

```bash
npm install react-native-super-modal
# or
yarn add react-native-super-modal
```

## Usage

```tsx
import { SuperModal } from 'react-native-super-modal';

function App() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title="Open" onPress={() => setVisible(true)} />
      <SuperModal
        visible={visible}
        onClose={() => setVisible(false)}
        animation="slide"
        position="bottom"
        swipeToClose
      >
        <View style={{ padding: 24, backgroundColor: 'white', borderRadius: 12 }}>
          <Text>Modal content</Text>
          <Button title="Close" onPress={() => setVisible(false)} />
        </View>
      </SuperModal>
    </>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| visible | boolean | required | Controls visibility |
| onClose | () => void | required | Called when modal should close |
| animation | 'fade' \| 'slide' \| 'scale' \| 'none' | 'fade' | Entrance/exit animation |
| duration | number | 250 | Animation duration (ms) |
| backdropOpacity | number | 0.5 | Backdrop opacity 0–1 |
| closeOnBackdropPress | boolean | true | Tap backdrop to close |
| swipeToClose | boolean | false | Swipe to dismiss (bottom/top) |
| position | 'center' \| 'bottom' \| 'top' \| 'fullscreen' | 'center' | Placement |
| keyboardAware | boolean | true | Move with keyboard |
| lazy | boolean | true | Mount only when visible |
| portal | boolean | true | Render above app root |
| preventClose | boolean | false | Disable all dismiss actions |
| style | ViewStyle | {} | Modal container style |
| backdropColor | string | 'black' | Backdrop color |
| zIndex | number | 9999 | Stacking order |
| autoDismiss | number \| null | null | Auto-close after ms |
| onOpen | () => void | — | Fired after open |
| onAnimationEnd | (visible: boolean) => void | — | After animation |
| onSwipeComplete | () => void | — | When swipe dismiss completes |
| onBackdropPress | () => void | — | When backdrop is pressed |
| testID | string | — | Test identifier |
| children | ReactNode | required | Modal content |

## Hooks

```ts
import { useBackHandler, useKeyboardAware, useAutoDismiss } from 'react-native-super-modal';
```

- **useBackHandler** – Used internally for Android back button
- **useKeyboardAware** – Used internally for keyboard offset
- **useAutoDismiss** – Used internally for autoDismiss timer

## License

MIT
