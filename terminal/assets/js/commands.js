/**
 * Custom Terminal Commands
 * -----------------------------
 * In this file, define custom commands for your terminal application.
 * This will overwrite any built-in system commands if they exist.
 */
var customCommands = {};
var devicestatus = 'system';

/**
 * Base64 encodes a string.
*/
function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
builtInCommands.base64enc = {
    about: "base64enc [string]<br>&nbsp;&nbsp;Base64 encode a string (UTF-8 safe).",
    exe: function (args) {
        if (args.length == 1) {
            return "No string specified.";
        }
        args.shift();
        var bytes = new TextEncoder().encode(args.join(" "));
        var bin = "";
        bytes.forEach(function (b) { bin += String.fromCharCode(b); });
        return btoa(bin);
    }
}

/**
 * Base64 decodes a string.
*/
builtInCommands.base64dec = {
    about: "base64dec [string]<br>&nbsp;&nbsp;Base64 decode a string.",
    exe: function (args) {
        if (args.length == 1) {
            return "No string specified.";
        }
        args.shift();
        try {
            var cleaned = args.join("").replace(/\s+/g, "");
            if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned) || cleaned.length % 4 === 1) throw new Error("bad base64");
            var bin = atob(cleaned);
            var bytes = Uint8Array.from(bin, function (c) { return c.charCodeAt(0); });
            return escapeHtml(new TextDecoder().decode(bytes));
        } catch (e) {
            return "base64dec: invalid input";
        }
    }
}

/**
 * Print a simple message.
 **/
customCommands.cow = {
    about: "cow<br>&nbsp;&nbsp;What does a cow say?",     // Help text for this command.
    exe: function () {                                     // Executed for this command.
        return "Moooooo!";
    }
};

/**
 * Prints a greeting to the user or to the given name.
 **/
customCommands.hello = {
    about: "hello [name ...]<br>&nbsp;&nbsp;Greet the user with a message.",
    exe: function (args) {                          // Executed for this command. args[0] contains the command name.
        if (args.length < 2) {
            return "Hello. Why don't you tell me your name?";
        }
        var name = "";
        for (var i = 1; i < args.length; i++) {
            name += args[i] + " ";
        }
        return "Hello " + escapeHtml(name.trim());
    }
};

/**
 * Print certain system information.
 **/
customCommands.uname = {
    about: "Usage: uname [OPTION]...<br>Please enter '--help' to get it.",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "-a") {
            information += "Linux arch 6.1.9-arch1-2 #1 SMP PREEMPT_DYNAMIC Fri, 03 Feb 2023 18:49:53 +0000<br>x86_64 GNU/Linux";
        } else if (args[1] && args[1] == "-s") {
            information += "Linux";
        } else if (args[1] && args[1] == "-n") {
            information += "arch";
        } else if (args[1] && args[1] == "-r") {
            information += "6.1.9-arch1-2";
        } else if (args[1] && args[1] == "-v") {
            information += "#1 SMP PREEMPT_DYNAMIC Fri, 03 Feb 2023 18:49:53 +0000";
        } else if (args[1] && args[1] == "-m") {
            information += "x86_64";
        } else if (args[1] && args[1] == "-p") {
            information += "unknown";
        } else if (args[1] && args[1] == "-i") {
            information += "unknown";
        } else if (args[1] && args[1] == "-o") {
            information += "GNU/Linux";
        } else if (args[1] && args[1] == "--help") {
            information += "Usage: uname [OPTION]...";
            information += "<br>Print certain system information.  With no OPTION, same as -s.";
            information += "<br><br>&nbsp;&nbsp;-a (all)";
            information += "<br>&nbsp;&nbsp;-s (kernel-name)";
            information += "<br>&nbsp;&nbsp;-n (nodename)";
            information += "<br>&nbsp;&nbsp;-r (kernel-release)";
            information += "<br>&nbsp;&nbsp;-v (kernel-version)";
            information += "<br>&nbsp;&nbsp;-m (machine)";
            information += "<br>&nbsp;&nbsp;-p (processor)";
            information += "<br>&nbsp;&nbsp;-i (hardware-platform)";
            information += "<br>&nbsp;&nbsp;-o (operating-system)";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;--help";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;--version";
        } else if (args[1] && args[1] == "--version") {
            information += "uname (GNU coreutils) 9.1<br>Copyright (C) 2022 Free Software Foundation, Inc.";
            information += "<br>License GPLv3+: GNU GPL version 3 or later <https://gnu.org/licenses/gpl.html>.";
            information += "<br>This is free software: you are free to change and redistribute it.";
            information += "<br>There is NO WARRANTY, to the extent permitted by law.";
            information += "<br><br>Written by David MacKenzie.";
        } else if (!args[1]) {
            information += "Linux";
        } else {
            information += "uname: No such option.";
        }
        return information;
    }
}

function getQueryVariable(variable) {
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        if (pair[0] == variable) { return pair[1]; }
    }
    return "aW52YWxpZCByZXF1ZXN0";
}

/**
 * Get Device Status
 **/
customCommands.status ={
    about: "Get device statu",
    exe: function () {
        return "Device status:&nbsp;&nbsp;" + devicestatus;
    }
}

/**
 * Fastboot
 **/
customCommands.fastboot = {
    about: "usage: fastboot [OPTION...] COMMAND...",
    exe: function (args) {
        var information = "";
        var result = "";
        if (args[1] && args[1] == "flash") {
            if (args[2] && args[2] == "boot") {
                if (args[3]) {
                    var result = term.catFile(args[3]);
                }
                if (devicestatus === 'bootloader' || devicestatus === 'fastbootd') {
                    if (args[3] && args[3] == "boot-official.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s<br>Nothing happened.";
                    } else if (args[3] && args[3] == "boot-android12-5.10.81_2022-03-gz.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!You have successfully completed this exam.";
                        information += "<br>The Group Password:&nbsp;&nbsp;" + atob(getQueryVariable("pwd"));
                    } else if (args[3] && args[3] == "boot-android12-5.10.81_2022-03-lz4.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (args[3] && args[3] == "boot-android12-5.10.81_2022-03.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (args[3] && args[3] == "boot-android13-5.10.107_2022-05.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (!args[3]) {
                        information += "fastboot: flash: Please choose a file which you need to flash.";
                    } else {
                        information += "fastboot: error: No such file or directory.";
                    }
                } else {
                    information += "fastboot: No connected devices found.";
                }
            } else if (!args[2]) {
                information += "fastboot: flash: Please choose the partition which you need to flash.<br>(Just need to flash boot.)";
            } else {
                information += "fastboot: flash: Needn't flash this partition.";
            }
        } else if (args[1] && args[1] == "devices") {
            if (devicestatus === 'bootloader') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;fastboot<br>&nbsp;";
            } else if (devicestatus === 'fastbootd') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;fastbootd<br>&nbsp;";
            } else {
                information += "&nbsp;";
            }
        } else if (!args[1] || args[1] == "-h" || args[1] == "--help" || args[1] == "help") {
            information += "usage: fastboot [OPTION...] COMMAND...<br><br>commands:<br>&nbsp;&nbsp;flash PARTITION [FILENAME]<br>&nbsp;&nbsp;devices<br>&nbsp;&nbsp;reboot [bootloader|fastboot|recovery]<br><br>options:<br>&nbsp;&nbsp;-h, --help&nbsp;&nbsp;show this help<br>&nbsp;&nbsp;--version&nbsp;&nbsp;&nbsp;show version";
        } else if (args[1] && args[1] == "--version") {
            information += "fastboot version 34.0.5-10900879 (simulated)";
        } else if (args[1] && args[1] == "reboot") {
            if (!args[2]) {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system'; 
                }
            } else if (args[2] && args[2] == "bootloader") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader'; 
                }  
            } else if (args[2] && args[2] == "fastboot") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd'; 
                }
            } else if (args[2] && args[2] == "recovery") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                }
            } else {
                information += "fastboot: unknown reboot target: " + args[2] + "<br>可用: fastboot reboot [bootloader|fastboot|recovery]";
            }
        } else {
            information += "fastboot: unknown command: " + args[1] + "<br>输入 fastboot --help 查看可用命令。";
        }
        return information;
    }
}

/**
 * adb
 **/
customCommands.adb = {
    about: "usage: adb [OPTION...] COMMAND...",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "devices") {
            if (devicestatus === 'system') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;device<br>&nbsp;";
            } else if (devicestatus === 'recovery') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;recovery<br>&nbsp;";
            } else {
                information += "&nbsp;";
            }
        } else if (!args[1] || args[1] == "--help" || args[1] == "-h" || args[1] == "help" || args[1] == "version") {
            information += "Android Debug Bridge version 1.0.41<br>usage: adb [OPTION...] COMMAND...<br><br>global options:<br>&nbsp;&nbsp;-h, --help&nbsp;&nbsp;&nbsp;&nbsp;show this help<br><br>commands:<br>&nbsp;&nbsp;devices&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;list connected devices<br>&nbsp;&nbsp;reboot [bootloader|fastboot|recovery]<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;reboot the device";
        } else if (args[1] && args[1] == "reboot") {
            if (!args[2]) {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system'; 
                }
            } else if (args[2] && args[2] == "bootloader") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader'; 
                }  
            } else if (args[2] && args[2] == "fastboot") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd'; 
                }
            } else if (args[2] && args[2] == "recovery") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                }
            } else {
                information += "adb: unknown reboot target: " + args[2] + "<br>可用: adb reboot [bootloader|fastboot|recovery]";
            }
        } else {
            information += "adb: unknown command: " + args[1] + "<br>输入 adb --help 查看可用命令。";
        }
        return information;
    }
}

/**
 * magiskboot
 **/
customCommands.magiskboot = {
    about: "usage: magiskboot [action] [args...]",
    exe: function (args) {
        var information = "";
        var result = "";
        if (args[1] && args[1] == "unpack") {
            if (args[2]) {
                var result = term.catFile(args[2]);
            }
            if (args[2] && args[2] == "boot-official.img" && result != false) {
                information += "Parsing boot image: [boot-official.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[15871933]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[gzip]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "boot-android12-5.10.81_2022-03-gz.img" && result != false) {
                information += "Parsing boot image: [boot-android12-5.10.81_2022-03-gz.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[15871933]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[gzip]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "boot-android12-5.10.81_2022-03-lz4.img" && result != false) {
                information += "Parsing boot image: [boot-android12-5.10.81_2022-03-lz4.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[18141752]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_lg]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "boot-android12-5.10.81_2022-03.img" && result != false) {
                information += "Parsing boot image: [boot-android12-5.10.81_2022-03.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[37331556]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[raw]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "boot-android13-5.10.107_2022-05.img" && result != false) {
                information += "Parsing boot image: [boot-android13-5.10.107_2022-05.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[43387204]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[raw]";
                information += "<br>VBMETA";
            } else if (!args[2]) {
                information += "magiskboot: Please choose file which you need to unpack.";
            } else {
                information += "magiskboot: No such file or directory.";
            }
        } else if (!args[1] || args[1] == "-h" || args[1] == "--help" || args[1] == "help") {
            information += "MagiskBoot - Boot Image Modification Tool";
            information += "<br><br>Usage: ./magiskboot <action> [args...]";
            information += "<br><br>Supported actions:";
            information += "<br>&nbsp;&nbsp;unpack [file]";
            information += "<br>&nbsp;&nbsp;-h";
        } else {
            information += "magiskboot: unknown action: " + args[1] + "<br>输入 magiskboot -h 查看可用动作。";
        }
        return information;
    }
}

/**
 * whoami
 **/
customCommands.whoami = {
    about: "Usage: whoami [OPTION]... Please enter '--help' to get it.",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "--help") {
            information += "Usage: whoami [OPTION]...";
            information += "<br>Print the user name associated with the current effective user ID.";
            information += "<br>Same as id -un.";
            information += "<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--help&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;display this help and exit";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--version&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;output version information and exit";
            information += "<br><br>GNU coreutils online help: (https://www.gnu.org/software/coreutils/)";
            information += "<br>Report any translation bugs to (https://translationproject.org/team/)";
            information += "<br>Full documentation (https://www.gnu.org/software/coreutils/whoami)";
            information += "<br>or available locally via: info '(coreutils) whoami invocation'";
        } else if (args[1] && args[1] == "--version") {
            information += "whoami (GNU coreutils) 9.1<br>Copyright (C) 2022 Free Software Foundation, Inc.";
            information += "<br>License GPLv3+: GNU GPL version 3 or later (https://gnu.org/licenses/gpl.html).";
            information += "<br>This is free software: you are free to change and redistribute it.";
            information += "<br>There is NO WARRANTY, to the extent permitted by law.";
            information += "<br><br>Written by Richard Mlynarik.";
        } else if (!args[1]) {
            information += "root";
        } else {
            information += "whoami: unrecognized option '" + args[1] + "'<br>Try 'whoami --help' for more information."
        }
        return information;
    }
}

/**
 * Print a simple message.
 **/
customCommands.secret = {
    about: "secret<br>&nbsp;&nbsp;A command that is not listed in the help.",  // Help text for this command.
    hidden: true,                                                               // Whether to hide this command from the help list.
    exe: function () {                                                          // Executed for this command.
        return "You found the hidden command.<br>Guests looking for WiFi: there is another hidden command, named after what you are looking for.<br>It only answers guests who arrived with an invitation link.";
    }
};

customCommands.wifi = {
    about: "wifi<br>&nbsp;&nbsp;Show the guest WiFi for this house.",
    hidden: true,
    exe: function () {
        var pwd = getQueryVariable("pwd");
        if (!pwd || pwd === "aW52YWxpZCByZXF1ZXN0") {
            return "wifi: no invitation found.<br>Ask the host for an invitation link, then try again.";
        }
        try {
            return "SSID:&nbsp;&nbsp;kun9.cc<br>Password:&nbsp;&nbsp;" + escapeHtml(atob(pwd));
        } catch (e) {
            return "wifi: invalid invitation.";
        }
    }
};

// wlan 是 wifi 的别名，同一个隐藏命令
customCommands.wlan = customCommands.wifi;

// Use the commands in this file, to extend the built-in commands:
customCommands.learn = {
    about: "learn [1-5]<br>&nbsp;&nbsp;A quiet little Linux practice path.",
    hidden: true,
    exe: function (args) {
        var lessons = {
            "1": "第 1 课 · 逛目录<br>pwd 看自己在哪，ls 看有什么，cd /home/user 换目录，cd .. 回上一层。<br>试试：cd /home/user 然后 ls",
            "2": "第 2 课 · 看文件<br>cat 文件名 看内容，head/tail 看头尾，grep 关键词 文件 找字。<br>试试：cat /home/user/cool.txt",
            "3": "第 3 课 · 建和删<br>touch 新文件，mkdir 新目录，rm 删文件，rmdir 删空目录。<br>试试：touch test.txt 然后 ls",
            "4": "第 4 课 · 系统信息<br>whoami、hostname、date、uname -a、df -h、free -h、ps aux。<br>试试：uname -a",
            "5": "第 5 课 · 刷机流程<br>cd /home/user/workdir，magiskboot unpack boot-official.img 看参数，<br>adb reboot bootloader，fastboot devices，选对镜像 fastboot flash boot 镜像名。<br>刷错会变砖，选之前先对比参数。"
        };
        if (!args[1]) return "learn 1 到 learn 5，一课一课来，不着急。";
        return lessons[args[1]] || "只有 1 到 5 课。";
    }
};

