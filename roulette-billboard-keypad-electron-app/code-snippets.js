import { switchMap, filter } from "rxjs/operators";
import { from, fromEvent, interval } from "rxjs";
import { tap } from "rxjs/operators";
import FileSaver from "file-saver";

// const clicks = fromEvent(document, 'click');
// const result = clicks.pipe(switchMap(() => interval(1000)));
// result.subscribe(x => console.log(x));
// const observable = from([2, 30, 5, 22, 60, 1]);
// Pipable operators - Creates new observable from an observable
// Examples: filter,
// const greaterThanTen = observable.pipe(filter(x => x > 10));
// greaterThanTen.subscribe({
//   next: (value) => console.log("Received", value),
//   error: (err) => console.log(err),
//   complete: () => console.log("done")
// });

// store.dispatch({type: 'PING', payload: {name: "wilson"}})

// socket$.subscribe({
//   next: (value) => {
//     console.log("Received on socket$" , value)
//   }
// })
// var file = new File(["Hello, world!"], "hello world.txt", {type: "text/plain;charset=utf-8"});
// FileSaver.saveAs(file);

//     In Electron, accelerators are used to define keyboard shortcuts that can be registered globally across the application. Below is a comprehensive list of available modifiers and key codes that you can use to create these accelerators.

// Available Modifiers
// Command (or Cmd for short) - macOS
// Control (or Ctrl for short) - Windows/Linux
// CommandOrControl (or CmdOrCtrl for short) - Cross-platform representation
// Alt
// Option - macOS only (use Alt on other platforms)
// AltGr
// Shift
// Super (or Meta) - Mapped to the Windows key on Windows/Linux and Cmd on macOS

// Available Key Codes
// You can use the following key codes in your accelerator strings:

// Numbers: 0 to 9
// Letters: A to Z
// Function Keys: F1 to F24
// Punctuation and Special Characters:
// !, @, #, $, %, ^, &, *, (, ), _, +, {, }, [, ], |, \, ;, ', ", <, >, ,, ., /, ?

// Control Keys:
// Space
// Tab
// Capslock
// Numlock
// Scrolllock
// Backspace
// Delete
// Insert
// Return (or Enter)
// Arrow keys: Up, Down, Left, Right
// Navigation keys: Home, End, PageUp, PageDown
// Escape (or Esc)

// Media Keys
// You can also register media control keys:
// Volume Control:
// VolumeUp
// VolumeDown
// VolumeMute
// Media Control:
// MediaNextTrack
// MediaPreviousTrack
// MediaStop
// MediaPlayPause

// Numeric Keypad Keys
// For numeric keypad shortcuts:
// NumPad Numbers:
// num0 to num9
// NumPad Operations:
// numdec (decimal key)
// numadd (addition key)
// numsub (subtraction key)
// nummult (multiplication key)
// numdiv (division key)
