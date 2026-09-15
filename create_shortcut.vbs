Set WshShell = CreateObject("WScript.Shell")
Set shortcut = WshShell.CreateShortcut("C:\Users\wangj\Desktop\LearnIT.lnk")
shortcut.TargetPath = "C:\Users\wangj\WorkBuddy\LearnIT\index.html"
shortcut.WorkingDirectory = "C:\Users\wangj\WorkBuddy\LearnIT"
shortcut.Description = "LearnIT 意大利语学习网站"
shortcut.Save
