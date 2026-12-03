"""Open the UI in a Chromium app window (Edge) instead of embedding WebView2.

The embedded WebView2 route goes through pythonnet and WinForms, which freezes
the window on some machines during .NET accessibility queries. Edge's --app
window uses the same engine without that layer.
"""

from __future__ import annotations

import ctypes
import logging
import os
import subprocess
import sys
import time
from pathlib import Path

TITLE_HINT = "χορεία"
WNDENUMPROC = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)


def find_edge() -> Path | None:
    roots = [
        Path(os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)")),
        Path(os.environ.get("PROGRAMFILES", r"C:\Program Files")),
        Path(os.environ.get("LOCALAPPDATA", "")),
    ]
    for root in roots:
        candidate = root / "Microsoft" / "Edge" / "Application" / "msedge.exe"
        if candidate.exists():
            return candidate
    return None


def _windows() -> list[tuple[int, str]]:
    found: list[tuple[int, str]] = []

    def callback(hwnd, _param):  # noqa: ANN001
        length = ctypes.windll.user32.GetWindowTextLengthW(hwnd)
        if length:
            buffer = ctypes.create_unicode_buffer(length + 1)
            ctypes.windll.user32.GetWindowTextW(hwnd, buffer, length + 1)
            found.append((int(hwnd), buffer.value))
        return True

    if sys.platform == "win32":
        ctypes.windll.user32.EnumWindows(WNDENUMPROC(callback), 0)
    return found


def find_window(hint: str = TITLE_HINT) -> int:
    for hwnd, title in _windows():
        if hint in title:
            return hwnd
    return 0


def focus_window(hwnd: int) -> None:
    if not hwnd:
        return
    ctypes.windll.user32.ShowWindow(hwnd, 9)
    ctypes.windll.user32.SetForegroundWindow(hwnd)


def open_app_window(url: str, profile: Path, width: int = 1280, height: int = 840) -> None:
    edge = find_edge()
    if edge is None:
        raise FileNotFoundError("Microsoft Edge not found")
    profile.mkdir(parents=True, exist_ok=True)
    process = subprocess.Popen(
        [
            str(edge),
            f"--app={url}",
            f"--user-data-dir={profile}",
            "--no-first-run",
            "--no-default-browser-check",
            f"--window-size={width},{height}",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    deadline = time.time() + 60
    window = find_window()
    while not window and time.time() < deadline:
        time.sleep(0.25)
        window = find_window()

    if not window:
        # Edge can hand the window to an already running browser process: the
        # launcher exits at once while the window shows up seconds later. Never
        # stop the server in that moment, or the window loads a dead page.
        logging.warning("app window not detected within 60s, keeping the server alive")

    missing_since = 0.0
    while not _quit_requested:
        current = find_window()
        if window and not current:
            missing_since = missing_since or time.time()
            if time.time() - missing_since > 3:
                break
        else:
            missing_since = 0.0
        if not window:
            window = current
        time.sleep(0.5)


# --------------------------------------------------------------- window modes
_previous_rect: tuple[int, int, int, int] | None = None
_previous_maximized = False
_quit_requested = False

MINI_WIDTH = 480
MINI_HEIGHT = 210
SWP_NOSIZE = 0x0001
SWP_NOMOVE = 0x0002
SWP_NOACTIVATE = 0x0010
SWP_SHOWWINDOW = 0x0040
HWND_TOPMOST = -1
HWND_NOTOPMOST = -2
SPI_GETWORKAREA = 0x0030


def _rect(hwnd: int):
    from ctypes import wintypes

    rect = wintypes.RECT()
    ctypes.windll.user32.GetWindowRect.argtypes = [wintypes.HWND, ctypes.POINTER(wintypes.RECT)]
    ctypes.windll.user32.GetWindowRect(hwnd, ctypes.byref(rect))
    return rect


def set_mini_mode(enabled: bool) -> bool:
    """Resize the Edge window into a small always-on-top player, or restore it."""
    if sys.platform != "win32":
        return False
    hwnd = find_window()
    if not hwnd:
        return False
    global _previous_rect, _previous_maximized
    user32 = ctypes.windll.user32
    if enabled:
        if _previous_rect is None:
            rect = _rect(hwnd)
            _previous_maximized = bool(user32.IsZoomed(hwnd))
            _previous_rect = (rect.left, rect.top, rect.right - rect.left, rect.bottom - rect.top)
        from ctypes import wintypes

        work = wintypes.RECT()
        user32.SystemParametersInfoW.argtypes = [
            wintypes.UINT, wintypes.UINT, ctypes.c_void_p, wintypes.UINT
        ]
        user32.SystemParametersInfoW(SPI_GETWORKAREA, 0, ctypes.byref(work), 0)
        x = max(work.left, work.right - MINI_WIDTH - 24)
        y = max(work.top, work.bottom - MINI_HEIGHT - 24)
        from ctypes import wintypes

        user32.SetWindowPos.argtypes = [
            wintypes.HWND, wintypes.HWND, ctypes.c_int, ctypes.c_int,
            ctypes.c_int, ctypes.c_int, wintypes.UINT,
        ]
        user32.SetWindowPos(
            hwnd, HWND_TOPMOST, x, y, MINI_WIDTH, MINI_HEIGHT, SWP_SHOWWINDOW
        )
        return True
    if _previous_rect is not None:
        x, y, width, height = _previous_rect
        user32.SetWindowPos(hwnd, HWND_NOTOPMOST, x, y, width, height, SWP_SHOWWINDOW)
        if _previous_maximized:
            user32.ShowWindow(hwnd, 3)  # SW_MAXIMIZE
        _previous_rect = None
        _previous_maximized = False
    else:
        user32.SetWindowPos(
            hwnd, HWND_NOTOPMOST, 0, 0, 0, 0,
            SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE,
        )
    return True


def toggle_window_visibility() -> bool:
    """Hide a visible Edge window or bring a hidden one back from the tray."""
    if sys.platform != "win32":
        return False
    hwnd = find_window()
    if not hwnd:
        return False
    user32 = ctypes.windll.user32
    if user32.IsWindowVisible(hwnd):
        user32.ShowWindow(hwnd, 0)  # SW_HIDE
    else:
        user32.ShowWindow(hwnd, 9)  # SW_RESTORE
        user32.SetForegroundWindow(hwnd)
    return True


def send_media_command(command: int) -> bool:
    """Post a Windows media command to this app's window only."""
    if sys.platform != "win32":
        return False
    hwnd = find_window()
    if not hwnd:
        return False
    return bool(ctypes.windll.user32.PostMessageW(hwnd, 0x0319, 0, int(command) << 2))


def send_media_key(vk: int) -> bool:
    """Send a global media key (VK_MEDIA_*); Windows routes it to the media session."""
    if sys.platform != "win32":
        return False
    user32 = ctypes.windll.user32
    user32.keybd_event(vk, 0, 0, 0)
    user32.keybd_event(vk, 0, 2, 0)  # KEYEVENTF_KEYUP
    return True


def request_quit() -> None:
    """Close the app window and let the desktop loop stop the server."""
    global _quit_requested
    _quit_requested = True
    hwnd = find_window()
    if hwnd:
        ctypes.windll.user32.PostMessageW(hwnd, 0x0010, 0, 0)  # WM_CLOSE


def quit_requested() -> bool:
    return _quit_requested
