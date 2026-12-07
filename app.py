# -*- coding: utf-8 -*-
"""
Pomodoro — fenêtre native Windows (WebView2 via pywebview).
UI 100% HTML/CSS/JS ; Python sert de pont vers la lecture média du système
(Spotify & co) : titre / artiste / pochette + contrôles lecture.
"""
import os, sys, time, base64, threading, asyncio

import webview

HAVE_WINSDK = True
try:
    from winsdk.windows.media.control import \
        GlobalSystemMediaTransportControlsSessionManager as MediaManager
    from winsdk.windows.storage.streams import DataReader
except Exception:
    HAVE_WINSDK = False

HAVE_AUDIO = True
try:
    import numpy as _np
    import soundcard as _sc
except Exception:
    HAVE_AUDIO = False

# NB : on n'importe PAS pycaw ici — soundcard passe COM en MTA au chargement,
# et l'import pycaw (STA) planterait. On l'importe paresseusement dans le thread du pont.
import importlib.util as _ilu
HAVE_VOL = _ilu.find_spec("pycaw") is not None

HERE = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(HERE, "web", "index.html")


class Api:
    """Pont JS. IMPORTANT : tout état interne en attribut _privé —
    pywebview inspecte les attributs publics pour le pont, et un objet
    fenêtre/COM public déclenche une récursion COM cross-thread (crash)."""
    def __init__(self):
        self._window = None
        self._hwnd_cache = 0
        self._audio_on = False
        self._alive = True
        self._is_fs = False
        self._pre_fs = None

    # ----- fenêtre -----
    def minimize(self):
        try: self._window.minimize()
        except Exception: pass
    def close(self):
        try: self._window.destroy()
        except Exception: pass

    def resize(self, w, h):
        try: self._window.resize(int(w), int(h))
        except Exception: pass

    def _hwnd(self):
        if self._hwnd_cache: return self._hwnd_cache
        try:
            h = int(self._window.native.Handle.ToInt64())
            if h:
                self._hwnd_cache = h
                return h
        except Exception: pass
        import ctypes
        return ctypes.windll.user32.FindWindowW(None, "Pomodoro")

    def set_on_top(self, on):
        try:
            import ctypes
            h = self._hwnd()
            if not h: return
            # SetWindowPos poste vers le thread de la fenêtre : sûr depuis le pont JS.
            # HWND_TOPMOST=-1, HWND_NOTOPMOST=-2, SWP_NOMOVE|SWP_NOSIZE=3
            ctypes.windll.user32.SetWindowPos(h, -1 if on else -2, 0, 0, 0, 0, 0x3)
        except Exception: pass

    def flash(self):
        try:
            import ctypes
            from ctypes import wintypes
            h = self._hwnd()
            if not h: return
            class FW(ctypes.Structure):
                _fields_ = [("cbSize", ctypes.c_uint), ("hwnd", wintypes.HWND),
                            ("dwFlags", ctypes.c_uint), ("uCount", ctypes.c_uint),
                            ("dwTimeout", ctypes.c_uint)]
            info = FW(ctypes.sizeof(FW), h, 0x3 | 0xC, 4, 0)  # FLASHW_ALL | FLASHW_TIMERNOFG
            ctypes.windll.user32.FlashWindowEx(ctypes.byref(info))
        except Exception: pass

    OVER_FS = 16  # débordement (px) hors moniteur pour cacher les coins arrondis Win11/WebView2

    def _do_fullscreen(self, on):
        """Plein écran géré manuellement (PAS pywebview.toggle_fullscreen : il met la
        fenêtre en état MAXIMISÉ, bridée au moniteur, ce qui empêche le débordement).
        IMPORTANT : le déplacement/redimensionnement passe par window.move()/resize() de
        pywebview, qui marshalent vers le THREAD GUI ; un SetWindowPos ctypes depuis le
        thread du pont JS est un no-op (fenêtre appartenant à un autre thread).
        Entrée : déborder de OVER_FS px au-delà de chaque bord du moniteur → les ~2-3 px de
        coin arrondi WebView2 (inévitables autrement) tombent HORS écran. Le z-order
        (TOPMOST, pour couvrir la barre des tâches) passe par ctypes : les changements de
        z-order, eux, sont acceptés en cross-thread.
        Sortie : restaurer le rect fenêtré mémorisé."""
        import ctypes
        from ctypes import wintypes
        u = ctypes.windll.user32
        win = self._window
        h = self._hwnd()
        O = self.OVER_FS
        if on:
            mx, my, mw, mh = 0, 0, 1920, 1080
            if h:
                class MI(ctypes.Structure):
                    _fields_ = [("cbSize", wintypes.DWORD), ("rcMonitor", wintypes.RECT),
                                ("rcWork", wintypes.RECT), ("dwFlags", wintypes.DWORD)]
                hmon = u.MonitorFromWindow(h, 2)  # MONITOR_DEFAULTTONEAREST
                mi = MI(); mi.cbSize = ctypes.sizeof(MI)
                u.GetMonitorInfoW(hmon, ctypes.byref(mi))
                m = mi.rcMonitor
                mx, my, mw, mh = m.left, m.top, m.right - m.left, m.bottom - m.top
            try: win.resize(mw + 2 * O, mh + 2 * O)
            except Exception: pass
            try: win.move(mx - O, my - O)
            except Exception: pass
            if h:
                try: u.SetWindowPos(h, -1, 0, 0, 0, 0, 0x3)  # HWND_TOPMOST, NOMOVE|NOSIZE
                except Exception: pass
        else:
            x, y, w, ht = self._pre_fs or (120, 120, 940, 620)
            if h:
                try: u.SetWindowPos(h, -2, 0, 0, 0, 0, 0x3)  # HWND_NOTOPMOST
                except Exception: pass
            try: win.resize(w, ht)
            except Exception: pass
            try: win.move(x, y)
            except Exception: pass

    def toggle_fullscreen(self):
        self.set_fullscreen(not self._is_fs)

    def set_fullscreen(self, on):
        on = bool(on)
        if on == self._is_fs:
            return
        if on:  # mémoriser le rect fenêtré UNE FOIS, avant le passage en plein écran
            try:
                import ctypes
                from ctypes import wintypes
                h = self._hwnd()
                if h:
                    r = wintypes.RECT(); ctypes.windll.user32.GetWindowRect(h, ctypes.byref(r))
                    self._pre_fs = (r.left, r.top, r.right - r.left, r.bottom - r.top)
            except Exception:
                pass
        self._is_fs = on
        try:
            self._do_fullscreen(on)
        except Exception:
            pass
        # ré-application différée : couvre les cas où un événement de fenêtre
        # (focus, DPI, redraw) remet la taille entre-temps
        def reassert():
            for delay in (0.08, 0.3):
                time.sleep(delay)
                if self._is_fs != on:
                    return
                try: self._do_fullscreen(on)
                except Exception: pass
        try:
            threading.Thread(target=reassert, daemon=True).start()
        except Exception:
            pass

    def keep_awake(self, on):
        try:
            import ctypes
            ES_CONTINUOUS = 0x80000000; ES_SYSTEM = 0x1; ES_DISPLAY = 0x2
            flags = (ES_CONTINUOUS | ES_SYSTEM | ES_DISPLAY) if on else ES_CONTINUOUS
            ctypes.windll.kernel32.SetThreadExecutionState(flags)
        except Exception: pass

    def set_translucent(self, on):
        try:
            import ctypes
            hwnd = self._hwnd()
            if not hwnd: return
            GWL_EXSTYLE, WS_EX_LAYERED, LWA_ALPHA = -20, 0x00080000, 0x2
            ex = ctypes.windll.user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
            ctypes.windll.user32.SetWindowLongW(hwnd, GWL_EXSTYLE, ex | WS_EX_LAYERED)
            ctypes.windll.user32.SetLayeredWindowAttributes(hwnd, 0, 224 if on else 255, LWA_ALPHA)
        except Exception: pass

    # ----- média système -----
    def now_playing(self):
        if not HAVE_WINSDK: return {"ok": False, "reason": "winsdk"}
        try: return asyncio.run(self._meta())
        except Exception as e: return {"ok": False, "reason": str(e)}

    def cover(self):
        if not HAVE_WINSDK: return {"uri": None}
        try: return asyncio.run(self._cover())
        except Exception: return {"uri": None}

    def media(self, action):
        if not HAVE_WINSDK: return False
        threading.Thread(target=lambda: self._run(self._control(action)), daemon=True).start()
        return True

    def seek(self, seconds):
        if not HAVE_WINSDK: return False
        threading.Thread(target=lambda: self._run(self._seek(seconds)), daemon=True).start()
        return True

    def set_hifi(self, on):
        """Active/coupe l'analyse du son système (spectre + enceintes)."""
        self._audio_on = bool(on)
        return HAVE_AUDIO

    def set_opacity(self, a):
        """Transparence continue de la fenêtre (0.24..1.0)."""
        try:
            import ctypes
            h = self._hwnd()
            if not h: return
            GWL_EXSTYLE, WS_EX_LAYERED, LWA_ALPHA = -20, 0x00080000, 0x2
            ex = ctypes.windll.user32.GetWindowLongW(h, GWL_EXSTYLE)
            ctypes.windll.user32.SetWindowLongW(h, GWL_EXSTYLE, ex | WS_EX_LAYERED)
            alpha = max(60, min(255, int(float(a) * 255)))
            ctypes.windll.user32.SetLayeredWindowAttributes(h, 0, alpha, LWA_ALPHA)
        except Exception: pass

    def get_volume(self):
        if not HAVE_VOL: return -1.0
        try:
            import comtypes; comtypes.CoInitialize()   # thread du pont : COM STA frais
            from pycaw.pycaw import AudioUtilities
            return float(AudioUtilities.GetSpeakers().EndpointVolume.GetMasterVolumeLevelScalar())
        except Exception: return -1.0

    def set_volume(self, v):
        if not HAVE_VOL: return False
        try:
            import comtypes; comtypes.CoInitialize()
            from pycaw.pycaw import AudioUtilities
            AudioUtilities.GetSpeakers().EndpointVolume.SetMasterVolumeLevelScalar(
                max(0.0, min(1.0, float(v))), None)
            return True
        except Exception: return False

    async def _seek(self, seconds):
        sess = await self._session()
        if sess is not None:
            await sess.try_change_playback_position_async(int(float(seconds) * 10_000_000))

    def _run(self, coro):
        try: asyncio.run(coro)
        except Exception: pass

    async def _session(self):
        mgr = await MediaManager.request_async()
        return mgr.get_current_session()

    async def _meta(self):
        sess = await self._session()
        if sess is None: return {"ok": True, "playing": False, "title": "", "artist": ""}
        p = await sess.try_get_media_properties_async()
        playing = False
        try: playing = (sess.get_playback_info().playback_status == 4)
        except Exception: pass
        tl = None
        try:
            t = sess.get_timeline_properties()
            dur = t.end_time.total_seconds()
            if dur and dur > 0:
                tl = {"pos": t.position.total_seconds(), "dur": dur}
        except Exception: pass
        return {"ok": True, "playing": playing, "tl": tl,
                "title": p.title or "", "artist": p.artist or "",
                "id": (p.title or "") + "␟" + (p.artist or "")}

    async def _cover(self):
        sess = await self._session()
        if sess is None: return {"uri": None}
        p = await sess.try_get_media_properties_async()
        ref = p.thumbnail
        if ref is None: return {"uri": None}
        stream = await ref.open_read_async()
        size = stream.size
        reader = DataReader(stream)
        await reader.load_async(size)
        ba = bytearray(size); reader.read_bytes(ba)
        b64 = base64.b64encode(bytes(ba)).decode("ascii")
        return {"uri": "data:image/png;base64," + b64}

    async def _control(self, action):
        sess = await self._session()
        if sess is None: return
        if action == "toggle": await sess.try_toggle_play_pause_async()
        elif action == "next": await sess.try_skip_next_async()
        elif action == "prev": await sess.try_skip_previous_async()