customCommands.dh = {
    about: "dh<br>&nbsp;&nbsp;Open https://tx.kun9.cc/ in a new window.",
    exe: function (args) {
        window.open("https://tx.kun9.cc/", "_blank", "noopener");
        return "Opening https://tx.kun9.cc/ in a new window...";
    }
};

customCommands.cesu = {
    about: "cesu<br>&nbsp;&nbsp;Open the network speed test page in a new window.",
    exe: function (args) {
        window.open("../cesu/", "_blank", "noopener");
        return "Opening speed test page in a new window...";
    }
};

/* ============================================================
 * Linux 学习环境 —— 虚拟文件系统 + 常用命令集
 * ============================================================ */
var linuxFS = (function () {
  function parseFS(xml) {
    var root = { type: "d", name: "/", path: "/", children: {} };
    var stack = [root];
    var re = /<([\/]?)(contents|d|f|c)([^>]*)>/g, m;
    while ((m = re.exec(xml)) !== null) {
      var closing = m[1] === "/", tag = m[2], attrs = m[3];
      if (tag === "contents") {
        var end = xml.indexOf("</contents>", re.lastIndex);
        stack[stack.length - 1].contents = xml.slice(re.lastIndex, end);
        re.lastIndex = end + 11;
        continue;
      }
      if (closing) {
        var top = stack[stack.length - 1];
        if (tag === "d" || (tag === "f" && top && top.type === "f")) stack.pop();
        continue;
      }
      var nm = attrs.match(/name='([^']*)'/), pm = attrs.match(/path='([^']*)'/);
      if (!nm) continue;
      if (tag === "d") {
        var dir = { type: "d", name: nm[1], path: pm[1], children: {}, mode: "drwxr-xr-x", owner: "root" };
        stack[stack.length - 1].children[nm[1]] = dir;
        stack.push(dir);
      } else if (tag === "f") {
        var fileNode = { type: "f", name: nm[1], path: pm[1], contents: "", mode: "-rw-r--r--", owner: "root" };
        stack[stack.length - 1].children[nm[1]] = fileNode;
        stack.push(fileNode);
      }
    }
    return root;
  }

    var root = parseFS(originalFilesystem);
    // unwrap: the first <d> is the real root, attached as child "/" of the phantom wrapper
    if (root.children["/"] && Object.keys(root.children).length === 1) root = root.children["/"];
    var cwd = "/";

    // 持久化：写的文件存 localStorage，刷新后还在
    var SAVE_KEY = "linuxFS_state";
    function save() {
        try { localStorage.setItem(SAVE_KEY, JSON.stringify({ cwd: cwd, root: root })); } catch (e) {}
    }
    function loadSaved() {
        try {
            var raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return false;
            var data = JSON.parse(raw);
            if (data && data.root && data.root.type === "d" && data.root.children) {
                root = data.root;
                cwd = data.cwd || "/";
                return true;
            }
        } catch (e) {}
        return false;
    }
    loadSaved();

  function resolve(p) {
    if (!p || p === "~") p = "/";
    var abs = p.charAt(0) === "/";
    var parts = (abs ? p : cwd + "/" + p).split("/"), out = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (seg === "" || seg === ".") continue;
      if (seg === "..") out.pop(); else out.push(seg);
    }
    return "/" + out.join("/");
  }

  function nodeAt(p) {
    var node = root;
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    for (var i = 0; i < parts.length; i++) {
      if (node.type !== "d") return null;
      node = node.children[parts[i]];
      if (!node) return null;
    }
    return node;
  }

  function parentOf(p) {
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    parts.pop();
    return "/" + parts.join("/");
  }

  function baseName(p) {
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    return parts.length ? parts[parts.length - 1] : "/";
  }

  function writeFile(p, content, append) {
    var dirPath = parentOf(p), name = baseName(p);
    var dir = nodeAt(dirPath);
    if (!dir || dir.type !== "d") return "cannot write";
    var node = dir.children[name];
    if (append && node && node.type === "f") node.contents += (node.contents ? "\n" : "") + content;
    else if (node && node.type === "d") return "is a directory";
    else dir.children[name] = { type: "f", name: name, path: p, contents: content, mode: "-rw-r--r--", owner: "root" };
    return true;
  }

  function sizeOf(node) {
    if (node.type === "f") return node.contents.length;
    var s = 4096;
    for (var k in node.children) s += sizeOf(node.children[k]);
    return s;
  }

  function syncPrompt(p) {
    try { window.term.path = p; } catch (e) {}
    try { Terminal.path = p; } catch (e) {}
  }

  var api = {
    root: root, cwd: cwd, resolve: resolve, nodeAt: nodeAt,
    parentOf: parentOf, baseName: baseName, writeFile: writeFile, sizeOf: sizeOf,
    setCwd: function (p) { cwd = p; syncPrompt(p); },
    getCwd: function () { return cwd; },
    touch: function (p) {
      var node = nodeAt(p);
      if (node) return true;
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || dir.type !== "d") return "cannot touch";
      dir.children[name] = { type: "f", name: name, path: p, contents: "", mode: "-rw-r--r--", owner: "root" };
      return true;
    },
    mkdir: function (p) {
      var node = nodeAt(p);
      if (node) return "cannot create";
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || dir.type !== "d") return "cannot create";
      dir.children[name] = { type: "d", name: name, path: p, children: {}, mode: "drwxr-xr-x", owner: "root" };
      return true;
    },
    mkdirP: function (p) {
      var parts = p.split("/").filter(function (s) { return s !== ""; });
      var node = root, cur = "";
      for (var i = 0; i < parts.length; i++) {
        cur += "/" + parts[i];
        if (!node.children[parts[i]]) node.children[parts[i]] = { type: "d", name: parts[i], path: cur, children: {}, mode: "drwxr-xr-x", owner: "root" };
        node = node.children[parts[i]];
        if (node.type !== "d") return "not a directory";
      }
      return true;
    },
    deleteNode: function (p) {
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || !dir.children[name]) return "No such file or directory";
      delete dir.children[name];
      return true;
    },
    moveNode: function (src, dst) {
      var node = nodeAt(src);
      if (!node) return "No such file or directory";
      var err = linuxFS.deleteNode(src);
      if (err) return err;
      var dstPath = resolve(dst), dstNode = nodeAt(dstPath);
      var target;
      if (dstNode && dstNode.type === "d") target = dstNode;
      else target = { type: "d", name: baseName(dstPath), path: dstPath, children: {}, mode: "drwxr-xr-x", owner: "root" };
      if (!nodeAt(parentOf(dstPath)) && dstNode && dstNode.type !== "d") {
        // ensure parent exists when creating new
      }
      var parent = nodeAt(parentOf(dstNode && dstNode.type === "d" ? dstPath : dstPath));
      if (!parent) {
        // fallback: place at resolved location
      }
      if (dstNode && dstNode.type === "d") { node.path = dstPath + "/" + node.name; dstNode.children[node.name] = node; return true; }
      var dp = parentOf(dstPath), dn = baseName(dstPath), d = nodeAt(dp);
      if (!d) return "No such file or directory";
      node.name = dn; node.path = dstPath;
      d.children[dn] = node;
      return true;
    },
    copyNode: function (src, dst) {
      var node = nodeAt(src);
      if (!node) return "No such file or directory";
      function clone(n) {
        var c = { type: n.type, name: n.name, path: n.path, mode: n.mode, owner: n.owner };
        if (n.type === "f") c.contents = n.contents;
        else { c.children = {}; for (var k in n.children) c.children[k] = clone(n.children[k]); }
        return c;
      }
      var dstPath = resolve(dst), dstNode = nodeAt(dstPath);
      if (dstNode && dstNode.type === "d") {
        dstNode.children[node.name] = clone(node);
        return true;
      }
      var dp = parentOf(dstPath), dn = baseName(dstPath), d = nodeAt(dp);
      if (!d) return "No such file or directory";
      var c = clone(node); c.name = dn; c.path = dstPath;
      d.children[dn] = c;
      return true;
    },
    setMode: function (p, mode) { var n = nodeAt(p); if (n) n.mode = mode; return true; },
    setOwner: function (p, owner) { var n = nodeAt(p); if (n) n.owner = owner; return true; }
  };
  // 写操作持久化到 localStorage（刷新后文件还在）
  ["writeFile", "touch", "mkdir", "mkdirP", "deleteNode", "moveNode", "copyNode", "setMode", "setOwner"].forEach(function (k) {
      var orig = api[k];
      api[k] = function () { var r = orig.apply(api, arguments); save(); return r; };
  });
  api.setCwd = function (p) { cwd = p; syncPrompt(p); save(); };
  return api;
})();

/* ---------- term 兼容层 ----------
 * bundle 内置命令 (history/reboot) 与考试命令 (fastboot/magiskboot)
 * 引用全局 term，但页面里从未定义过它，调用即 ReferenceError。
 * 这里用 linuxFS 提供等价实现。 */
var term = {
    path: "/",
    history: [],
    catFile: function (name) {
        var node = linuxFS.nodeAt(linuxFS.resolve(name));
        if (node && node.type === "f") return node.contents;
        var found = false;
        (function walk(n) {
            if (found !== false) return;
            if (n.type === "f" && n.name === name) { found = n.contents; return; }
            if (n.type === "d") Object.keys(n.children).forEach(function (k) { walk(n.children[k]); });
        })(linuxFS.root);
        return found;
    },
    changeDirectory: function (p) {
        var node = linuxFS.nodeAt(linuxFS.resolve(p));
        if (!node || node.type !== "d") return false;
        linuxFS.setCwd(linuxFS.resolve(p));
        return true;
    },
    deleteFile: function (name) {
        var e = linuxFS.deleteNode(linuxFS.resolve(name));
        return e === true ? true : "rm: No such file.";
    },
    makeFile: function (name) {
        var e = linuxFS.touch(linuxFS.resolve(name));
        return e === true ? true : "touch: cannot touch '" + name + "'";
    },
    initSession: function () {},
    bootTerminalStart: function () {}
};
try { window.term = term; } catch (e) {}

/* ---------- 基础导航 ---------- */
customCommands.pwd = {
    about: "pwd<br>&nbsp;&nbsp;Print the name of the current working directory.",
    exe: function () { return linuxFS.getCwd(); }
};

customCommands.cd = {
    about: "cd [directory]<br>&nbsp;&nbsp;Change the current directory.",
    exe: function (a) {
        var target = linuxFS.getCwd();
        var positional = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (positional.length) target = positional[positional.length - 1];
        var node = linuxFS.nodeAt(linuxFS.resolve(target));
        if (!node) return "cd: " + target + ": No such file or directory";
        if (node.type !== "d") return "cd: " + target + ": Not a directory";
        linuxFS.setCwd(linuxFS.resolve(target));
        return "";
    }
};

customCommands.ls = {
    about: "ls [-l] [-a] [file...]<br>&nbsp;&nbsp;List directory contents.",
    exe: function (a) {
        var long = false, all = false, files = [];
        a.forEach(function (x) {
            if (x === "-l") long = true;
            else if (x === "-a" || x === "-la" || x === "-al") { long = true; all = true; }
            else if (x.charAt(0) !== "-") files.push(x);
        });
        var target = linuxFS.getCwd();
        if (files.length) target = linuxFS.resolve(files[0]);
        var node = linuxFS.nodeAt(target);
        if (!node) return "ls: cannot access '" + files[0] + "': No such file or directory";
        if (node.type === "f") return node.name;
        var names = Object.keys(node.children).sort();
        if (!all) names = names.filter(function (n) { return n.charAt(0) !== "."; });
        if (!names.length) return "";
        if (long) {
            var out = [];
            names.forEach(function (n) {
                var c = node.children[n];
                var size = c.type === "f" ? c.contents.length : 4096;
                var sizeStr = size < 1024 ? size + "" : (size / 1024).toFixed(1) + "K";
                out.push(c.mode + "  1 " + (c.owner || "root") + " " + c.owner + "  " + sizeStr.padStart(6) + " Dec 26 00:00 " + n);
            });
            return out.join("<br>");
        }
        return names.join("&nbsp;&nbsp;");
    }
};

/* ---------- 文件查看与编辑 ---------- */
customCommands.cat = {
    about: "cat [-n] [file...]<br>&nbsp;&nbsp;Concatenate files and print on the standard output.",
    exe: function (a) {
        var numbering = false, files = [];
        a.forEach(function (x) { if (x === "-n") numbering = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "cat: missing operand";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cat: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { out.push("cat: " + f + ": Is a directory"); return; }
            var lines = node.contents.split("\n");
            if (numbering) lines = lines.map(function (l, i) { return String(i + 1).padStart(6) + "\t" + l; });
            out.push(lines.join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.echo = {
    about: "echo [string]<br>&nbsp;&nbsp;Display a line of text. Use '> file' or '>> file' to write to a file.",
    exe: function (a) {
        var text = a.slice(), append = false, fname = null;
        var ggt = text.indexOf(">>");
        var gt = text.indexOf(">");
        if (ggt >= 0 && text[ggt + 1]) { fname = text[ggt + 1]; append = true; text = text.slice(0, ggt); }
        else if (gt >= 0 && text[gt + 1]) { fname = text[gt + 1]; text = text.slice(0, gt); }
        var line = text.join(" ");
        if (fname) {
            var err = linuxFS.writeFile(linuxFS.resolve(fname), line, append);
            if (err && err !== true) return "bash: " + fname + ": " + err;
            return "";
        }
        return line;
    }
};

customCommands.head = {
    about: "head [-n N] [file...]<br>&nbsp;&nbsp;Output the first part of files.",
    exe: function (a) {
        var n = 10, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-n") n = parseInt(a[++i], 10);
            else if (x.charAt(0) !== "-") files.push(x);
        }
        if (isNaN(n) || n < 0) return "head: invalid number of lines";
        if (!files.length) return "head: missing operand<br>Usage: head [-n N] [file...]";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("head: cannot open '" + f + "' for reading: No such file or directory"); return; }
            if (node.type === "d") { out.push(f + ": Is a directory"); return; }
            out.push(node.contents.split("\n").slice(0, n).join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.tail = {
    about: "tail [-n N] [file...]<br>&nbsp;&nbsp;Output the last part of files.",
    exe: function (a) {
        var n = 10, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-n") n = parseInt(a[++i], 10);
            else if (x.charAt(0) !== "-") files.push(x);
        }
        if (isNaN(n) || n < 0) return "tail: invalid number of lines";
        if (!files.length) return "tail: missing operand<br>Usage: tail [-n N] [file...]";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("tail: cannot open '" + f + "' for reading: No such file or directory"); return; }
            if (node.type === "d") { out.push(f + ": Is a directory"); return; }
            out.push(node.contents.split("\n").slice(-n).join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.wc = {
    about: "wc [-l] [-w] [-c] [file...]<br>&nbsp;&nbsp;Count lines, words, and bytes.",
    exe: function (a) {
        var flags = { l: false, w: false, c: false }, files = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("lwc".indexOf(c) >= 0) flags[c] = true; });
            else files.push(x);
        });
        if (!flags.l && !flags.w && !flags.c) { flags.l = flags.w = flags.c = true; }
        if (!files.length) return "wc: missing operand<br>Usage: wc [-l] [-w] [-c] [file...]";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("wc: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { out.push("wc: " + f + ": Is a directory"); return; }
            var t = node.contents;
            var lc = t === "" ? 0 : t.split("\n").length - (t.slice(-1) === "\n" ? 1 : 0);
            var wc = t === "" ? 0 : t.split(/\s+/).filter(function (s) { return s !== ""; }).length;
            var parts = [];
            if (flags.l) parts.push(String(lc));
            if (flags.w) parts.push(String(wc));
            if (flags.c) parts.push(String(t.length));
            parts.push(f);
            out.push(parts.join(" "));
        });
        return out.join("<br>");
    }
};

customCommands.stat = {
    about: "stat [file]<br>&nbsp;&nbsp;Display file or file system status.",
    exe: function (a) {
        var f = a[0] || ".";
        var node = linuxFS.nodeAt(linuxFS.resolve(f));
        if (!node) return "stat: cannot stat '" + f + "': No such file or directory";
        var size = node.type === "f" ? node.contents.length : 4096;
        return "  File: " + linuxFS.resolve(f) + "<br>" +
            "  Size: " + size + "\t\tBlocks: 8\t\tIO Block: 4096\t" + (node.type === "f" ? "regular file" : "directory") + "<br>" +
            "Device: 0,5\tInode: 1234567\tLinks: 1<br>" +
            "Access: (" + node.mode + ")\tUid: 0\tGid: 0<br>" +
            "Access: 2026-12-26 00:00:00.000000000 +0800<br>" +
            "Modify: 2026-12-26 00:00:00.000000000 +0800<br>" +
            "Change: 2026-12-26 00:00:00.000000000 +0800";
    }
};

customCommands.file = {
    about: "file [file...]<br>&nbsp;&nbsp;Determine file type.",
    exe: function (a) {
        var out = [];
        (a.length ? a : ["."]).forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push(f + ": cannot open (No such file or directory)"); return; }
            var name = node.name, type = "data";
            if (name.match(/\.txt$/)) type = "ASCII text";
            else if (name.match(/\.md$/)) type = "ASCII text";
            else if (name.match(/\.jpeg?$/i)) type = "JPEG image data";
            else if (name.match(/\.img$/)) type = "data";
            else if (node.type === "d") type = "directory";
            out.push(f + ": " + type);
        });
        return out.join("<br>");
    }
};

