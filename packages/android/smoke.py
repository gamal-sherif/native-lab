"""Exercise the actual signed app on an empty, English Android emulator."""
import subprocess, re, time
from xml.etree import ElementTree as ET

def adb(*args):
    return subprocess.check_output(["adb", "shell", *args], timeout=25, text=True)

def wait_for(pattern):
    for attempt in range(26):
        time.sleep(2)
        if "dumped" not in adb("uiautomator", "dump", "/sdcard/lab.xml").lower():
            continue
        root = ET.fromstring(adb("cat", "/sdcard/lab.xml"))
        labels = []
        for node in root.iter("node"):
            if node.get("package") != "io.github.gamal_sherif.nativelab":
                continue
            text = node.get("text") or node.get("content-desc")
            if text:
                labels.append(text[:80])
                if re.search(pattern, text, re.I):
                    print("Found", text[:80])
                    return [int(i) for i in re.findall(r"\d+", node.get("bounds"))]
        print(labels[:25])
        if not labels and attempt in (3, 7, 11, 15):
            print("Waiting for emulator foreground activity")
            adb("input", "keyevent", "KEYCODE_WAKEUP")
            adb("wm", "dismiss-keyguard")
            adb("am", "start", "-W", "-n", "io.github.gamal_sherif.nativelab/.MainActivity")
        if attempt in (3, 7):
            adb("input", "swipe", "500", "1800", "500", "650", "400")
    raise RuntimeError("Missing UI: " + pattern)

x1, y1, x2, y2 = wait_for("Explore as a guest")
adb("input", "tap", str((x1+x2)//2), str((y1+y2)//2))
wait_for("Overview|Study path|resume learning|start learning|course progress|learning studio|first lesson|start lesson|welcome back|your next|continue learning")