def audio_thread(api, window):
    """Capture le son qui sort des enceintes (WASAPI loopback), calcule
    l'énergie basses/médiums/aigus (FFT) et la pousse au JS ~23x/s."""
    if not HAVE_AUDIO:
        return
    N = 2048
    NB = 24                                   # bandes du spectre (log)
    freqs = _np.fft.rfftfreq(N, 1.0 / 48000)
    edges = _np.logspace(_np.log10(40), _np.log10(16000), NB + 1)
    idxs = [_np.where((freqs >= edges[i]) & (freqs < edges[i + 1]))[0] for i in range(NB)]
    hann = _np.hanning(N)
    gmax = 1e-6                               # plafond global décroissant (auto-gain)
    while api._alive:
        if not api._audio_on:
            time.sleep(0.25); continue
        try:
            spk = _sc.default_speaker()
            mic = _sc.get_microphone(id=str(spk.name), include_loopback=True)
            with mic.recorder(samplerate=48000, channels=2, blocksize=1024) as rec:
                while api._audio_on and api._alive:
                    data = rec.record(numframes=N)
                    mono = data.mean(axis=1) if getattr(data, "ndim", 1) > 1 else data
                    if len(mono) < N:
                        mono = _np.pad(mono, (0, N - len(mono)))
                    fft = _np.abs(_np.fft.rfft(mono * hann))
                    mags = [float(fft[ix].mean()) if len(ix) else 0.0 for ix in idxs]
                    gmax = max(max(mags), gmax * 0.992)
                    out = []
                    for m in mags:
                        lvl = (m / gmax) if gmax > 1e-9 else 0.0
                        out.append(round(min(1.0, lvl ** 0.5), 2))   # dB-ish (garde la forme du spectre)
                    try:
                        window.evaluate_js("window.__spec&&window.__spec([%s])" % ",".join(map(str, out)))
                    except Exception:
                        pass
        except Exception:
            time.sleep(0.8)   # périphérique changé/indispo → on retente