customCommands.diff = {
    about: "diff [file1] [file2]<br>&nbsp;&nbsp;Compare files line by line.",
    exe: function (a) {
        if (a.length < 2) return "diff: missing operand";
        var n1 = linuxFS.nodeAt(linuxFS.resolve(a[0])), n2 = linuxFS.nodeAt(linuxFS.resolve(a[1]));
        if (!n1 || !n2) return "diff: " + a[0] + " or " + a[1] + ": No such file or directory";
        if (n1.type === "d" || n2.type === "d") return "diff: " + a[0] + ": Is a directory";
        var l1 = n1.contents.split("\n"), l2 = n2.contents.split("\n"), out = [];
        var max = Math.max(l1.length, l2.length);
        for (var i = 0; i < max; i++) {
            var x = l1[i], y = l2[i];
            if (x !== y) {
                if (x !== undefined) out.push("< " + x);
                if (y !== undefined) out.push("> " + y);
            }
        }
        return out.length ? out.join("<br>") : "";
    }
};

/* ---------- 查找与搜索 ---------- */
customCommands.find = {
    about: "find [path] [-name pattern] [-type f|d]<br>&nbsp;&nbsp;Search for files in the directory hierarchy.",
    exe: function (a) {
        var path = "/", namePat = null, type = null;
        for (var i = 0; i < a.length; i++) {
            var x = a[i];
            if (x === "-name") namePat = a[++i];
            else if (x === "-type") type = a[++i];
            else if (x.charAt(0) !== "-") path = x;
        }
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "find: '" + path + "': No such file or directory";
        var out = [];
        (function walk(n, p) {
            if (n.type === "d") {
                if (!type || type === "d") out.push(p);
                Object.keys(n.children).sort().forEach(function (c) { walk(n.children[c], (p === "/" ? "" : p) + "/" + c); });
            } else if (!type || type === "f") {
                out.push(p);
            }
        })(node, linuxFS.resolve(path));
        if (namePat) {
            var globRe = new RegExp("^" + namePat.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
            out = out.filter(function (p) { return globRe.test(p.split("/").pop()); });
        }
        return out.join("<br>");
    }
};

customCommands.grep = {
    about: "grep [-i] [-n] [-r] pattern [file...]<br>&nbsp;&nbsp;Print lines matching a pattern.",
    exe: function (a) {
        var flags = { i: false, n: false, r: false }, pos = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("inr".indexOf(c) >= 0) flags[c] = true; });
            else pos.push(x);
        });
        if (pos.length < 2) return "grep: usage: grep [-i] [-n] [-r] pattern [file...]";
        var pat = pos[0], files = pos.slice(1), re;
        try { re = flags.i ? new RegExp(pat, "i") : new RegExp(pat); }
        catch (e) { return "grep: invalid pattern"; }
        var out = [];
        function scan(p, node) {
            if (node.type === "d") {
                if (!flags.r) return;
                Object.keys(node.children).sort().forEach(function (c) { scan(p + "/" + c, node.children[c]); });
                return;
            }
            node.contents.split("\n").forEach(function (l, i) {
                if (re.test(l)) {
                    var prefix = "";
                    if (flags.n) prefix += (i + 1) + ":";
                    if (files.length > 1) prefix += p + ":";
                    out.push(prefix + l);
                }
            });
        }
        if (!files.length) return "grep: no files";
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("grep: " + f + ": No such file or directory"); return; }
            scan(linuxFS.resolve(f), node);
        });
        return out.join("<br>");
    }
};

customCommands.which = {
    about: "which [command...]<br>&nbsp;&nbsp;Show the full path of commands.",
    exe: function (a) {
        if (!a.length) return "Usage: which [command...]";
        var out = [];
        a.forEach(function (c) {
            if (commands[c.toLowerCase()]) out.push("/usr/bin/" + c);
            else out.push("which: no " + c + " in (/usr/bin:/bin)");
        });
        return out.join("<br>");
    }
};

/* ---------- 文件管理 ---------- */
customCommands.touch = {
    about: "touch [file...]<br>&nbsp;&nbsp;Change file timestamps or create empty files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "touch: missing file operand";
        var err = "";
        files.forEach(function (f) {
            var e = linuxFS.touch(linuxFS.resolve(f));
            if (e !== true) err += "touch: cannot touch '" + f + "': " + e + "<br>";
        });
        return err || "";
    }
};

customCommands.mkdir = {
    about: "mkdir [-p] [dir...]<br>&nbsp;&nbsp;Create directories.",
    exe: function (a) {
        var parents = false, files = [];
        a.forEach(function (x) { if (x === "-p") parents = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "mkdir: missing operand";
        var err = "";
        files.forEach(function (f) {
            var e = parents ? linuxFS.mkdirP(linuxFS.resolve(f)) : linuxFS.mkdir(linuxFS.resolve(f));
            if (e !== true) err += "mkdir: cannot create directory '" + f + "': " + e + "<br>";
        });
        return err || "";
    }
};

customCommands.rmdir = {
    about: "rmdir [dir...]<br>&nbsp;&nbsp;Remove empty directories.",
    exe: function (a) {
        if (!a.length) return "rmdir: missing operand<br>Usage: rmdir [dir...]";
        var out = [];
        a.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("rmdir: failed to remove '" + f + "': No such file or directory"); return; }
            if (node.type !== "d") { out.push("rmdir: failed to remove '" + f + "': Not a directory"); return; }
            if (Object.keys(node.children).length) { out.push("rmdir: failed to remove '" + f + "': Directory not empty"); return; }
            linuxFS.deleteNode(linuxFS.resolve(f));
        });
        return out.join("<br>");
    }
};

customCommands.rm = {
    about: "rm [-r] [-f] [file...]<br>&nbsp;&nbsp;Remove files or directories.",
    exe: function (a) {
        var recursive = false, force = false, files = [];
        a.forEach(function (x) {
            if (x === "-r" || x === "-R" || x === "-rf" || x === "-fr") { recursive = true; force = true; }
            else if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if (c === "r" || c === "R") recursive = true; if (c === "f") force = true; });
            else files.push(x);
        });
        if (!files.length) return "rm: missing operand";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { if (!force) out.push("rm: cannot remove '" + f + "': No such file or directory"); return; }
            if (node.type === "d" && !recursive) { out.push("rm: cannot remove '" + f + "': Is a directory"); return; }
            linuxFS.deleteNode(linuxFS.resolve(f));
        });
        return out.join("<br>");
    }
};

customCommands.cp = {
    about: "cp [-r] [source...] [destination]<br>&nbsp;&nbsp;Copy files and directories.",
    exe: function (a) {
        var recursive = false, files = [];
        a.forEach(function (x) { if (x === "-r" || x === "-R") recursive = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (files.length < 2) return "cp: missing destination file operand after '" + (files[0] || "") + "'";
        var dst = files.pop(), out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cp: cannot stat '" + f + "': No such file or directory"); return; }
            if (node.type === "d" && !recursive) { out.push("cp: -r not specified; omitting directory '" + f + "'"); return; }
            var e = linuxFS.copyNode(linuxFS.resolve(f), dst);
            if (e !== true) out.push("cp: cannot copy '" + f + "': " + e);
        });
        return out.join("<br>");
    }
};

customCommands.mv = {
    about: "mv [source...] [destination]<br>&nbsp;&nbsp;Move or rename files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (files.length < 2) return "mv: missing destination file operand after '" + (files[0] || "") + "'";
        var dst = files.pop(), out = [];
        files.forEach(function (f) {
            var e = linuxFS.moveNode(linuxFS.resolve(f), dst);
            if (e !== true) out.push("mv: cannot move '" + f + "': " + e);
        });
        return out.join("<br>");
    }
};

customCommands.ln = {
    about: "ln [-s] [target] [linkname]<br>&nbsp;&nbsp;Create links to files.",
    exe: function (a) {
        var symbolic = false, pos = [];
        a.forEach(function (x) { if (x === "-s") symbolic = true; else if (x.charAt(0) !== "-") pos.push(x); });
        if (pos.length < 2) return "ln: missing destination operand after '" + (pos[0] || "") + "'";
        return (symbolic ? "created symlink " : "created hard link ") + pos[1] + " -> " + pos[0] + " (simulated)";
    }
};

customCommands.tree = {
    about: "tree [path]<br>&nbsp;&nbsp;List directory contents in a tree-like format.",
    exe: function (a) {
        var path = linuxFS.getCwd();
        var arg = a.filter(function (x) { return x.charAt(0) !== "-"; })[0];
        if (arg) path = arg;
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "tree: '" + path + "': No such file or directory";
        if (node.type !== "d") return node.name;
        var lines = [path === "/" ? "/" : path];
        (function walk(n, prefix) {
            var names = Object.keys(n.children).sort();
            names.forEach(function (name, i) {
                var child = n.children[name];
                var last = i === names.length - 1;
                lines.push(prefix + (last ? "└── " : "├── ") + name + (child.type === "d" ? "/" : ""));
                if (child.type === "d") walk(child, prefix + (last ? "    " : "│   "));
            });
        })(node, "");
        return lines.join("<br>");
    }
};

/* ---------- 文本处理 ---------- */
customCommands.sort = {
    about: "sort [-n] [-r] [-u] [file...]<br>&nbsp;&nbsp;Sort lines of text files.",
    exe: function (a) {
        var flags = { n: false, r: false, u: false }, files = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("nru".indexOf(c) >= 0) flags[c] = true; });
            else files.push(x);
        });
        if (!files.length) return "sort: no files";
        var lines = [];
        var errs = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { errs.push("sort: cannot read: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { errs.push("sort: read failed: " + f + ": Is a directory"); return; }
            lines = lines.concat(node.contents.split("\n"));
        });
        if (errs.length && !lines.length) return errs.join("<br>");
        lines.sort(function (x, y) {
            if (flags.n) {
                var nx = parseFloat(x), ny = parseFloat(y);
                if (!isNaN(nx) && !isNaN(ny)) return (nx - ny) * (flags.r ? -1 : 1);
            }
            return flags.r ? (y < x ? -1 : y > x ? 1 : 0) : (x < y ? -1 : x > y ? 1 : 0);
        });
        if (flags.u) {
            var seen = {}, out = [];
            lines.forEach(function (l) { if (!seen[l]) { seen[l] = 1; out.push(l); } });
            lines = out;
        }
        return lines.join("<br>");
    }
};

customCommands.uniq = {
    about: "uniq [-c] [file...]<br>&nbsp;&nbsp;Report or omit repeated lines.",
    exe: function (a) {
        var count = false, files = [];
        a.forEach(function (x) { if (x === "-c") count = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "uniq: no files";
        var lines = [];
        var errs = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { errs.push("uniq: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { errs.push("uniq: " + f + ": Is a directory"); return; }
            lines = lines.concat(node.contents.split("\n"));
        });
        if (errs.length && !lines.length) return errs.join("<br>");
        var out = [], prev = null, c = 0;
        lines.forEach(function (l) {
            if (l === prev) c++;
            else {
                if (prev !== null) out.push((count ? c + " " : "") + prev);
                prev = l; c = 1;
            }
        });
        if (prev !== null) out.push((count ? c + " " : "") + prev);
        return out.join("<br>");
    }
};

customCommands.cut = {
    about: "cut [-d delim] [-f fields] [file...]<br>&nbsp;&nbsp;Select columns or fields from each line.",
    exe: function (a) {
        var delim = "\t", fields = null, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-d") delim = a[++i];
            else if (x === "-f") { var fv = a[++i]; fields = fv ? fv.split(",").map(Number) : null; }
            else if (x.charAt(0) !== "-") files.push(x);
        }
        if (!fields || fields.some(function (n) { return isNaN(n) || n < 1; })) return "cut: you must specify a list of bytes/characters or a list of fields<br>Usage: cut [-d delim] [-f fields] [file...]";
        if (!files.length) return "cut: missing file operand<br>Usage: cut [-d delim] [-f fields] [file...]";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cut: " + f + ": No such file or directory"); return; }
            node.contents.split("\n").forEach(function (l) {
                var parts = delim === "\t" ? l.split("\t") : l.split(delim);
                out.push(fields.map(function (n) { return parts[n - 1] !== undefined ? parts[n - 1] : ""; }).join(delim));
            });
        });
        return out.join("<br>");
    }
};

