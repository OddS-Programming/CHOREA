"""System tray icon and global playback actions."""

from __future__ import annotations

import logging
import sys
import threading

from .window import find_window, request_quit, send_media_command, toggle_window_visibility

APPCOMMAND_MEDIA_NEXTTRACK = 11
APPCOMMAND_MEDIA_PREVIOUSTRACK = 12
APPCOMMAND_MEDIA_PLAY_PAUSE = 14


def _icon_image():
    from PIL import Image, ImageDraw

    size = 64
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.ellipse((2, 2, 61, 61), fill=(34, 197, 94, 255))
    draw.polygon([(26, 18), (48, 32), (26, 46)], fill=(255, 255, 255, 255))
    return image


def start_tray():
    """Create the tray icon in a daemon thread; return None when unavailable."""
    if sys.platform != "win32":
        return None
    try:
        import pystray
        from pystray import Menu, MenuItem
    except Exception:
        logging.exception("tray: pystray is unavailable")
        return None

    def quit_app(icon, _item) -> None:
        request_quit()
        icon.stop()

    menu = Menu(
        MenuItem(
            "Показать / скрыть",
            lambda _icon, _item: toggle_window_visibility(),
            default=True,
        ),
        Menu.SEPARATOR,
        MenuItem(
            "Играть / пауза",
            lambda _icon, _item: send_media_command(APPCOMMAND_MEDIA_PLAY_PAUSE),
        ),
        MenuItem(
            "Следующий",
            lambda _icon, _item: send_media_command(APPCOMMAND_MEDIA_NEXTTRACK),
        ),
        MenuItem(
            "Предыдущий",
            lambda _icon, _item: send_media_command(APPCOMMAND_MEDIA_PREVIOUSTRACK),
        ),
        Menu.SEPARATOR,
        MenuItem("Выход", quit_app),
    )

    try:
        icon = pystray.Icon("choreia", _icon_image(), "χορεία", menu)
    except Exception:
        logging.exception("tray: could not create the icon")
        return None

    def run() -> None:
        try:
            icon.run()
        except Exception:
            logging.exception("tray: icon loop stopped")

    threading.Thread(target=run, name="choreia-tray", daemon=True).start()
    logging.info("tray: started (window=%s)", bool(find_window()))
    return icon


def stop_tray(icon) -> None:
    if icon is None:
        return
    try:
        icon.stop()
    except Exception:
        logging.exception("tray: stop failed")
