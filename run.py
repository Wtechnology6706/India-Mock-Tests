
import time
import threading
import pyautogui
import keyboard

# ==========================================
# CONFIGURATION
# ==========================================

MOUSE_INTERVAL = 45       # Mouse movement every 45 seconds
TAB_INTERVAL = 60         # Chrome tab switch every 60 seconds

MOUSE_DISTANCE = 3        # Mouse movement in pixels

# ==========================================
# SETTINGS
# ==========================================

pyautogui.FAILSAFE = True
pyautogui.PAUSE = 0.1

running = True
paused = False

stop_event = threading.Event()
pause_event = threading.Event()


# ==========================================
# KEYBOARD CONTROLS
# ==========================================

def toggle_pause():
    global paused

    paused = not paused

    if paused:
        pause_event.set()
        print("\n[PAUSED] Automation paused.")
    else:
        pause_event.clear()
        print("\n[RESUMED] Automation resumed.")


def stop_script():
    print("\n[STOPPING] Automation stopped.")
    stop_event.set()


keyboard.add_hotkey("F6", toggle_pause)
keyboard.add_hotkey("F7", stop_script)


# ==========================================
# MOUSE MOVEMENT
# ==========================================

def move_mouse():
    try:
        pyautogui.moveRel(
            MOUSE_DISTANCE, 0, duration=0.2
        )

        pyautogui.moveRel(
            -MOUSE_DISTANCE, 0, duration=0.2
        )

        print("[MOUSE] Movement completed.")

    except pyautogui.FailSafeException:
        print("[FAILSAFE] Emergency stop triggered.")
        stop_event.set()


# ==========================================
# CHROME TAB SWITCHING
# ==========================================

def switch_tab():
    try:
        pyautogui.hotkey("ctrl", "tab")

    except Exception as error:
        print("[ERROR] Tab switching:", error)


# ==========================================
# MAIN AUTOMATION
# ==========================================

def main():


    print("\nF6 = Pause / Resume")
    print("F7 = Stop")
    print("CTRL+C = Exit")
    print("===================================\n")

    next_mouse = time.monotonic() + MOUSE_INTERVAL
    next_tab = time.monotonic() + TAB_INTERVAL

    try:
        while not stop_event.is_set():

            if pause_event.is_set():
                time.sleep(0.2)
                continue

            current_time = time.monotonic()

            if current_time >= next_mouse:
                move_mouse()
                next_mouse = time.monotonic() + MOUSE_INTERVAL

            if current_time >= next_tab:
                switch_tab()
                next_tab = time.monotonic() + TAB_INTERVAL

            time.sleep(0.2)

    except KeyboardInterrupt:
        print("\n[EXIT] Keyboard interruption.")

    finally:
        keyboard.unhook_all()
        print("\nAutomation successfully closed.")


if __name__ == "__main__":
    main()