customCommands.tr = {
    about: "tr [-d] SET1 SET2 [file...]<br>&nbsp;&nbsp;Translate or delete characters.",
    exe: function (a) {
        var del = false, positional = [];
        a.forEach(function (x) {
            if (x === "-d") del = true;
            else if (x.charAt(0) !== "-") positional.push(x);
        });
        var s1 = positional[0] || "", s2 = positional[1] || "";
        var files = positional.slice(2);
        if (!s1 || (!del && !s2)) return "tr: missing operand<br>Usage: tr [-d] SET1 SET2 [file...]";
        if (!files.length) return "tr: missing file operand (stdin not supported in this terminal)<br>Usage: tr [-d] SET1 SET2 [file...]";
        function expand(s) {
            return s.replace(/([a-z])-([a-z])/g, function (m, a1, b1) {
                var r = "";
                for (var c = a1.charCodeAt(0); c <= b1.charCodeAt(0); c++) r += String.fromCharCode(c);
                return r;
            });
        }
        s1 = expand(s1); s2 = expand(s2);
        var map = {};
        for (var j = 0; j < Math.max(s1.length, s2.length); j++) map[s1[j]] = s2[j] !== undefined ? s2[j] : s1[j];
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("tr: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { out.push("tr: " + f + ": Is a directory"); return; }
            node.contents.split("\n").forEach(function (l) {
                var r = "";
                for (var i = 0; i < l.length; i++) {
                    var ch = l[i];
                    if (map[ch] !== undefined) r += del ? "" : map[ch];
                    else r += ch;
                }
                out.push(r);
            });
        });
        return out.join("<br>");
    }
};