def main():
    api = Api()
    window = webview.create_window(
        "Pomodoro", INDEX, js_api=api,
        width=940, height=620, min_size=(560, 470),
        frameless=True, easy_drag=False, resizable=True,
        background_color="#1c1c22",
    )
    api._window = window

    def on_shown():
        try:
            import ctypes
            hwnd = ctypes.windll.user32.FindWindowW(None, "Pomodoro")
            api._hwnd_cache = hwnd  # capturé avant tout changement de titre
            if hwnd:  # coins arrondis Windows 11 (DWMWA_WINDOW_CORNER_PREFERENCE = 33, ROUND = 2)
                ctypes.windll.dwmapi.DwmSetWindowAttribute(
                    hwnd, 33, ctypes.byref(ctypes.c_int(2)), 4)
        except Exception:
            pass
    try: window.events.shown += on_shown
    except Exception: pass

    threading.Thread(target=audio_thread, args=(api, window), daemon=True).start()

    # private_mode=False + storage_path : sinon WebView2 démarre en mode privé
    # et le localStorage (réglages/thèmes) est effacé à chaque fermeture.
    storage = os.path.join(os.path.expanduser("~"), ".pomodoro_data")
    try: os.makedirs(storage, exist_ok=True)
    except Exception: pass
    webview.start(debug=("--debug" in sys.argv), private_mode=False, storage_path=storage)


if __name__ == "__main__":
    main()