customCommands.rev = {
    about: "rev [file...]<br>&nbsp;&nbsp;Reverse lines character by character.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "rev: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("rev: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").map(function (l) { return l.split("").reverse().join(""); }).join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.tac = {
    about: "tac [file...]<br>&nbsp;&nbsp;Reverse lines of a file.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "tac: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("tac: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").reverse().join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.nl = {
    about: "nl [file...]<br>&nbsp;&nbsp;Number the lines of a file.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "nl: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("nl: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").map(function (l, i) { return String(i + 1).padStart(6) + "\t" + l; }).join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.column = {
    about: "column [-t] [file...]<br>&nbsp;&nbsp;Create a table from input.",
    exe: function (a) {
        var table = false, files = [];
        a.forEach(function (x) { if (x === "-t") table = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "column: no files";
        var rows = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (node) node.contents.split("\n").forEach(function (l) { if (l.trim() !== "") rows.push(l.split(/\s+/)); });
        });
        if (!table) return rows.map(function (r) { return r.join(" "); }).join("<br>");
        var cols = Math.max.apply(null, rows.map(function (r) { return r.length; }));
        var widths = [];
        for (var i = 0; i < cols; i++) widths[i] = Math.max.apply(null, rows.map(function (r) { return (r[i] || "").length; }).concat([0]));
        return rows.map(function (r) {
            var line = [];
            for (var j = 0; j < cols; j++) line.push((r[j] || "").padEnd(widths[j]));
            return line.join("  ");
        }).join("<br>");
    }
};

customCommands.paste = {
    about: "paste [file...]<br>&nbsp;&nbsp;Merge lines of files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "paste: no files";
        var lines = files.map(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            return node ? node.contents.split("\n") : [];
        });
        var max = Math.max.apply(null, lines.map(function (l) { return l.length; }));
        var out = [];
        for (var i = 0; i < max; i++) {
            out.push(lines.map(function (l) { return l[i] || ""; }).join("\t"));
        }
        return out.join("<br>");
    }
};

customCommands.seq = {
    about: "seq LAST<br>&nbsp;&nbsp;Print numbers from 1 to LAST.",
    exe: function (a) {
        var last = parseInt(a[0], 10), step = a[1] ? parseFloat(a[1]) : 1;
        if (isNaN(last)) return "seq: missing operand<br>Usage: seq LAST";
        if (isNaN(step) || step <= 0) return "seq: invalid step value";
        var out = [];
        for (var i = 1; i <= last && out.length < 10000; i += step) out.push(String(Math.round(i * 1000000) / 1000000));
        if (i <= last) out.push("... (output truncated at 10000 lines)");
        return out.join("<br>");
    }
};

customCommands.factor = {
    about: "factor [number]<br>&nbsp;&nbsp;Print the prime factors of a number.",
    exe: function (a) {
        var n = parseInt(a[0], 10);
        if (isNaN(n) || n < 2) return "Usage: factor [number]";
        var n0 = n, factors = [], d = 2;
        while (n > 1) {
            while (n % d === 0) { factors.push(d); n /= d; }
            d++;
            if (d * d > n && n > 1) { factors.push(n); n = 1; break; }
        }
        return n0 + ": " + factors.join(" ");
    }
};

customCommands.tty = {
    about: "tty<br>&nbsp;&nbsp;Print the file name of the terminal.",
    exe: function () { return "/dev/pts/0"; }
};

/* ---------- 权限管理 ---------- */
customCommands.chmod = {
    about: "chmod [MODE] [file...]<br>&nbsp;&nbsp;Change file mode bits.",
    exe: function (a) {
        var mode = a[0], files = a.slice(1);
        if (!files.length || !mode) return "chmod: missing operand";
        if (!/^[d-][rwxsStT-]{9}$/.test(mode) && !/^[0-7]{3,4}$/.test(mode)) return "chmod: invalid mode: '" + mode + "'";
        files.forEach(function (f) { linuxFS.setMode(linuxFS.resolve(f), mode); });
        return "";
    }
};

customCommands.chown = {
    about: "chown [owner] [file...]<br>&nbsp;&nbsp;Change file owner.",
    exe: function (a) {
        var owner = a[0], files = a.slice(1);
        if (!files.length || !owner) return "chown: missing operand";
        files.forEach(function (f) { linuxFS.setOwner(linuxFS.resolve(f), owner); });
        return "";
    }
};

/* ---------- 系统信息 ---------- */
customCommands.uname = {
    about: "uname [OPTION]...<br>&nbsp;&nbsp;Print system information.",
    exe: function (a) {
        var opt = a[0];
        if (!opt || opt === "-s") return "Linux";
        if (opt === "-a") return "Linux arch 5.10.81 #1 SMP PREEMPT Wed Mar 15 2022 x86_64 GNU/Linux";
        if (opt === "-n") return "arch";
        if (opt === "-r") return "5.10.81";
        if (opt === "-v") return "#1 SMP PREEMPT Wed Mar 15 2022";
        if (opt === "-m" || opt === "-p" || opt === "-i") return "x86_64";
        if (opt === "-o") return "GNU/Linux";
        if (opt === "--help") return "Usage: uname [OPTION]...<br>Print certain system information. With no OPTION, same as -s.<br><br>&nbsp;&nbsp;-a, --all&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print all information<br>&nbsp;&nbsp;-s, --kernel-name&nbsp;&nbsp;print the kernel name<br>&nbsp;&nbsp;-n, --nodename&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print the network node hostname<br>&nbsp;&nbsp;-r, --kernel-release&nbsp;print the kernel release<br>&nbsp;&nbsp;-v, --kernel-version&nbsp;print the kernel version<br>&nbsp;&nbsp;-m, --machine&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print the machine hardware name<br>&nbsp;&nbsp;-o, --operating-system&nbsp;print the operating system<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--help&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;display this help and exit<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--version&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;output version information and exit";
        if (opt === "--version") return "uname (GNU coreutils) 9.1 (simulated)";
        return "uname: unrecognized option '" + opt + "'<br>Try 'uname --help' for more information.";
    }
};

customCommands.hostname = {
    about: "hostname<br>&nbsp;&nbsp;Print the system's host name.",
    exe: function () { return "arch"; }
};

customCommands.uptime = {
    about: "uptime<br>&nbsp;&nbsp;Tell how long the system has been running.",
    exe: function () {
        var d = new Date();
        var hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
        return " " + hh + ":" + mm + " up 3 days,  4 users,  load average: 0.08, 0.12, 0.09";
    }
};

customCommands.date = {
    about: "date<br>&nbsp;&nbsp;Print the current date and time.",
    exe: function () { return new Date().toString(); }
};

customCommands.cal = {
    about: "cal [[month] year]<br>&nbsp;&nbsp;Print a calendar.",
    exe: function (a) {
        var now = new Date();
        var year = now.getFullYear(), month = now.getMonth() + 1;
        if (a[0] === "--help" || a[0] === "-h") return "Usage: cal [[month] year]<br>&nbsp;&nbsp;Print a calendar. Without arguments, print the current month.";
        if (a.length >= 1) month = parseInt(a[0], 10);
        if (a.length >= 2) year = parseInt(a[1], 10);
        if (isNaN(month) || month < 1 || month > 12) return "cal: invalid month: '" + a[0] + "' (expected 1-12)";
        if (isNaN(year) || year < 1 || year > 9999) return "cal: invalid year: '" + a[1] + "'";
        var first = new Date(year, month - 1, 1);
        var days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
        var lead = first.getDay();
        var dim = new Date(year, month, 0).getDate();
        var lines = [(month + " " + year).padStart(20), "Su Mo Tu We Th Fr Sa"];
        var row = "";
        for (var i = 0; i < lead; i++) row += "   ";
        for (var day = 1; day <= dim; day++) {
            row += String(day).padStart(3);
            if ((lead + day) % 7 === 0) { lines.push(row); row = ""; }
        }
        if (row.trim()) lines.push(row);
        return lines.join("<br>");
    }
};

customCommands.lscpu = {
    about: "lscpu<br>&nbsp;&nbsp;Display CPU architecture information.",
    exe: function () {
        return "Architecture:            x86_64<br>" +
            "  CPU op-mode(s):        32-bit, 64-bit<br>" +
            "  Address sizes:         48 bits physical, 48 bits virtual<br>" +
            "  Byte Order:            Little Endian<br>" +
            "CPU(s):                 8<br>" +
            "  On-line CPU(s) list:  0-7<br>" +
            "Vendor ID:              GenuineIntel<br>" +
            "  Model name:            Intel(R) Core(TM) i7-12700K<br>" +
            "    CPU family:          6<br>" +
            "    Model:                151<br>" +
            "    Thread(s) per core:  2<br>" +
            "    Core(s) per socket:  4<br>" +
            "    Socket(s):           1<br>" +
            "    Stepping:            2<br>" +
            "CPU max MHz:           5.0000 GHz<br>" +
            "CPU min MHz:           800.0000<br>" +
            "Virtualization:        VT-x<br>" +
            "L1d cache:             32K<br>" +
            "L1i cache:             48K<br>" +
            "L2 cache:              1.3M<br>" +
            "L3 cache:              24M<br>" +
            "NUMA node(s):          1<br>" +
            "NUMA node0 CPU(s):    0-7";
    }
};

customCommands.dmesg = {
    about: "dmesg<br>&nbsp;&nbsp;Print kernel messages.",
    exe: function () {
        return "[    0.000000] Linux version 5.10.81 (build@arch)<br>" +
            "[    0.120000] CPU: Intel(R) Core(TM) processor detected<br>" +
            "[    0.340000] input: AT Translated Set 2 keyboard<br>" +
            "[    1.002000] EXT4-fs (sda1): mounted filesystem<br>" +
            "[    1.150000] systemd[1]: Detected architecture x86-64.";
    }
};

customCommands.free = {
    about: "free [-h]<br>&nbsp;&nbsp;Print amount of free and used memory.",
    exe: function () {
        return "               total        used        free      shared  buff/cache   available<br>" +
            "Mem:        15876MB      4210MB      8901MB       120MB      2765MB      10450MB<br>" +
            "Swap:       2048MB         0MB      2048MB";
    }
};

customCommands.df = {
    about: "df [-h]<br>&nbsp;&nbsp;Report file system disk space usage.",
    exe: function () {
        return "Filesystem     1K-blocks    Used Available Use% Mounted on<br>" +
            "rootfs            30720    8192     20480  29% /<br>" +
            "tmpfs            10240       0     10240   0% /dev/shm<br>" +
            "/dev/sda1         51200   30720     20480  60% /home";
    }
};

customCommands.du = {
    about: "du [-sh] [path]<br>&nbsp;&nbsp;Estimate file space usage.",
    exe: function (a) {
        var summary = false, human = false, path = linuxFS.getCwd();
        a.forEach(function (x) { if (x === "-s" || x === "-sh" || x === "-hs") summary = true; if (x === "-h" || x === "-sh" || x === "-hs") human = true; else if (x.charAt(0) !== "-") path = x; });
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "du: cannot access '" + path + "': No such file or directory";
        function fmt(b) {
            if (!human) return Math.ceil(b / 1024) + "";
            if (b < 1048576) return (b / 1024).toFixed(1) + "K";
            return (b / 1048576).toFixed(1) + "M";
        }
        if (summary) return fmt(linuxFS.sizeOf(node)) + "\t" + path;
        var out = [];
        (function walk(n, p) {
            if (n.type === "d") {
                out.push(fmt(linuxFS.sizeOf(n)) + "\t" + p);
                Object.keys(n.children).sort().forEach(function (c) { walk(n.children[c], p === "/" ? "/" + c : p + "/" + c); });
            }
        })(node, path === "/" ? "/" : path);
        return out.join("<br>");
    }
};

customCommands.ps = {
    about: "ps [-ef]<br>&nbsp;&nbsp;Report a snapshot of current processes.",
    exe: function () {
        return "  PID TTY          TIME CMD<br>" +
            "    1 ?        00:00:02 systemd<br>" +
            "  512 pts/0    00:00:00 bash<br>" +
            "  780 pts/0    00:00:00 ps";
    }
};

customCommands.top = {
    about: "top<br>&nbsp;&nbsp;Display Linux processes (one-shot view).",
    exe: function () {
        return "top - 00:22:38 up 3 days,  4 users,  load average: 0.08, 0.12, 0.09<br>" +
            "Tasks:  87 total,   1 running,  86 sleeping,   0 stopped<br>" +
            "%Cpu(s):  3.2 us,  1.4 sy,  0.0 ni, 95.4 id<br>" +
            "MiB Mem :  15876.0 total,   8901.2 free,   4210.5 used<br>" +
            "  PID USER      PR  NI  VIRT  RES  SHR S %CPU %MEM     TIME+ COMMAND<br>" +
            "  512 root      20   0  1024M  128M   32M S  0.5  0.8   0:00.12 bash<br>" +
            "(press q to quit — simulated one-shot view)";
    }
};

customCommands.kill = {
    about: "kill [-SIGNAL] PID<br>&nbsp;&nbsp;Send a signal to a process.",
    exe: function (a) {
        if (!a.length) return "kill: usage: kill [-SIGNAL] PID";
        return "kill: (" + a[a.length - 1] + ") - No such process (simulated)";
    }
};

customCommands.users = {
    about: "users<br>&nbsp;&nbsp;Print the users currently logged in.",
    exe: function () { return "root"; }
};

customCommands.who = {
    about: "who<br>&nbsp;&nbsp;Show who is logged in.",
    exe: function () {
        return "root     pts/0        2026-12-25 23:50 (192.168.8.130)";
    }
};

customCommands.w = {
    about: "w<br>&nbsp;&nbsp;Show who is logged in and what they are doing.",
    exe: function () {
        return " 00:22:38 up 3 days,  4 users,  load average: 0.08, 0.12, 0.09<br>" +
            "USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT<br>" +
            "root     pts/0    192.168.8.130    23:50    0.00s  0.05s  0.01s w";
    }
};

customCommands.id = {
    about: "id<br>&nbsp;&nbsp;Print user and group IDs.",
    exe: function () { return "uid=0(root) gid=0(root) groups=0(root)"; }
};

customCommands.groups = {
    about: "groups<br>&nbsp;&nbsp;Print the groups a user belongs to.",
    exe: function () { return "root : root"; }
};

customCommands.sudo = {
    about: "sudo [command]<br>&nbsp;&nbsp;Execute a command as another user (root).",
    exe: function (a) {
        if (!a.length) return "usage: sudo command";
        var cmd = a[0].toLowerCase();
        if (commands[cmd]) return "root@" + (linuxFS.getCwd()) + ": " + commands[cmd].exe(a.slice(1));
        return "sudo: " + cmd + ": command not found";
    }
};

customCommands.su = {
    about: "su [user]<br>&nbsp;&nbsp;Change user ID.",
    exe: function (a) { return "Password: " + (a[0] || "root") + " (simulated)"; }
};

customCommands.exit = {
    about: "exit<br>&nbsp;&nbsp;Exit the shell.",
    exe: function () { return "logout<br>(终端会话保持打开，输入任意命令继续练习)"; }
};

customCommands.clear = {
    about: "clear<br>&nbsp;&nbsp;Clear the terminal screen.",
    exe: function () {
        var el = document.getElementById("terminal");
        if (el) el.innerHTML = "";
        return "";
    }
};

/* ---------- 环境变量 ---------- */
var linuxEnv = { HOME: "/root", PATH: "/usr/bin:/bin", USER: "root", LANG: "zh_CN.UTF-8" };

customCommands.env = {
    about: "env<br>&nbsp;&nbsp;Print environment variables.",
    exe: function () {
        return Object.keys(linuxEnv).map(function (k) { return k + "=" + linuxEnv[k]; }).join("<br>");
    }
};

customCommands.export = {
    about: "export [VAR=value]<br>&nbsp;&nbsp;Set environment variables.",
    exe: function (a) {
        if (!a.length) return Object.keys(linuxEnv).map(function (k) { return k + "=" + linuxEnv[k]; }).join("<br>");
        var x = a[0], i = x.indexOf("=");
        if (i < 0) return linuxEnv[x] !== undefined ? "declare -x " + x + "=\"" + linuxEnv[x] + "\"" : "";
        linuxEnv[x.slice(0, i)] = x.slice(i + 1);
        return "";
    }
};

customCommands.unset = {
    about: "unset VAR<br>&nbsp;&nbsp;Remove environment variables.",
    exe: function (a) { if (a[0]) delete linuxEnv[a[0]]; return ""; }
};

/* ---------- 网络（模拟） ---------- */
customCommands.ping = {
    about: "ping [-c count] host<br>&nbsp;&nbsp;Send ICMP ECHO_REQUEST packets to hosts.",
    exe: function (a) {
        var count = 4, host = "127.0.0.1";
        for (var i = 0; i < a.length; i++) { if (a[i] === "-c") count = parseInt(a[++i], 10) || 4; else if (a[i].charAt(0) !== "-") host = a[i]; }
        if (count < 1) count = 1;
        if (count > 20) count = 20;
        var out = ["PING " + host + " (" + host + ") 56(84) bytes of data."];
        for (var j = 0; j < count; j++) out.push("64 bytes from " + host + ": icmp_seq=" + (j + 1) + " ttl=64 time=" + (5 + ((j * 7) % 13)) + "." + ((j * 3) % 9) + " ms");
        out.push("", "--- " + host + " ping statistics ---", count + " packets transmitted, " + count + " received, 0% packet loss, time " + (count * 11) + "ms");
        return out.join("<br>");
    }
};

customCommands.wget = {
    about: "wget [url]<br>&nbsp;&nbsp;The non-interactive network downloader (simulated).",
    exe: function (a) {
        var url = a.filter(function (x) { return x.indexOf("http") === 0; })[0];
        if (!url) return "wget: missing URL<br>Usage: wget [url]";
        var d = new Date();
        return "--" + d.toISOString().slice(0, 19).replace("T", " ") + "--  " + url + "<br>" +
            "Resolving example.com... 93.184.216.34<br>" +
            "Connecting to example.com|93.184.216.34|:443... connected.<br>" +
            "HTTP request sent, awaiting response... 200 OK<br>" +
            "Length: 1048576 (1.0M) [application/zip]<br>" +
            "Saving to: 'file.zip'<br><br>" +
            "file.zip        100%[===============>]   1.00M  12.5MB/s  in 0.08s<br><br>" +
            d.toISOString().slice(0, 19).replace("T", " ") + " (12.5 MB/s) - 'file.zip' saved [1048576/1048576]";
    }
};

customCommands.curl = {
    about: "curl [url]<br>&nbsp;&nbsp;Transfer data from or to a server (simulated).",
    exe: function (a) {
        var url = a.filter(function (x) { return x.indexOf("http") === 0; })[0];
        if (!url) return "curl: no URL specified!<br>Usage: curl [url]";
        return "  % Total    % Received % Xferd  Average Speed   Time    Time Time  Current<br>" +
            "                                 Dload  Upload Total   Spent    Left  Speed<br>" +
            "<hr><br>" +
            "  0     0    0     0    0     0      0      0 --:--:--  0:00:01 --:--:--     0<br>" +
            "100 10485k  100 10485k    0     0  13106      0  0:00:01  0:00:01 --:--:-- 13106<br>" +
            "HTTP/1.1 200 OK<br>Content-Type: text/html";
    }
};

customCommands.ifconfig = {
    about: "ifconfig<br>&nbsp;&nbsp;Configure a network interface (display).",
    exe: function () {
        return "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500<br>" +
            "        inet 192.168.8.130  netmask 255.255.255.0  broadcast 192.168.8.255<br>" +
            "        ether ac:33:28:39:6a:24  txqueuelen 1000  (Ethernet)<br><br>" +
            "wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500<br>" +
            "        inet 192.168.8.131  netmask 255.255.255.0  broadcast 192.168.8.255<br>" +
            "        ether 14:d8:81:72:ce:fc  txqueuelen 1000  ( Wireless Ethernet )";
    }
};

customCommands.ip = {
    about: "ip addr<br>&nbsp;&nbsp;Show or manage devices, routing tables, etc.",
    exe: function () {
        return "1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN<br>" +
            "    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00<br>" +
            "    inet 127.0.0.1/8 scope host lo<br>" +
            "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP<br>" +
            "    link/ether ac:33:28:39:6a:24 brd ff:ff:ff:ff:ff:ff<br>" +
            "    inet 192.168.8.130/24 brd 192.168.8.255 scope global eth0";
    }
};

customCommands.netstat = {
    about: "netstat<br>&nbsp;&nbsp;Print network connections and routing tables (simulated).",
    exe: function () {
        return "Active Internet connections (w/o servers)<br>" +
            "Proto Recv-Q Send-Q Local Address           Foreign Address         State       <br>" +
            "tcp        0      0 192.168.8.130:22      10.0.0.5:52344      ESTABLISHED <br>" +
            "tcp        0      0 192.168.8.130:443     203.0.113.9:61234     TIME_WAIT   <br>" +
            "udp        0      0 192.168.8.130:68      0.0.0.0:*                           ";
    }
};

/* ---------- 压缩打包（模拟） ---------- */
customCommands.tar = {
    about: "tar [-c|x|z]vf archive.tar [files...]<br>&nbsp;&nbsp;The archiving utility (simulated).",
    exe: function (a) {
        var mode = "", verbose = false, archive = null, files = [];
        a.forEach(function (x) {
            if (x.indexOf("-") === 0) {
                x.slice(1).split("").forEach(function (c) {
                    if ("cxztv".indexOf(c) >= 0) mode += c;
                    if (c === "v") verbose = true;
                    if (c === "f") archive = a[a.indexOf(x) + 1];
                });
            } else if (x.charAt(0) !== "-") files.push(x);
        });
        if (!archive) return "tar: Missing archive name<br>Usage: tar [-c|x|t]vf archive.tar [files...]";
        files = files.filter(function (f) { return f !== archive; });
        if (mode.indexOf("c") >= 0) {
            var out = "tar: " + archive + " created";
            if (verbose) files.forEach(function (f) { out += "<br>" + f + " added to archive"; });
            return out;
        }
        if (mode.indexOf("t") >= 0) {
            return "file1.txt<br>file2.txt<br>docs/ok.txt (simulated listing of " + archive + ")";
        }
        if (mode.indexOf("x") >= 0) {
            var out2 = "tar: " + archive + " extracted";
            if (verbose) files.forEach(function (f) { out2 += "<br>x " + f; });
            return out2;
        }
        return "tar: You must specify one of the '-ctx' options<br>Usage: tar [-c|x|t]vf archive.tar [files...]";
    }
};

customCommands.zip = {
    about: "zip archive.zip [files...]<br>&nbsp;&nbsp;Package and compress files (simulated).",
    exe: function (a) {
        if (a.length < 2) return "zip: archive name missing";
        return "  adding: " + a.slice(1).join(", ") + " (deflated 62%)";
    }
};

customCommands.unzip = {
    about: "unzip archive.zip<br>&nbsp;&nbsp;Extract files from archive (simulated).",
    exe: function (a) {
        if (!a.length) return "unzip: cannot find or open archive.zip";
        return "Archive:  " + a[0] + "<br>" + "  inflating: file1.txt<br>  inflating: file2.txt";
    }
};

customCommands.gzip = {
    about: "gzip [file]<br>&nbsp;&nbsp;Compress files (simulated).",
    exe: function (a) {
        if (!a.length) return "gzip: missing operand";
        return a[0] + " compressed to " + a[0] + ".gz (simulated)";
    }
};

/* ---------- 帮助 ---------- */
customCommands.man = {
    about: "man [command]<br>&nbsp;&nbsp;Display the manual page for a command.",
    exe: function (a) {
        if (!a.length) return "What manual page do you want?";
        var c = a[0].toLowerCase();
        if (commands[c]) return commands[c].about.replace(/<br>/g, "\n").replace(/&nbsp;&nbsp;/g, "    ");
        return "No manual entry for " + c;
    }
};

customCommands.type = {
    about: "type [command]<br>&nbsp;&nbsp;Show how a command would be interpreted.",
    exe: function (a) {
        var c = a[0];
        if (!c) return "Usage: type [command]";
        if (commands[c.toLowerCase()]) return "type: " + c + ": shell built-in (simulated)";
        return "type: " + c + ": not found";
    }
};

customCommands.whereis = {
    about: "whereis [command]<br>&nbsp;&nbsp;Locate the binary, source, and manual pages.",
    exe: function (a) {
        var c = a[0];
        if (!c) return "Usage: whereis [command]";
        if (commands[c.toLowerCase()]) return c + ": /usr/bin/" + c + " /usr/share/man/man1/" + c + ".1.gz";
        return c + ":";
    }
};

/* ---------- 小工具 ---------- */
customCommands.bc = {
    about: "bc [expression]<br>&nbsp;&nbsp;An arbitrary precision calculator language.",
    exe: function (a) {
        var expr = a.join(" ").replace(/;/g, "");
        if (!expr) return "Usage: bc [expression]<br>&nbsp;&nbsp;e.g. bc 1+2, bc 2*3+4";
        if (!/^[\d\s+\-*/().%^]+$/.test(expr)) return "bc: syntax error: illegal character";
        try {
            var e = expr.replace(/\^/g, "**");
            var v = Function('"use strict";return (' + e + ")")();
            if (typeof v !== "number" || isNaN(v)) return "bc: syntax error";
            if (!isFinite(v)) return "bc: divide by zero";
            return String(Math.round(v * 1000000) / 1000000);
        } catch (err) { return "bc: syntax error"; }
    }
};

customCommands.xargs = {
    about: "xargs [command]<br>&nbsp;&nbsp;Build and execute command lines from standard input (simulated).",
    exe: function (a) { return "(simulated) " + a.join(" "); }
};

customCommands.tee = {
    about: "tee [-a] [file]<br>&nbsp;&nbsp;Read from stdin and write to files and stdout (simulated).",
    exe: function (a) {
        var append = false, file = null, text = [];
        a.forEach(function (x) { if (x === "-a") append = true; else if (x.charAt(0) !== "-") { if (file === null) file = x; else text.push(x); } });
        if (file) {
            linuxFS.writeFile(linuxFS.resolve(file), text.join(" "), append);
            return text.join(" ");
        }
        return "Usage: tee [-a] [file] [text...]";
    }
};

/* ---------- 常用命令补充 ---------- */
customCommands.bash = {
    about: "bash<br>&nbsp;&nbsp;GNU Bourne-Again SHell (simulated).",
    exe: function () { return "GNU bash, version 5.1.16(1)-release (x86_64-pc-linux-gnu)<br>These shell commands are defined internally.  Type 'help' to see this list."; }
};
customCommands.sh = { about: "sh<br>&nbsp;&nbsp;The Bourne shell (simulated).", exe: function () { return "GNU bash, version 5.1.16(1)-release (x86_64-pc-linux-gnu)"; } };

customCommands.more = {
    about: "more [file...]<br>&nbsp;&nbsp;File perusal filter (simulated).",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "Usage: more [-cil] [+cmd] [+linenum] [+/\x22/pattern/] [+linenum] [file ...]";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "more: " + files[0] + ": No such file or directory";
        if (node.type === "d") return files[0] + ": Is a directory";
        return "--More--(" + (node.contents.length / 40 | 0) + "%)<br>" + node.contents;
    }
};
customCommands.less = {
    about: "less [file...]<br>&nbsp;&nbsp;Opposite of more (simulated).",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "Usage: less [-EFIMmNSRh~] [+cmd] [+linenum] [+/\x22pattern/\x22] [file ...]";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "less: " + files[0] + ": No such file or directory";
        if (node.type === "d") return files[0] + ": Is a directory";
        return node.contents;
    }
};
customCommands.nano = {
    about: "nano [file]<br>&nbsp;&nbsp;Small friendly editor (simulated).",
    exe: function (a) { return "GNU nano, version 6.2 (simulated)<br>File: " + (a[a.length - 1] || "new file") + "<br>(编辑器模拟 — 用真实编辑器练习更高效)"; }
};
customCommands.vim = {
    about: "vim [file]<br>&nbsp;&nbsp;Vi IMproved (simulated).",
    exe: function (a) { return "VIM - Vi IMproved 8.2 (simulated)<br>File: " + (a[a.length - 1] || "new file") + "<br>(编辑器模拟)"; }
};
customCommands.vi = { about: "vi [file]<br>&nbsp;&nbsp;Vi IMproved (simulated).", exe: function (a) { return "VIM - Vi IMproved 8.2 (simulated)"; } };
customCommands.emacs = {
    about: "emacs [file]<br>&nbsp;&nbsp;The extensible self-documenting text editor (simulated).",
    exe: function () { return "GNU Emacs 28.2 (simulated) — type 'C-x C-c' to exit (not really)"; }
};
customCommands.htop = {
    about: "htop<br>&nbsp;&nbsp;Interactive process viewer (one-shot view).",
    exe: function () {
        return "htop " + new Date().toString().slice(17, 25) + " up 3 days,  4 users,  load average: 0.08, 0.12, 0.09<br>" +
            " 1  [128]  0.0  bash<br>" +
            " 87  [  0]  0.0  htop<br>" +
            "(交互式进程查看器 — 这里显示一次性快照)";
    }
};
customCommands.btop = { about: "btop<br>&nbsp;&nbsp;Top with graphs (simulated).", exe: function () { return customCommands.htop.exe([]); } };
customCommands.atop = { about: "atop<br>&nbsp;&nbsp;Advanced system and process monitor (simulated).", exe: function () { return customCommands.htop.exe([]); } };

customCommands.python = {
    about: "python [file]<br>&nbsp;&nbsp;Interactive high-level language (simulated).",
    exe: function () { return "Python 3.10.9 (main, simulated, x86_64) [GCC 11.2.0] on linux<br>Type \"help\", \"copyright\", \"credits\" or \"license\" for more information.<br>(交互模式模拟 — 退出输入 exit())"; }
};
customCommands.python3 = customCommands.python;
customCommands.node = {
    about: "node [file]<br>&nbsp;&nbsp;JavaScript runtime (simulated).",
    exe: function () { return "v20.11.1 (simulated)<br>Welcome to Node.js v20.11.1.<br>Type '.help' for more information. (模拟)"; }
};
customCommands.perl = { about: "perl [file]<br>&nbsp;&nbsp;Practical Extraction and Report Language (simulated).", exe: function () { return "This is perl 5, version 36, subversion 0 (x86_64-linux-gnu) (simulated)"; } };
customCommands.ruby = { about: "ruby [file]<br>&nbsp;&nbsp;Powerful scripting language (simulated).", exe: function () { return "ruby 3.2.2 (simulated) (x86_64-linux-gnu)"; } };
customCommands.php = { about: "php [file]<br>&nbsp;&nbsp;Hypertext Preprocessor (simulated).", exe: function () { return "PHP 8.2.15 (cli) (simulated) (built: simulated)"; } };
customCommands.awk = { about: "awk [pattern] [file]<br>&nbsp;&nbsp;Text scanning and processing language.", exe: function (a) {
    var pat = a[0] || "/./";
    var files = a.filter(function (x, i) { return i > 0 && x.charAt(0) !== "-" && !/^[\/]/.test(x) === false || (i > 0 && x.charAt(0) !== "-"); });
    files = a.slice(1).filter(function (x) { return x.charAt(0) !== "-"; });
    if (!files.length) return "Usage: awk [OPTIONS] 'program' [file ...]";
    var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
    if (!node) return "awk: fatal: cannot open file '" + files[0] + "' for reading: No such file or directory";
    if (node.type === "d") return "awk: fatal: cannot open file '" + files[0] + "' for reading: Is a directory";
    return node.contents.split("\n").filter(function (l) { return l.trim() !== ""; }).slice(0, 5).join("<br>");
} };
customCommands.sed = {
    about: "sed [-i] 's/pat/repl/' [file...]<br>&nbsp;&nbsp;Stream editor (basic simulation).",
    exe: function (a) {
        var pos = a.filter(function (x) { return x.charAt(0) !== "-"; });
        var expr = pos[0];
        var files = pos.slice(1);
        if (!expr || !files.length) return "Usage: sed [-i] 's/pat/repl/g' file";
        var m = expr.match(/^s\/(.*)\/(.*)\/(g?)$/);
        if (!m) return "sed: unrecognized command: " + expr;
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "sed: can't read " + files[0] + ": No such file or directory";
        if (node.type === "d") return "sed: couldn't edit " + files[0] + ": Is a directory";
        return node.contents.split("\n").map(function (l) {
            if (m[3] === "g") return l.split(m[1]).join(m[2]);
            var i = l.indexOf(m[1]);
            return i < 0 ? l : l.slice(0, i) + m[2] + l.slice(i + m[1].length);
        }).join("<br>");
    }
};

customCommands.gcc = {
    about: "gcc [file]<br>&nbsp;&nbsp;GNU C Compiler (simulated).",
    exe: function (a) {
        if (a[0] === "--version" || a[0] === "-v") return "gcc (GCC) 13.2.0 (simulated)";
        var file = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "main.c";
        return "gcc: 模拟编译 " + file + "<br>" +
            "cc1: 编译完成<br>" +
            "collect2: 链接完成<br>" +
            "ld: 生成 a.out (模拟) — 真机练习请装 gcc";
    }
};
customCommands.gpp = { about: "g++ [file]<br>&nbsp;&nbsp;GNU C++ Compiler (simulated).", exe: function (a) { return "g++: 模拟编译 " + (a[a.length - 1] || "main.cpp") + " (真机练习请装 g++)"; } };
customCommands.make = {
    about: "make [target]<br>&nbsp;&nbsp;GNU make utility (simulated).",
    exe: function () { return "make: 'Makefile' 未找到 — 模拟构建完成<br>(创建真实 Makefile 后练习 make 更有意义)"; }
};
customCommands.cmake = { about: "cmake [path]<br>&nbsp;&nbsp;Cross-Platform Make (simulated).", exe: function () { return "-- Configuring done (simulated)<br>-- Generating done (simulated)<br>-- Build files have been written to: /build"; } };
customCommands.gdb = { about: "gdb [file]<br>&nbsp;&nbsp;GNU Debugger (simulated).", exe: function () { return "GNU gdb (Ubuntu 12.1-0) (simulated)<br>Missing separate debuginfo, try: run 'debuginfod-find ...'<br>(gdb) quit"; } };

customCommands.git = {
    about: "git [command]<br>&nbsp;&nbsp;The stupid content tracker (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase();
        if (cmd === "status") return "On branch master<br>nothing to commit, working tree clean";
        if (cmd === "log") return "commit 4a9cfd9744090dcd90ab023822eb84e632779163 (HEAD -> master)<br>Author: root <root@arch><br>Date:   Sat Dec 26 00:00:00 2026 +0800<br><br>    init";
        if (cmd === "add") return "模拟添加文件到暂存区";
        if (cmd === "commit") return "[master 4a9cfd9] 模拟提交<br> 1 file changed, 1 insertion(+)";
        if (cmd === "push") return "To github.com:kunge520/kunge520.github.io.git<br>   9b96385..4f357a9  main -> main (模拟)";
        if (cmd === "clone") return "Cloning into '" + (a[a.length - 1] || "repo") + "'...<br>remote: Enumerating objects: 12, done.<br>模拟克隆完成";
        if (cmd === "branch") return "* main";
        if (cmd === "remote") return "origin\thttps://github.com/kunge520/kunge520.github.io.git (fetch)<br>origin\thttps://github.com/kunge520/kunge520.github.io.git (push)";
        return "git version 2.39.2 (simulated)<br>用法: git status / log / add / commit / push / clone";
    }
};
customCommands.npm = {
    about: "npm [command]<br>&nbsp;&nbsp;Node package manager (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase();
        if (cmd === "--version" || cmd === "-v" || cmd === "version") return "10.2.4 (simulated)";
        if (cmd === "install" || cmd === "i") {
            var pkg = a[a.length - 1] || ".";
            return "npm WARN deprecated模拟安装 " + pkg + "<br>added 128 packages in 4s<br>32 packages are looking for funding";
        }
        if (cmd === "run") return "> " + (a[1] || "start") + "<br>模拟运行脚本";
        return "npm warn Unknown user command<br>npm 10.2.4 — 用法: npm install / npm run";
    }
};
customCommands.pip = {
    about: "pip [command]<br>&nbsp;&nbsp;Python package installer (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase();
        if (cmd === "install") return "Collecting " + (a[1] || "pkg") + "<br>  Downloading<br>Installing collected packages: success (模拟)";
        return "pip 23.3.2 from /usr/lib/python3.10/site-packages/pip (python 3.10)<br>用法: pip install <package>";
    }
};
customCommands.pip3 = customCommands.pip;
customCommands.cargo = {
    about: "cargo [command]<br>&nbsp;&nbsp;Rust package manager (simulated).",
    exe: function (a) {
            var cmd = (a[0] || "").toLowerCase();
            if (cmd === "build") return "   Compiling app v0.1.0<br>    Finished dev [unoptimized + debuginfo] target(s) in 1.01s";
            if (cmd === "run") return "    Finished dev profile<br>     Running `target/debug/app`<br>Hello, world!";
            return "cargo 1.75.0 — 用法: cargo build / cargo run";
        }
    };
customCommands.go = {
    about: "go [command]<br>&nbsp;&nbsp;Go toolchain (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase();
        if (cmd === "version") return "go version go1.21.5 linux/amd64 (simulated)";
        if (cmd === "run") return "$ go run main.go<br>模拟程序输出";
        return "go 1.21.5 (simulated) — 用法: go run main.go";
    }
};

customCommands.docker = {
    about: "docker [command]<br>&nbsp;&nbsp;Container engine (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase();
        if (cmd === "ps") return "CONTAINER ID   IMAGE          STATUS          PORTS                    NAMES<br>4a9cfd97        nginx:latest    Up 3 days       0.0.0.0:80->80/tcp    web";
        if (cmd === "images") return "REPOSITORY       TAG       IMAGE ID       CREATED        SIZE<br>nginx           latest    6a5f9c2d1e3f    3 days ago     142MB";
        if (cmd === "version") return "Docker version 24.0.7, build afdd53b (simulated)";
        if (cmd === "run" || cmd === "build") return "模拟构建/运行容器成功";
        return "模拟 Docker 环境 — 用法: docker ps / images / run";
    }
};
customCommands.composer = { about: "composer [command]<br>&nbsp;&nbsp;PHP dependency manager (simulated).", exe: function () { return "Composer version 2.6.5 (simulated)"; } };
customCommands.yarn = { about: "yarn [command]<br>&nbsp;&nbsp;Alternative JS package manager (simulated).", exe: function () { return "1.22.21 (simulated)"; } };

customCommands.systemctl = {
    about: "systemctl [command] [unit]<br>&nbsp;&nbsp;Control systemd services (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "").toLowerCase(), unit = (a[1] || "").toLowerCase();
        if (cmd === "status") return "● " + (unit || "sshd.service") + " - loaded; enabled; vendor preset: enabled<br>     Active: active (running) since Sat 2026-12-26 00:00:00 CST; 3 days ago<br>   Main PID: 512 (sshd)";
        if (cmd === "list-units") return "UNIT              LOAD      ACTIVE   SUB       DESCRIPTION<br>sshd.service      loaded    active   running   OpenSSH server daemon<br>cron.service      loaded    active   running   Command scheduler";
        if (cmd === "start" || cmd === "stop" || cmd === "restart") return "模拟" + cmd + " " + (unit || "service") + " 完成";
        return "systemd 259 (simulated) — 用法: systemctl status sshd";
    }
};
customCommands.service = {
    about: "service [unit] [action]<br>&nbsp;&nbsp;SysV service manager (simulated).",
    exe: function (a) { return "正在模拟 " + (a[1] || "status") + " " + (a[0] || "service") + " ..."; }
};
customCommands.journalctl = {
    about: "journalctl [options]<br>&nbsp;&nbsp;Query systemd journal (simulated).",
    exe: function () {
        return "-- Logs begin at Sat 2026-12-26 00:00:00 CST --<br>" +
            "Dec 26 00:00:00 arch systemd[1]: Started Session 512 of user root.<br>" +
            "Dec 26 00:00:01 arch sshd[520]: Server listening on 0.0.0.0 port 22.<br>" +
            "-- Logs end at " + new Date().toString().slice(0, 24) + " --";
    }
};
customCommands.crontab = {
    about: "crontab [-e|-l]<br>&nbsp;&nbsp;Clock daemon table (simulated).",
    exe: function (a) {
        if (a.indexOf("-l") >= 0) return "no crontab for root";
        if (a.indexOf("-e") >= 0) return "模拟打开 crontab 编辑器 (simulated)";
        return "install - remove - edit - list root's crontab (simulated)";
    }
};
customCommands.at = { about: "at [time]<br>&nbsp;&nbsp;Queue jobs for later execution (simulated).", exe: function () { return "job 1 at 模拟时间<br>(模拟计划任务)"; } };

customCommands.passwd = {
    about: "passwd [user]<br>&nbsp;&nbsp;Change user password (simulated).",
    exe: function (a) {
        return "模拟修改 " + (a[0] || "root") + " 密码 — 真机改密请在真实系统上操作";
    }
};
customCommands.useradd = {
    about: "useradd [options] user<br>&nbsp;&nbsp;Create a new user (simulated).",
    exe: function (a) {
        var user = a.filter(function (x) { return x.charAt(0) !== "-"; })[0] || "newuser";
        linuxFS.mkdirP("/home/" + user);
        return "模拟创建用户 " + user + " (home 目录已建)";
    }
};
customCommands.adduser = customCommands.useradd;
customCommands.groupadd = {
    about: "groupadd [group]<br>&nbsp;&nbsp;Create group (simulated).",
    exe: function (a) { return "模拟创建组 " + (a[a.length - 1] || "newgroup"); }
};
customCommands.visudo = { about: "visudo<br>&nbsp;&nbsp;Edit sudoers (simulated).", exe: function () { return "模拟打开 /etc/sudoers 编辑器"; } };

customCommands.last = {
    about: "last [user]<br>&nbsp;&nbsp;Show login records (simulated).",
    exe: function () {
        return "root     pts/0        192.168.8.130    Sat Dec 26 00:00   still logged in<br>" +
            "reboot  system boot 5.10.81           Sat Dec 26 00:00   still running<br><br>" +
            "wtmp begins Sat Dec 26 00:00:00 2026";
    }
};
customCommands.finger = {
    about: "finger [user]<br>&nbsp;&nbsp;Show user information (simulated).",
    exe: function () {
        return "Login: root                          Name: root<br>" +
            "Directory: /root                     Shell: /bin/bash<br>" +
            "Office: 192.168.8.130                Last login Sat Dec 26 00:00:00 2026";
    }
};
customCommands.lsof = {
    about: "lsof [options]<br>&nbsp;&nbsp;List open files (simulated).",
    exe: function () {
        return "COMMAND   PID  USER   FD   TYPE DEVICE SIZE/OFF NODE NAME<br>" +
            "bash     512  root  cwd   DIR    259,2     4096    2 /root<br>" +
            "sshd     520  root    3u  IPv4  0x5c2...      0t0  TCP *:ssh (LISTEN)";
    }
};
customCommands.pgrep = {
    about: "pgrep [pattern]<br>&nbsp;&nbsp;Look up processes (simulated).",
    exe: function (a) { return "512"; }
};
customCommands.pidof = {
    about: "pidof [process]<br>&nbsp;&nbsp;Find process ID (simulated).",
    exe: function (a) {
        if (!a[0]) return "Usage: pidof [process]";
        return a[0] === "bash" ? "512" : "pidof: no process named '" + a[0] + "' (simulated)";
    }
};
customCommands.killall = {
    about: "killall [process]<br>&nbsp;&nbsp;Kill processes by name (simulated).",
    exe: function (a) { return "模拟终止进程: " + (a[0] || "process"); }
};
customCommands.nproc = { about: "nproc<br>&nbsp;&nbsp;Print number of available processors.", exe: function () { return "8"; } };
customCommands.arch = { about: "arch<br>&nbsp;&nbsp;Print architecture.", exe: function () { return "x86_64"; } };
customCommands.hostid = { about: "hostid<br>&nbsp;&nbsp;Print numeric host ID.", exe: function () { return "a1b2c3d4"; } };
customCommands.domainname = { about: "domainname<br>&nbsp;&nbsp;Print NIS domain name.", exe: function () { return "(none)"; } };
customCommands.dnsdomainname = { about: "dnsdomainname<br>&nbsp;&nbsp;Print DNS domain name.", exe: function () { return "(none)"; } };
customCommands.printenv = { about: "printenv [var]<br>&nbsp;&nbsp;Print environment variables.", exe: function (a) {
    if (a[0]) return linuxEnv[a[0]] !== undefined ? linuxEnv[a[0]] : "";
    return Object.keys(linuxEnv).map(function (k) { return k + "=" + linuxEnv[k]; }).join("<br>");
} };

customCommands.mount = {
    about: "mount [source] [dir]<br>&nbsp;&nbsp;Mount filesystem (simulated).",
    exe: function () {
        return "Filesystem         1K-blocks    Used Available Use% Mounted on<br>" +
            "rootfs            30720    8192     20480  29% /<br>" +
            "/dev/sda1         51200   30720     20480  60% /home<br>" +
            "/dev/sdb1         204800  102400    102400  50% /mnt/data (simulated)";
    }
};
customCommands.umount = {
    about: "umount [dir]<br>&nbsp;&nbsp;Unmount filesystem (simulated).",
    exe: function (a) { return "模拟卸载 " + (a[0] || "device") + " 完成"; }
};
customCommands.lsblk = {
    about: "lsblk [options]<br>&nbsp;&nbsp;List block devices (simulated).",
    exe: function () {
        return "NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS<br>" +
            "sda      8:0    0   50G  0 disk <br>" +
            "├─sda1   8:1    0   20G  0 part /<br>" +
            "├─sda2   8:2    0   10G  0 part /home<br>" +
            "└─sda3   8:3    0   20G  0 part [SWAP]<br>" +
            "sdb      8:16   0  200G  0 disk /mnt/data<br>" +
            "sr0     11:0    1  1024M  0 rom";
    }
};
customCommands.lspci = {
    about: "lspci [options]<br>&nbsp;&nbsp;List PCI devices (simulated).",
    exe: function () {
        return "00:00.0 Host bridge: Intel Corporation Device 467d<br>" +
            "00:02.0 VGA compatible controller: Intel Corporation Device 4680 (rev 0c)<br>" +
            "00:14.0 USB controller: Intel Corporation Device 43ed<br>" +
            "00:1f.0 ISA bridge: Intel Corporation Device 467d<br>" +
            "02:00.0 Ethernet controller: Realtek RTL8125 2.5GbE";
    }
};
customCommands.lsusb = {
    about: "lsusb<br>&nbsp;&nbsp;List USB devices (simulated).",
    exe: function () {
        return "Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub<br>" +
            "Bus 002 Device 002: ID 8086:0024 Intel Bluetooth<br>" +
            "Bus 003 Device 003: ID 0bda:8153 Realtek USB 10/100/1000 LAN<br>" +
            "Bus 004 Device 004: ID 046d:c52b Logitech Unifying Receiver";
    }
};
customCommands.blkid = {
    about: "blkid<br>&nbsp;&nbsp;Locate block devices (simulated).",
    exe: function () {
        return "/dev/sda1: UUID=\"a1b2c3d4-5678-90ef\" TYPE=\"ext4\" PARTUUID=\"1111-2222\"<br>" +
            "/dev/sda2: UUID=\"b2c3d4e5-6789-01ab\" TYPE=\"swap\"<br>" +
            "/dev/sdb1: UUID=\"c3d4e5f6-89ab-cdef\" TYPE=\"ext4\"";
    }
};
customCommands.fdisk = {
    about: "fdisk [-l] [device]<br>&nbsp;&nbsp;Partition table manipulator (simulated).",
    exe: function () {
        return "Disk /dev/sda: 50 GiB, 53687091200 bytes, 104857600 sectors<br>" +
            "Units: sectors of 1 * 512 = 512 bytes<br>" +
            "Device     Boot    Start       End   Sectors  Size Id Type<br>" +
            "/dev/sda1  *        2048 41945087 41943040   20G 83 Linux<br>" +
            "/dev/sda2       41945088 62914559 20969472   10G 82 Linux swap<br>" +
            "/dev/sda3       62914560 104857599 41943040   20G 83 Linux";
    }
};
customCommands.vmstat = {
    about: "vmstat [delay] [count]<br>&nbsp;&nbsp;Virtual memory statistics (simulated).",
    exe: function () {
        return "procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----<br>" +
            " r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st<br>" +
            " 1  0      0 9123456 245760 2832384    0    0    12    8  245  512  3  1 96  0  0";
    }
};
customCommands.iostat = {
    about: "iostat<br>&nbsp;&nbsp;CPU and I/O statistics (simulated).",
    exe: function () {
        return "Linux 5.10.81 (arch)  12/26/2026  _x86_64_  (8 CPU)<br><br>" +
            "avg-cpu:  %user   %nice %system %iowait  %steal   %idle<br>" +
            "           3.20    0.00    1.40    0.00    0.00   95.40<br><br>" +
            "Device             tps    kB_read/s    kB_wrtn/s<br>" +
            "sda               12.50        24.00        16.00";
    }
};
customCommands.mpstat = {
    about: "mpstat<br>&nbsp;&nbsp;CPU statistics (simulated).",
    exe: function () {
        return "Linux 5.10.81 (arch)  12/26/2026  _x86_64_  (8 CPU)<br><br>" +
            "10:00:01 AM  CPU    %usr   %nice    %sys  %irq  %soft  %steal   %guest  %gnice   %idle<br>" +
            "10:00:01 AM  all    3.20      0.00    1.40    0.00    0.10    0.00      0.00      0.00   95.30";
    }
};
customCommands.sar = {
    about: "sar [-u]<br>&nbsp;&nbsp;Collect and report system activity (simulated).",
    exe: function () {
        return "Linux 5.10.81 (arch)  12/26/2026  _x86_64_  (8 CPU)<br><br>" +
            "01:00:01        CPU     %user     %nice   %system   %iowait    %steal     %idle<br>" +
            "01:10:01        all      2.85      0.00      1.32      0.00      0.00     95.83";
    }
};

customCommands.nice = {
    about: "nice [-n N] [command]<br>&nbsp;&nbsp;Run a program with modified priority (simulated).",
    exe: function (a) {
        var n = a.indexOf("-n") >= 0 ? a[a.indexOf("-n") + 1] : "10";
        return "模拟以 nice 值 " + n + " 运行: " + (a.filter(function (x) { return x.charAt(0) !== "-"; }).pop() || "command");
    }
};
customCommands.renice = {
    about: "renice [-n] [-g|-p] ID<br>&nbsp;&nbsp;Change priority of a process (simulated).",
    exe: function () { return "模拟修改进程优先级完成"; }
};
customCommands.nohup = {
    about: "nohup [command]<br>&nbsp;&nbsp;Run command immune to hangup (simulated).",
    exe: function (a) { return "模拟后台运行: " + (a[0] || "command") + "<br>nohup: ignoring input and appending output to 'nohup.out'"; }
};
customCommands.watch = {
    about: "watch [command]<br>&nbsp;&nbsp;Run command repeatedly (one-shot simulated).",
    exe: function (a) { return "每 2 秒重复: " + (a[0] || "command") + " (交互式 watch 模拟一次)"; }
};
customCommands.screen = { about: "screen [session]<br>&nbsp;&nbsp;Terminal multiplexer (simulated).", exe: function () { return "模拟终端多路复用 — 真机练习装 screen/tmux"; } };
customCommands.tmux = { about: "tmux [session]<br>&nbsp;&nbsp;Terminal multiplexer (simulated).", exe: function () { return "模拟终端多路复用 — 真机练习装 tmux"; } };

customCommands.shuf = {
    about: "shuf [file]<br>&nbsp;&nbsp;Generate random permutations (simulated).",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "0 5 3 1 4 2 (模拟随机)";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node || node.type === "d") return "";
        var lines = node.contents.split("\n").filter(function (l) { return l.trim() !== ""; });
        for (var i = lines.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = lines[i]; lines[i] = lines[j]; lines[j] = t;
        }
        return lines.join("<br>");
    }
};
customCommands.fold = {
    about: "fold [-w W] [file...]<br>&nbsp;&nbsp;Wrap each input line to width W.",
    exe: function (a) {
        var w = 80, files = [], i, x;
        for (i = 0; i < a.length; i++) { x = a[i]; if (x === "-w") w = parseInt(a[++i], 10) || 80; else if (x.charAt(0) !== "-") files.push(x); }
        if (!files.length) return "fold: missing operand<br>Usage: fold [-w W] [file...]";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "fold: " + files[0] + ": No such file or directory";
        if (node.type === "d") return "fold: " + files[0] + ": Is a directory";
        var out = [];
        node.contents.split("\n").forEach(function (l) {
            if (l === "") { out.push(""); return; }
            for (var p = 0; p < l.length; p += w) out.push(l.slice(p, p + w));
        });
        return out.join("<br>");
    }
};
customCommands.fmt = {
    about: "fmt [-w W] [file...]<br>&nbsp;&nbsp;Reformat paragraph text (simulated).",
    exe: function (a) {
        var w = 75, files = [];
        a.forEach(function (x) { if (x === "-w") ; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "fmt: missing operand<br>Usage: fmt [-w W] [file...]";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "fmt: cannot open '" + files[0] + "' for reading: No such file or directory";
        if (node.type === "d") return "fmt: cannot open '" + files[0] + "' for reading: Is a directory";
        return node.contents;
    }
};
customCommands.expand = {
    about: "expand [-t TABS] [file...]<br>&nbsp;&nbsp;Convert tabs to spaces (simulated).",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "expand: missing operand<br>Usage: expand [-t TABS] [file...]";
        var node = linuxFS.nodeAt(linuxFS.resolve(files[0]));
        if (!node) return "expand: " + files[0] + ": No such file or directory";
        if (node.type === "d") return "expand: " + files[0] + ": Is a directory";
        return node.contents.split("\n").map(function (l) { return l.replace(/\t/g, "    "); }).join("<br>");
    }
};
customCommands.comm = {
    about: "comm [file1] [file2]<br>&nbsp;&nbsp;Compare two sorted files line by line.",
    exe: function (a) {
        if (a.length < 2) return "comm: missing operand";
        var n1 = linuxFS.nodeAt(linuxFS.resolve(a[0])), n2 = linuxFS.nodeAt(linuxFS.resolve(a[1]));
        if (!n1 || !n2 || n1.type === "d" || n2.type === "d") return "comm: only one file could be opened";
        var l1 = n1.contents.split("\n"), l2 = n2.contents.split("\n"), out = [];
        var i = 0, j = 0;
        while (i < l1.length && j < l2.length) {
            if (l1[i] < l2[j]) { out.push("    " + l1[i]); i++; }
            else if (l1[i] > l2[j]) { out.push(l2[j]); j++; }
            else { out.push(l1[i]); i++; j++; }
        }
        return out.join("<br>");
    }
};
customCommands.join = {
    about: "join [file1] [file2]<br>&nbsp;&nbsp;Join lines on a common field (simulated).",
    exe: function (a) {
        if (a.length < 2) return "join: missing operand";
        return "模拟按字段连接 " + a[0] + " 与 " + a[1];
    }
};
customCommands.split = {
    about: "split [-l N] [file] [prefix]<br>&nbsp;&nbsp;Split into pieces (simulated).",
    exe: function (a) {
        var n = 1000, file = null, prefix = "xaa";
        a.forEach(function (x) { if (x === "-l") ; else if (x.charAt(0) !== "-") { if (!file) file = x; else prefix = x; } });
        return "模拟将 " + (file || "stdin") + " 拆分为每 " + n + " 行的 " + prefix + "aa~" + prefix + "zz";
    }
};
customCommands.md5sum = {
    about: "md5sum [file...]<br>&nbsp;&nbsp;Compute MD5 message digest (simulated).",
    exe: function (a) {
        if (!a.filter(function (x) { return x.charAt(0) !== "-"; }).length) return "md5sum: missing operand<br>Usage: md5sum [file...]";
        var out = [];
        a.filter(function (x) { return x.charAt(0) !== "-"; }).forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("md5sum: " + f + ": No such file or directory"); return; }
            var s = node.type === "d" ? f : f + ":";
            var h = 0;
            (node.contents || f).split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 4294967296; });
            var hex = Math.abs(h).toString(16).padStart(8, "0") + "a1b2c3d4e5f60718293a4b5c6d7e8f90";
            var size = node.type === "f" ? node.contents.length : 0;
            out.push(hex + "  " + f + (node.type === "f" ? " (" + size + " bytes)" : ""));
        });
        return out.join("<br>");
    }
};
customCommands.sha1sum = { about: "sha1sum [file...]<br>&nbsp;&nbsp;Compute SHA1 message digest (simulated).", exe: function (a) {
    var f = a.filter(function (x) { return x.charAt(0) !== "-"; })[0];
    if (!f) return "sha1sum: missing operand<br>Usage: sha1sum [file...]";
    var node = linuxFS.nodeAt(linuxFS.resolve(f));
    if (!node) return "sha1sum: " + f + ": No such file or directory";
    if (node.type === "d") return "sha1sum: " + f + ": Is a directory";
    return "模拟 SHA1: " + f + " -> a1b2c3d...";
} };
customCommands.sha256sum = {
    about: "sha256sum [file...]<br>&nbsp;&nbsp;Compute SHA256 message digest (simulated).",
    exe: function (a) {
        if (!a.filter(function (x) { return x.charAt(0) !== "-"; }).length) return "sha256sum: missing operand<br>Usage: sha256sum [file...]";
        var out = [];
        a.filter(function (x) { return x.charAt(0) !== "-"; }).forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("sha256sum: " + f + ": No such file or directory"); return; }
            var h = 0;
            (node.contents || f).split("").forEach(function (c) { h = (h * 131 + c.charCodeAt(0)) % 4294967296; });
            out.push(Math.abs(h).toString(16).padStart(8, "0") + "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  " + f);
        });
        return out.join("<br>");
    }
};
customCommands.cksum = {
    about: "cksum [file...]<br>&nbsp;&nbsp;CRC checksum (simulated).",
    exe: function (a) {
        if (!a.filter(function (x) { return x.charAt(0) !== "-"; }).length) return "cksum: missing operand<br>Usage: cksum [file...]";
        var out = [];
        a.filter(function (x) { return x.charAt(0) !== "-"; }).forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cksum: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { out.push("cksum: " + f + ": Is a directory"); return; }
            var s = node.contents || "";
            var crc = 0;
            for (var i = 0; i < s.length; i++) crc = (crc * 33 + s.charCodeAt(i)) % 4294967296;
            out.push(Math.abs(crc) + " " + s.length + " " + f);
        });
        return out.join("<br>");
    }
};
customCommands.cmp = {
    about: "cmp [file1] [file2]<br>&nbsp;&nbsp;Compare two files byte by byte.",
    exe: function (a) {
        if (a.length < 2) return "cmp: missing operand";
        var n1 = linuxFS.nodeAt(linuxFS.resolve(a[0])), n2 = linuxFS.nodeAt(linuxFS.resolve(a[1]));
        if (!n1 || !n2) return "cmp: No such file";
        if (n1.contents === n2.contents) return "";
        var l1 = n1.contents.split("\n"), l2 = n2.contents.split("\n");
        for (var i = 0; i < Math.max(l1.length, l2.length); i++) {
            if (l1[i] !== l2[i]) return "cmp: " + a[0] + " " + a[1] + " differ: byte " + (i + 1) + ", line " + (i + 1);
        }
        return "";
    }
};
customCommands.ssh = {
    about: "ssh [user@]host<br>&nbsp;&nbsp;Open SSH client (simulated).",
    exe: function (a) {
        var host = a.filter(function (x) { return x.indexOf("@") >= 0 || x.indexOf(".") >= 0; })[0] || "user@host";
        return "The authenticity of host '" + host + "' can't be established.<br>" +
            "ED25519 key fingerprint is SHA256:模拟指纹123.<br>" +
            "Warning: Permanently added '" + host + "' (ED25519) to the list of known hosts.<br>" +
            "模拟登录成功 — 交互 SSH 会话退出输入 exit";
    }
};
customCommands.scp = {
    about: "scp [user@]host:file [local]<br>&nbsp;&nbsp;Secure copy (simulated).",
    exe: function () { return "模拟 scp 传输完成 (simulated)"; }
};
customCommands.rsync = {
    about: "rsync [options] src dest<br>&nbsp;&nbsp;Remote file synchronization (simulated).",
    exe: function () { return "模拟同步完成: 128 files transferred (simulated)"; }
};
customCommands.nc = {
    about: "nc [host] [port]<br>&nbsp;&nbsp;Netcat utility (simulated).",
    exe: function () { return "模拟 nc 连接已建立 — 输入数据交互 (真机练习再深入)"; }
};
customCommands.telnet = {
    about: "telnet [host] [port]<br>&nbsp;&nbsp;User interface to telnet (simulated).",
    exe: function () { return "Trying 192.168.1.1...<br>Connected to " + "host" + ". (模拟)"; }
};
customCommands.openssl = {
    about: "openssl [command]<br>&nbsp;&nbsp;Crypto toolkit (simulated).",
    exe: function (a) {
        var cmd = (a[0] || "version").toLowerCase();
        if (cmd === "version") return "OpenSSL 3.0.11  19 Sep 2023 (simulated)";
        if (cmd === "rand" || cmd === "dgst") return "模拟生成随机数据/摘要完成";
        return "OpenSSL 3.0.11 (simulated) — 用法: openssl version / rand";
    }
};
customCommands.gpg = {
    about: "gpg [options]<br>&nbsp;&nbsp;GNU Privacy Guard (simulated).",
    exe: function () { return "gpg (GnuPG) 2.2.40 (simulated)<br>模拟加密/签名操作完成"; }
};
customCommands.arp = {
    about: "arp [options]<br>&nbsp;&nbsp;Manipulate address cache (simulated).",
    exe: function () {
        return "Address                  HWtype  HWaddress           Flags Mask Iface<br>" +
            "192.168.8.1           ether   c8:c2:fa:52:74:a4   C                 eth0<br>" +
            "192.168.8.123         ether   14:d8:81:72:ce:fc   C                 eth0";
    }
};
customCommands.route = {
    about: "route [add|del]<br>&nbsp;&nbsp;Show or manipulate the IP routing table.",
    exe: function () {
        return "Kernel IP routing table<br>Destination     Gateway         Genmask         Flags Metric Ref    Use Iface<br>" +
            "0.0.0.0         192.168.8.1     0.0.0.0         UG    100    0        0 eth0<br>" +
            "192.168.8.0     0.0.0.0         255.255.255.0   U     100    0        0 eth0";
    }
};
customCommands.traceroute = {
    about: "traceroute [host]<br>&nbsp;&nbsp;Trace the route to a host (simulated).",
    exe: function (a) {
        var host = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "example.com";
        var out = ["traceroute to " + host + " (93.184.216.34), 30 hops max, 60 byte packets"];
        for (var i = 1; i <= 5; i++) out.push(" " + i + "  192.168.8." + (i + 1) + "  " + (1 + i * 2) + "." + (i * 3) + " ms  " + (2 + i) + "." + (i * 4) + " ms  " + (3 + i) + "." + (i * 5) + " ms");
        out.push(" 6  93.184.216.34  12.345 ms  11.111 ms  10.987 ms");
        return out.join("<br>");
    }
};
customCommands.mtr = {
    about: "mtr [host]<br>&nbsp;&nbsp;Network diagnostic tool (one-shot simulated).",
    exe: function (a) {
            var host = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "example.com";
            return "HOST: " + escapeHtml(host) + "  Loss%   Snt   Last   Avg  Best  Wrst StDev<br>" +
                "1. 192.168.8.1   0.0%    10    1.2   1.5   1.1   2.0   0.3<br>" +
                "2. 10.0.0.1      0.0%    10    5.2   5.8   4.9   7.1   0.6<br>" +
                "3. 93.184.216.34  0.0%    10   12.3  13.1  11.8  15.2   0.9";
        }
    };
customCommands.dig = {
    about: "dig [domain]<br>&nbsp;&nbsp;DNS lookup utility (simulated).",
    exe: function (a) {
        var dom = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "example.com";
        return "; <<>> DiG 9.16.27 <<>> " + dom + "<br>;; global options: +cmd<br>;; Got answer:<br>" +
            escapeHtml(dom) + ".        300     IN      A       93.184.216.34<br>" +
            ";; WHEN: " + new Date().toString().slice(0, 34) + "<br>;; MSG SIZE  rcvd: 56";
    }
};
customCommands.nslookup = {
    about: "nslookup [domain]<br>&nbsp;&nbsp;Query Internet name servers (simulated).",
    exe: function (a) {
        var dom = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "example.com";
        return "Server:         192.168.8.1<br>Address:        192.168.8.1#53<br><br>" +
            "Non-authoritative answer:<br>" + escapeHtml(dom) + ".canonical name = " + escapeHtml(dom) + ".<br>Name:   " + escapeHtml(dom) + "<br>Address: 93.184.216.34";
    }
};
customCommands.host = {
    about: "host [domain]<br>&nbsp;&nbsp;DNS lookup utility (simulated).",
    exe: function (a) {
        var dom = a.filter(function (x) { return x.indexOf(".") >= 0; })[0] || "example.com";
        return escapeHtml(dom) + " has address 93.184.216.34<br>" + dom + " mail is handled by 10 mail." + dom + ".";
    }
};
customCommands.ss = {
    about: "ss [options]<br>&nbsp;&nbsp;Show socket statistics (simulated).",
    exe: function () {
        return "State      Recv-Q Send-Q           Local Address:Port            Peer Address:Port Process<br>" +
            "LISTEN     0      128                  0.0.0.0:22                 0.0.0.0:*<br>" +
            "ESTAB      0      0                192.168.8.130:22           10.0.0.5:52344";
    }
};
customCommands.tcpdump = {
    about: "tcpdump [options]<br>&nbsp;&nbsp;Dump traffic on a network (simulated).",
    exe: function () {
        return "tcpdump: verbose output suppressed, 0 packets captured<br>" +
            "00:22:38.512345 IP 192.168.8.130.52344 > 93.184.216.34.443: Flags [S], seq 1, win 64240 (simulated)<br>" +
            "(抓包模拟 — 真机练习再深入)";
    }
};
customCommands.strace = {
    about: "strace [command]<br>&nbsp;&nbsp;Trace system calls (simulated).",
    exe: function (a) {
        var cmd = a.filter(function (x) { return x.charAt(0) !== "-"; })[0] || "ls";
        return "execve(\"/bin/" + cmd + "\", [\"" + cmd + "\"], 0x7ffd /* 42 vars */) = 0<br>" +
            "brk(NULL)                               = 0x55a1c3d2e000<br>" +
            "access(\"/etc/" + cmd + ".conf\", R_OK)     = -1 ENOENT (No such file or directory)<br>" +
            "+++ exited with 0 +++ (模拟)";
    }
};
customCommands.sync = { about: "sync<br>&nbsp;&nbsp;Flush filesystem buffers.", exe: function () { return ""; } };
customCommands.duf = { about: "duf<br>&nbsp;&nbsp;df with beautiful output (simulated).", exe: function () { return customCommands.df.exe([]); } };
customCommands.batctl = { about: "batctl [command]<br>&nbsp;&nbsp;BATMAN routing (simulated).", exe: function () { return "模拟 BATMAN-adv 工具"; } };
customCommands.miiTool = { about: "mii-tool<br>&nbsp;&nbsp;check ethernet link (simulated).", exe: function () { return "eth0: negotiated 1000baseT/Full-flow control, link ok"; } };
customCommands.ethtool = {
    about: "ethtool [interface]<br>&nbsp;&nbsp;query or change network settings.",
    exe: function (a) {
        var i = (a.filter(function (x) { return x.charAt(0) !== "-"; })[0] || "eth0").replace(/[^\w]/g, "");
        return "Settings for " + i + ":<br>" +
            "  Supported ports: [ TP ]<br>" +
            "  Supported link modes:   10baseT/Half 10baseT/Full<br>" +
            "                        1000baseT/Full<br>" +
            "  Speed: 1000Mb/s<br>" +
            "  Duplex: Full<br>" +
            "  Auto-negotiation: on<br>" +
            "  Link detected: yes";
    }
};
customCommands.history_ = { about: "history<br>&nbsp;&nbsp;Command history.", exe: function () { return "1  ls<br>2  cd /docs<br>3  cat ok.txt"; } };
customCommands.freeh = { about: "freeh<br>&nbsp;&nbsp;free memory (simulated).", exe: function () { return customCommands.free.exe([]); } };

/* ---------- 覆盖 bundle 内置命令 (原实现引用未定义的 term) ---------- */
customCommands.history = {
    about: "history [-c]<br>&nbsp;&nbsp;Display the list of recent commands.<br>&nbsp;&nbsp;-c clear the history list.",
    exe: function (a) {
        if (a[0] === "-c") {
            try { localStorage.removeItem("history"); } catch (e) {}
            term.history = [];
            return "";
        }
        var list = [];
        try {
            var raw = localStorage.getItem("history");
            if (raw) list = raw.split(",").filter(function (x) { return x.trim() !== ""; });
        } catch (e) {}
        if (!list.length) list = term.history || [];
        if (!list.length) return "(暂无命令历史)";
        return list.map(function (c, i) { return (i + 1) + "&nbsp;&nbsp;" + escapeHtml(c); }).join("<br>");
    }
};
customCommands.reboot = {
    about: "reboot<br>&nbsp;&nbsp;Reboot the terminal and reset saved environment.",
    exe: function () {
        try {
            localStorage.removeItem("filesystem");
            localStorage.removeItem("history");
            localStorage.removeItem("linuxFS_state");
        } catch (e) {}
        devicestatus = 'system';
        linuxFS.setCwd("/");
        return "Rebooting... 虚拟环境已重置，刷新页面恢复初始状态。";
    }
};
customCommands.help = {
    about: "help [command]<br>&nbsp;&nbsp;Show a list of available commands, or help for a specific command.",
    exe: function (a) {
        if (a[0]) {
            var c = a[0].toLowerCase();
            if (commands[c]) return "<strong>" + c + "</strong>: " + commands[c].about + "<br>";
            return "help: no help topics match '" + a[0] + "'. 输入 help 查看全部命令。";
        }
        var names = Object.keys(commands).filter(function (k) { return !commands[k].hidden; }).sort();
        return "TERMFAKE bash, version 1.7.1-release (x86_64-pc-linux-gnu)<br>" +
            "These shell commands are defined internally.  Type 'help' to see this list.<br>" +
            "Type 'help name' to find out more about the function 'name'.<br><br>" +
            names.map(function (k) { return "<strong>" + k + "</strong>"; }).join("&nbsp; ") + "<br>";
    }
};

/* ---------- kun9 站点命令 ---------- */
customCommands.kun9 = {
    about: "kun9<br>&nbsp;&nbsp;Show kun9.cc links and tips.",
    exe: function () {
        return '<span class="t-info">kun9.cc — linux命令模拟终端</span><br>' +
            "终端首页: https://kun9.cc/<br>" +
            "网络测速: 输入 cesu（或打开 https://kun9.cc/cesu/）<br>" +
            "快捷命令: dh 打开 https://tx.kun9.cc/<br>" +
            "虚拟文件系统会保存在本机浏览器，输入 resetfs 可恢复初始状态。<br>" +
            "输入 help 查看全部命令。";
    }
};
customCommands.links = {
    about: "links<br>&nbsp;&nbsp;Alias of kun9.",
    exe: function () { return customCommands.kun9.exe(); }
};
customCommands.resetfs = {
    about: "resetfs [--yes]<br>&nbsp;&nbsp;Reset the virtual filesystem to its initial state.",
    exe: function (args) {
        if (args[0] !== "--yes") {
            return "resetfs: 这会清掉你在虚拟文件系统里新建/修改的文件。<br>确认请输入: resetfs --yes";
        }
        try { localStorage.removeItem("linuxFS_state"); } catch (e) {}
        return "虚拟文件系统已重置，刷新页面后恢复初始状态。";
    }
};

/* ---------- 输出染色：错误红、普通绿 ---------- */
(function () {
    var errRe = /(error|failed|cannot|No such file|not found|invalid|denied|Permission|Is a directory|No such process|No manual entry|missing operand|too many|syntax error)/i;
    var keepCommandName = { hello: 1, fastboot: 1, adb: 1, magiskboot: 1, whoami: 1 };
    Object.keys(customCommands).forEach(function (k) {
        var orig = customCommands[k].exe;
        customCommands[k].exe = function (args) {
            args = args || [];
            if (!keepCommandName[k] && args.length && args[0] === k) args = args.slice(1);
            // 转义形如 <tag 的用户输入，防止回显到终端 HTML 时被当标签解析
            // (保留 echo 的 > / >> 重定向符)
            args = args.map(function (x) {
                return (typeof x === "string" && x !== ">" && x !== ">>" && /<[a-zA-Z!\/]/.test(x)) ? escapeHtml(x) : x;
            });
            var r = orig.call(this, args);
            if (typeof r === "string" && r.length) {
                var colored = r.split("<br>").map(function (line) {
                    if (errRe.test(line)) return '<span class="t-err">' + line + "</span>";
                    return line;
                });
                return colored.join("<br>");
            }
            return r;
        };
    });
})();

var commands = extendObject(builtInCommands, customCommands);
